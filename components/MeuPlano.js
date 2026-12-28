"use client";
import Link from "next/link";
import { Imprimir } from "./Imprimir";
import { useEffect, useMemo, useRef, useState } from "react";
import { agendaDoPlano } from "@/data/agenda";
import { fracas } from "@/data/nivel";
import { nomes } from "@/data/nomes";
import { hojeIso, LIMITES, planejar, semanaDe, somar, valido } from "@/data/plano";
import { baixar } from "./baixar";
import { juntarNomes, useDiagnostico } from "./Diagnostico";
import { gravar, useGuardado } from "./guardado";
import { Seta } from "./Seta";
import { Videos } from "./Videos";

const nenhum = [];
const duracao = (min) => {
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  return h ? `${h} h${m ? ` ${m} min` : ""}` : `${m} min`;
};
const data = (iso, opcoes = { day: "numeric", month: "short" }) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", { ...opcoes, timeZone: "UTC" }).replace(/\./g, "");
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export function MeuPlano({ id, base, conteudo, niveis }) {
  const chave = `plano-${id}`;
  const guardado = useGuardado(chave, null);
  const vistos = useGuardado("vistos", nenhum);
  const d = useDiagnostico(id);
  const [hoje, setHoje] = useState(null); // a data só existe no navegador
  const [editando, setEditando] = useState(false);
  useEffect(() => setHoje(hojeIso()), []);

  if (!hoje) return <p role="status" className="espera">Abrindo o plano…</p>;
  const plano = valido(guardado) ? guardado : null;
  const salvar = (novo) => {
    gravar(chave, novo && { ...novo, inicio: hoje, fora: vistos });
    setEditando(false);
  };

  if (!plano || editando) return <Formulario sugestao={fracas(d)} {...{ conteudo, niveis, hoje, plano, salvar }} cancelar={plano && (() => setEditando(false))} />;
  return <Semanas key={plano.inicio + plano.prova + plano.horas + plano.foco} {...{ id, base, conteudo, niveis, plano, hoje, vistos, salvar }} editar={() => setEditando(true)} apagar={() => confirm("Apagar este plano? As aulas marcadas como assistidas continuam marcadas.") && salvar(null)} />;
}

