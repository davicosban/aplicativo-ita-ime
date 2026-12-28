"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { errosValidos, juntarErros } from "@/data/erros";
import { estudosValidos, juntarEstudos } from "@/data/estudo";
import { juntarNotas, notasValidas } from "@/data/notas";
import { feitasValidas } from "@/data/balancear";
import { desafiosValidos, juntarDesafios } from "@/data/desafio";
import { contasValidas, juntarContas } from "@/data/contas";
import { fichasValidas, juntarFichas } from "@/data/fichas";
import { juntarRedacoes, redacoesValidas } from "@/data/redacao";
import { diagnosticosValidos, juntarDiagnosticos } from "@/data/nivel";
import { juntarRespostas, respostasValidas } from "@/data/provasresolvidas";
import { abrirCopia, juntar, planosDe, vistosValidos } from "@/data/resultados";
import { baixar as entregar } from "./baixar";
import { LinkErros } from "./Erros";
import { gravar, lerGuardado, useGuardado } from "./guardado";
import { AssuntosFracos, ProvasFeitas } from "./ProvaResolvida";
import { Resultados, useResultados } from "./Resultados";

const nenhum = [];

const vazio = {};
const quando = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// melhores marcas dos treinos, fichas e balanceamento
function Treinos({ base, treinos, equacoes }) {
  const contas = useGuardado("contas", vazio);
  const fichas = useGuardado("fichas", vazio);
  const balanceadas = useGuardado("balanceadas", nenhum);
  const marcas = useMemo(() => contasValidas(contas), [contas]);
  const etapas = useMemo(() => Object.values(fichasValidas(fichas).vistas).map(([e]) => e), [fichas]);
  const feitas = feitasValidas(balanceadas).length;
  const firmes = etapas.filter((e) => e >= 3).length;
  const feitos = treinos.map((t) => ({ ...t, areas: t.areas.filter(([k]) => marcas[k]) })).filter((t) => t.areas.length);
  if (!feitos.length && !etapas.length && !feitas)
    return <p>Nada treinado ainda. Comece por <Link href={`${base}/aulas/fichas`}>um flashcard</Link> ou por <Link href={`${base}/aulas/treino-de-matematica`}>dez problemas</Link>.</p>;
  return (
    <dl className="marcas">
      {etapas.length > 0 && <div><dt><Link href={`${base}/aulas/fichas`}>Flashcards</Link></dt><dd>{etapas.length} {etapas.length === 1 ? "visto" : "vistos"}, {firmes} {firmes === 1 ? "firme" : "firmes"} na memória (três acertos seguidos ou mais)</dd></div>}
      {feitos.map((t) => (
        <div key={t.rota}>
          <dt><Link href={`${base}/aulas/${t.rota}`}>{t.nome}</Link></dt>
          <dd><ul>{t.areas.map(([k, nome]) => <li key={k}><span>{nome}</span><b>{marcas[k].acertos} de 10</b><span>{quando(marcas[k].tempo)}</span></li>)}</ul></dd>
        </div>
      ))}
      {feitas > 0 && <div><dt><Link href={`${base}/aulas/balanceamento`}>Balanceamento</Link></dt><dd>{feitas} de {equacoes} equações</dd></div>}
    </dl>
  );
}

export function MeuProgresso({ carta, base, materias, treinos, equacoes, assuntos }) {
  const vistos = useGuardado("vistos", nenhum);
  const visto = useMemo(() => new Set(vistos), [vistos]);
  const [pronto, setPronto] = useState(false);
  useEffect(() => setPronto(true), []);

  const linhas = useMemo(() => materias.map((m) => {
    const topicos = m.topicos.map((t) => {
      const ids = [...t.aulas.map(([id]) => id), ...t.playlists];
      return { ...t, total: ids.length, feitas: ids.filter((id) => visto.has(id)).length };
    });
    const ids = new Set(m.topicos.flatMap((t) => [...t.aulas.map(([id]) => id), ...t.playlists]));
    return { ...m, topicos, total: ids.size, feitas: [...ids].filter((id) => visto.has(id)).length, comecados: topicos.filter((t) => t.feitas) };
  }), [materias, visto]);
  const minutos = useMemo(() => [...new Map(materias.flatMap((m) => m.topicos.flatMap((t) => t.aulas)))].reduce((n, [id, min]) => n + (visto.has(id) ? min : 0), 0), [materias, visto]);
  const comLista = materias.some((m) => m.topicos.some((t) => t.playlists.some((id) => visto.has(id))));
  const feitas = linhas.reduce((n, m) => n + m.feitas, 0);

  if (!pronto) return <p role="status" className="espera">Abrindo o seu progresso…</p>;
  return (
    <>
      {feitas > 0 ? (
        <p className="total"><strong>{feitas} {feitas === 1 ? "aula assistida" : "aulas assistidas"}</strong>{minutos >= 60 ? `Cerca de ${Math.round(minutos / 60)} ${Math.round(minutos / 60) === 1 ? "hora" : "horas"} de vídeo` : minutos > 0 && `${minutos} minutos de vídeo`}{minutos > 0 && comLista && ", sem contar as playlists"}</p>
      ) : (
        <div className="total">
          <strong>Nenhuma aula marcada ainda</strong>
          <p>Ao terminar um vídeo, toque em “Marcar como assistida”. O andamento de cada matéria aparece aqui.</p>
        </div>
      )}
      <ul className="andamentos">
        {linhas.map((m) => (
          <li key={m.slug}>
            <div className="medida">
              <Link href={`${base}/aulas/${m.slug}`}>{m.nome}</Link>
              <span>{m.feitas} de {m.total}</span>
              <i className="medidor" style={{ "--parte": m.total ? m.feitas / m.total : 0 }} />
            </div>
            {m.comecados.length > 0 && (
              <p>{m.comecados.map((t, i) => <span key={t.slug}>{i > 0 && ", "}<Link href={`${base}/aulas/${m.slug}/${t.slug}`}>{t.titulo}</Link> ({t.feitas} de {t.total})</span>)}</p>
            )}
          </li>
        ))}
      </ul>

      <section className="parte" aria-labelledby="t-treinos">
        <h2 id="t-treinos">Treinos</h2>
        <Treinos base={base} treinos={treinos} equacoes={equacoes} />
      </section>

      {carta === "ita" && <section className="parte" aria-labelledby="t-provas">
        <h2 id="t-provas">Provas resolvidas</h2>
        <ProvasFeitas vazio={<p>Responda uma prova inteira no site e veja a nota por matéria. Comece pelo <Link href="/resolucoes/ita-2027">ITA 2027</Link> ou pelo <Link href="/resolucoes/ime-2025-2026">IME 2025-2026</Link>.</p>} />
        <AssuntosFracos {...assuntos} />
      </section>}

      <section className="parte" aria-labelledby="t-simulados">
        <h2 id="t-simulados">Simulados</h2>
        <Resultados carta={carta} vazio={<p>Faça uma prova com o relógio, confira o gabarito e anote quantas acertou.</p>} />
        <p className="acoes"><Link href={`${base}/simulado`} className="botao secundario">Fazer um simulado</Link><Link href={`${base}/aulas/estudo`} className="botao secundario">Relógio de estudo</Link><LinkErros carta={carta} base={base} /></p>
      </section>
      <Copia />
    </>
  );
}

