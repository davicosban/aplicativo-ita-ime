"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { errosValidos, juntarErros } from "@/data/erros";
import { estudosValidos, juntarEstudos } from "@/data/estudo";
import { juntarNotas, notasValidas } from "@/data/notas";
import { feitasValidas } from "@/data/balancear";
import { contasValidas, juntarContas } from "@/data/contas";
import { fichasValidas, juntarFichas } from "@/data/fichas";
import { juntarRedacoes, redacoesValidas } from "@/data/redacao";
import { abrirCopia, juntar, planosDe, vistosValidos } from "@/data/resultados";
import { baixar as entregar } from "./baixar";
import { LinkErros } from "./Erros";
import { gravar, lerGuardado, useGuardado } from "./guardado";
import { Resultados, useResultados } from "./Resultados";

const nenhum = [];

export function MeuProgresso({ carta, base, materias }) {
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

  if (!pronto) return <p role="status">Abrindo o seu progresso…</p>;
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
    const dados = { vistos: vistosValidos(vistos), resultados, erros: errosValidos(lerGuardado("erros")), estudo: estudosValidos(lerGuardado("estudo")), notas: notasValidas(lerGuardado("notas")), redacoes: redacoesValidas(lerGuardado("redacoes")), contas: contasValidas(lerGuardado("contas")), fichas: fichasValidas(lerGuardado("fichas")), balanceadas: feitasValidas(lerGuardado("balanceadas")), ...planosDe(lerGuardado) };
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
    gravar("fichas", juntarFichas(fichasValidas(lerGuardado("fichas")), copia.fichas));
    gravar("balanceadas", feitasValidas([...feitasValidas(lerGuardado("balanceadas")), ...copia.balanceadas]));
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