function Formulario({ sugestao, conteudo, niveis, hoje, plano, salvar, cancelar }) {
  const [prova, setProva] = useState(plano && plano.prova > hoje ? plano.prova : "");
  const [horas, setHoras] = useState(String(plano?.horas ?? 6));
  const [nivel, setNivel] = useState(plano?.nivel ?? 0);
  const [materias, setMaterias] = useState(plano?.materias ?? conteudo.map((m) => m.slug));
  const [foco, setFoco] = useState(plano?.foco ?? sugestao);
  const [aviso, setAviso] = useState("");

  return (
    <form className="fazer-plano" onSubmit={(e) => {
      e.preventDefault();
      if (!materias.length) return setAviso("Escolha pelo menos uma matéria.");
      salvar({ prova, horas: Number(horas), nivel, materias, foco: foco.filter((x) => materias.includes(x)) });
    }}>
      <div className="simulado">
        <label>Dia da prova
          <input type="date" required value={prova} min={somar(hoje, 7)} max={somar(hoje, LIMITES.semanas[1] * 7)} onChange={(e) => setProva(e.target.value)} />
        </label>
        <label>Horas de videoaula por semana
          <input type="number" required inputMode="numeric" min={LIMITES.horas[0]} max={LIMITES.horas[1]} step="1" value={horas} onChange={(e) => setHoras(e.target.value)} />
        </label>
        <label>Começar por
          <select value={nivel} onChange={(e) => setNivel(Number(e.target.value))}>
            {niveis.map((n, i) => <option key={n} value={i}>{n}{i === 0 && ", do zero"}</option>)}
          </select>
        </label>
      </div>
      <fieldset>
        <legend>Matérias</legend>
        <div className="escolher">
          {conteudo.map((m) => (
            <label key={m.slug}>
              <input type="checkbox" checked={materias.includes(m.slug)} onChange={(e) => {
                setAviso("");
                setMaterias(e.target.checked ? [...materias, m.slug] : materias.filter((x) => x !== m.slug));
              }} />
              {m.nome}
            </label>
          ))}
        </div>
      </fieldset>
      {materias.length > 1 && (
        <fieldset className="prioridade">
          <legend>Dar prioridade a</legend>
          <p>Estas matérias andam na frente, começam um nível antes e são as primeiras a ganhar mais aulas.{!plano && sugestao.length > 0 && " Já vêm marcadas as mais fracas do seu diagnóstico."}</p>
          <div className="escolher">
            {conteudo.filter((m) => materias.includes(m.slug)).map((m) => (
              <label key={m.slug}>
                <input type="checkbox" checked={foco.includes(m.slug)} onChange={(e) => setFoco(e.target.checked ? [...foco, m.slug] : foco.filter((x) => x !== m.slug))} />
                {m.nome}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <p className="aviso" role="alert">{aviso}</p>
      <div className="acoes">
        <button type="submit" className="botao">Montar o plano</button>
        {cancelar && <button type="button" className="botao secundario" onClick={cancelar}>Voltar ao plano atual</button>}
      </div>
      <p className="fonte">Conte só o tempo de assistir às aulas e guarde outro para os exercícios. As aulas que você já marcou como assistidas ficam de fora. O plano fica salvo neste aparelho.</p>
    </form>
  );
}

function Semanas({ id, base, conteudo, niveis, plano, hoje, vistos, salvar, editar, apagar }) {
  const feito = useMemo(() => planejar(conteudo, plano), [conteudo, plano]);
  const { semanas, semAula } = feito;
  const prioridade = conteudo.filter((m) => plano.foco?.includes(m.slug)).map((m) => m.nome);
  const acabou = hoje >= plano.prova;
  const atual = semanaDe(plano, hoje, semanas.length);
  const [aberta, setAberta] = useState(atual);
  const titulo = useRef(null);
  const visto = useMemo(() => new Set(vistos), [vistos]);

  const andamento = semanas.map((s) => {
    const ids = s.blocos.flatMap((b) => b.videos.map((v) => v.id));
    return { total: ids.length, feitas: ids.filter((x) => visto.has(x)).length };
  });
  const feitas = andamento.reduce((n, a) => n + a.feitas, 0);
  const atrasadas = andamento.slice(0, atual - 1).reduce((n, a) => n + a.total - a.feitas, 0);
  const s = semanas[aberta - 1];
  const daSemana = andamento[aberta - 1];
  const ir = (n) => {
    setAberta(n);
    requestAnimationFrame(() => titulo.current?.focus());
  };

  return (
    <div className="plano">
      <div className="resumo">
        <p>
          <strong>{acabou ? "A data da prova passou" : `Prova em ${data(plano.prova, { day: "numeric", month: "long", year: "numeric" })}`}</strong>
          {plural(feito.aulas, "aula", "aulas")} de {plural(feito.topicos, "tópico", "tópicos")}, {plural(plano.horas, "hora", "horas")} por semana, a partir de {niveis[plano.nivel]}{prioridade.length > 0 && `, com prioridade para ${juntarNomes(prioridade)}`}.{feitas > 0 && ` ${plural(feitas, "assistida", "assistidas")} até agora.`}
        </p>
        <div className="acoes">
          {!acabou && <button type="button" className="botao secundario" onClick={() => baixar("plano-de-estudos.ics", agendaDoPlano({ carta: id, nome: nomes.find((c) => c.id === id).nome, plano, semanas, endereco: location.origin + location.pathname }), "text/calendar;charset=utf-8")}>Pôr na agenda</button>}
          <button type="button" className="botao secundario" onClick={editar}>Mudar o plano</button>
          <Imprimir />
          <button type="button" className="botao secundario" onClick={apagar}>Apagar</button>
        </div>
      </div>

      {atrasadas > 0 && !acabou && (
        <p className="recado">
          <span>{atrasadas === 1 ? "Ficou 1 aula" : `Ficaram ${atrasadas} aulas`} de semanas anteriores.</span>
          <button type="button" className="botao secundario" onClick={() => salvar(plano)}>Redistribuir a partir de hoje</button>
        </p>
      )}
      {semAula.length > 0 && (
        <details className="recado">
          <summary>Não cabe tudo: {plural(semAula.length, "tópico ficou", "tópicos ficaram")} sem aula. Para uma aula de cada, seriam cerca de {feito.horasParaTudo} horas por semana.</summary>
          <ul>{semAula.map(({ materia, topico }) => <li key={materia.slug + topico.slug}><Link href={`${base}/aulas/${materia.slug}/${topico.slug}`}>{topico.titulo}</Link> ({materia.nome})</li>)}</ul>
        </details>
      )}

      <nav aria-label="Semanas do plano">
        <ol className="semanas">
          {semanas.map((x, i) => {
            const { total, feitas: n } = andamento[i];
            return (
              <li key={x.n}>
                <button type="button" aria-pressed={aberta === x.n} data-atual={x.n === atual && !acabou || undefined} data-pronta={total > 0 && n === total || undefined}
                  style={{ "--feito": total ? n / total : 0 }}
                  aria-label={`Semana ${x.n}${x.n === atual && !acabou ? ", esta semana" : ""}: ${total ? `${n} de ${total} assistidas` : "provas antigas"}`}
                  onClick={() => setAberta(x.n)}>{x.n}</button>
              </li>
            );
          })}
        </ol>
      </nav>

      <section className="semana" aria-labelledby="t-semana">
        <h2 id="t-semana" ref={titulo} tabIndex={-1}>{aberta === atual && !acabou ? "Esta semana" : `Semana ${aberta}`}</h2>
        <p className="dias-da-semana">
          {s.de === s.ate ? data(s.de) : `${data(s.de)} a ${data(s.ate)}`}
          {daSemana.total > 0 && `, ${duracao(s.min)} de aula, ${daSemana.feitas} de ${daSemana.total} assistidas`}
        </p>
        {s.revisao && (
          <div className="provas-da-semana">
            <p>Semana livre para provas antigas: faça uma com o relógio, confira o gabarito e volte aos tópicos em que errou.</p>
            <p className="acoes">
              <Link href={`${base}/simulado`} className="botao">Fazer um simulado</Link>
              <Link href={`${base}/provas`} className="botao secundario">Ver as provas</Link>
            </p>
          </div>
        )}
        {s.blocos.map((b) => (
          <div key={b.materia.slug + b.topico.slug} className="bloco">
            <h3><Link href={`${base}/aulas/${b.materia.slug}/${b.topico.slug}`}>{b.topico.titulo}</Link> <span>{b.materia.nome}</span></h3>
            <Videos itens={b.videos} />
          </div>
        ))}
        <div className="acoes virar">
          {aberta > 1 && <button type="button" className="botao secundario" onClick={() => ir(aberta - 1)}><Seta para="esquerda" />Semana {aberta - 1}</button>}
          {aberta < semanas.length && <button type="button" className="botao secundario" onClick={() => ir(aberta + 1)}>Semana {aberta + 1}<Seta para="direita" /></button>}
        </div>
      </section>
    </div>
  );
}