function Copia() {
  const vistos = useGuardado("vistos", nenhum);
  const resultados = useResultados();
  const [aviso, setAviso] = useState("");

  const baixar = () => {
    const dados = { vistos: vistosValidos(vistos), resultados, erros: errosValidos(lerGuardado("erros")), estudo: estudosValidos(lerGuardado("estudo")), notas: notasValidas(lerGuardado("notas")), redacoes: redacoesValidas(lerGuardado("redacoes")), contas: contasValidas(lerGuardado("contas")), desafio: desafiosValidos(lerGuardado("desafio")), fichas: fichasValidas(lerGuardado("fichas")), balanceadas: feitasValidas(lerGuardado("balanceadas")), diagnostico: diagnosticosValidos(lerGuardado("diagnostico")), provas: respostasValidas(lerGuardado("provas")), ...planosDe(lerGuardado) };
    entregar("cartas-de-estudo.json", JSON.stringify({ site: "cartas-de-estudo", versao: 1, dados }), "application/json");
    setAviso("Arquivo salvo. Mande para o outro aparelho e abra nesta mesma página.");
  };

  const abrir = async (e) => {
    const arquivo = e.target.files[0];
    e.target.value = "";
    if (!arquivo) return;
    const copia = arquivo.size < 5e6 && abrirCopia(await arquivo.text());
    if (!copia) return setAviso("Este arquivo não é uma cópia feita aqui.");
    // soma, sem apagar o que já está no aparelho; plano só entra onde não há um
    const juntos = [...new Set([...vistosValidos(vistos), ...copia.vistos])];
    gravar("vistos", juntos);
    gravar("resultados", juntar(resultados, copia.resultados));
    gravar("erros", juntarErros(errosValidos(lerGuardado("erros")), copia.erros));
    gravar("estudo", juntarEstudos(estudosValidos(lerGuardado("estudo")), copia.estudo));
    gravar("notas", juntarNotas(notasValidas(lerGuardado("notas")), copia.notas));
    gravar("redacoes", juntarRedacoes(redacoesValidas(lerGuardado("redacoes")), copia.redacoes));
    gravar("contas", juntarContas(contasValidas(lerGuardado("contas")), copia.contas));
    gravar("desafio", juntarDesafios(desafiosValidos(lerGuardado("desafio")), copia.desafio));
    gravar("fichas", juntarFichas(fichasValidas(lerGuardado("fichas")), copia.fichas));
    gravar("balanceadas", feitasValidas([...feitasValidas(lerGuardado("balanceadas")), ...copia.balanceadas]));
    gravar("diagnostico", juntarDiagnosticos(diagnosticosValidos(lerGuardado("diagnostico")), copia.diagnostico));
    gravar("provas", juntarRespostas(respostasValidas(lerGuardado("provas")), copia.provas));
    const daqui = planosDe(lerGuardado);
    for (const [chave, plano] of Object.entries(copia.planos)) if (!daqui[chave]) gravar(chave, plano);
    setAviso(`Pronto: ${juntos.length} ${juntos.length === 1 ? "aula assistida" : "aulas assistidas"} neste aparelho, somando todas as cartas.`);
  };

  return (
    <section className="parte" aria-labelledby="t-copia">
      <h2 id="t-copia">Levar para outro aparelho</h2>
      <p>O site não tem cadastro, então nada passa sozinho do computador para o celular. Salve um arquivo aqui e abra no outro aparelho. Vale para todas as cartas.</p>
      <div className="acoes">
        <button type="button" className="botao secundario" onClick={baixar}>Salvar arquivo</button>
        <label className="botao secundario abrir">Abrir arquivo<input type="file" accept="application/json,.json" onChange={abrir} /></label>
      </div>
      <p role="status" className="aviso">{aviso}</p>
    </section>
  );
}
