"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { contasValidas, quantas } from "@/data/contas";
import { desafiosValidos } from "@/data/desafio";
import { errosValidos, meiaNoite, paraRever } from "@/data/erros";
import { duracao, estudosValidos } from "@/data/estudo";
import { fichasValidas, vencidas } from "@/data/fichas";
import { erradasDe, respostasValidas } from "@/data/provasresolvidas";
import { treinoDeHoje } from "@/data/nivel";
import { aulasDeHoje, hojeIso, valido } from "@/data/plano";
import { vistosValidos } from "@/data/resultados";
import { useDiagnostico } from "./Diagnostico";
import { lerGuardado, useGuardado } from "./guardado";
import { Videos } from "./Videos";

const nada = [];
const vazio = {};
const n = (x, um, varios) => `${x} ${x === 1 ? um : varios}`;

// O que estudar hoje, na ordem: rever o que venceu, assistir à aula, treinar o ponto mais fraco e fechar com o desafio.
export function Roteiro({ carta, base, prontos, conteudo, treinos }) {
  const [agora, setAgora] = useState(0);
  // a página pode ficar aberta de um dia para o outro
  useEffect(() => {
    const ver = () => setAgora((a) => (a && hojeIso(new Date(a)) === hojeIso() ? a : Date.now()));
    ver();
    document.addEventListener("visibilitychange", ver);
    return () => document.removeEventListener("visibilitychange", ver);
  }, []);
  const recente = useGuardado("recente", null);
  const guardado = useGuardado(`plano-${carta}`, null);
  const erros = useGuardado("erros", nada);
  const fichas = useGuardado("fichas", vazio);
  const desafio = useGuardado("desafio", vazio);
  const estudo = useGuardado("estudo", nada);
  const contas = useGuardado("contas", vazio);
  const provas = useGuardado("provas", vazio);
  const d = useDiagnostico(carta);

  const hoje = agora ? hojeIso(new Date(agora)) : "";
  const plano = agora && valido(guardado) && hoje < guardado.prova && hoje >= guardado.inicio ? guardado : null;
  // a lista não muda enquanto a página está aberta: a aula marcada como assistida continua à vista
  const semana = useMemo(() => plano && aulasDeHoje(conteudo, plano, hoje, vistosValidos(lerGuardado("vistos"))), [plano, conteudo, hoje]);
  const treino = useMemo(() => agora && treinoDeHoje(treinos, contasValidas(contas), d, hoje), [agora, treinos, contas, d, hoje]);

  if (!agora) return <p role="status" className="espera">Abrindo o seu dia…</p>;

  const { minhas, vistas } = fichasValidas(fichas);
  const cartoes = [...prontos, { id: "minhas", ids: minhas.map((x) => x.id) }].reduce((s, b) => s + vencidas(b.ids, b.id, vistas, agora).length, 0);
  const paraVer = errosValidos(erros).filter((x) => x.carta === carta && paraRever(x, agora)).length;
  const deProva = carta === "ita" ? erradasDe(respostasValidas(provas)).length : 0;
  const feito = desafiosValidos(desafio)[carta][hoje];
  const min = estudosValidos(estudo).filter((x) => x.carta === carta && x.dia >= meiaNoite(agora)).reduce((s, x) => s + x.min, 0);
  const r = recente?.carta === carta && [recente.slug, recente.topico].every((x) => /^[a-z0-9-]+$/.test(x)) && typeof recente.titulo === "string" ? recente : null;

  const passos = [
    cartoes > 0 && { id: "flashcards", titulo: `Reveja ${n(cartoes, "flashcard", "flashcards")}`, texto: "São os que venceram hoje. Comece por eles, enquanto a cabeça está descansada.", botao: ["Rever os flashcards", "/aulas/fichas"] },
    paraVer > 0 && { id: "erros", titulo: `Refaça ${n(paraVer, "questão que você errou", "questões que você errou")}`, texto: "Tente de novo antes de olhar a resolução.", botao: ["Abrir o caderno de erros", "/aulas/erros"] },
    deProva > 0 && { id: "de-prova", titulo: `Refaça ${deProva > 10 ? "algumas das" : deProva === 1 ? "a" : "as"} ${n(deProva, "questão de prova que errou", "questões de prova que errou")}`, texto: "Elas saem da conta quando você acertar.", botao: ["Ver as questões", "/resolucoes/erradas"] },
    semana?.aulas.length > 0 && {
      id: "aulas", titulo: semana.aulas.length === 1 ? "Assista à próxima aula do plano" : `Assista às ${semana.aulas.length} próximas aulas do plano`,
      texto: <>Semana {semana.n} de {semana.total}.{semana.atrasadas > 0 && ` ${n(semana.atrasadas, "aula ficou", "aulas ficaram")} de semanas anteriores.`} <Link href={`${base}/aulas/plano`}>Ver o plano</Link></>,
      dentro: <Videos itens={semana.aulas} />,
    },
    semana && !semana.aulas.length && (semana.revisao
      ? { id: "prova", titulo: "Faça uma prova antiga", texto: `Semana ${semana.n} de ${semana.total}: as aulas acabaram e o plano reserva este tempo para provas.`, botao: ["Fazer um simulado", "/simulado"] }
      : { id: "em-dia", titulo: "As aulas da semana estão em dia", texto: `Semana ${semana.n} de ${semana.total}. Dá para adiantar a próxima.`, botao: ["Abrir o plano", "/aulas/plano"] }),
    !semana && r && { id: "continuar", titulo: `Continue ${r.titulo}`, texto: "Foi o último tópico que você abriu.", botao: ["Abrir o tópico", `/aulas/${r.slug}/${r.topico}`] },
    !semana && { id: "plano", titulo: "Monte o seu plano", texto: "Diga o dia da prova e quantas horas você tem. As aulas de cada dia aparecem aqui.", botao: ["Montar o plano", "/aulas/plano"] },
    { id: "treino", titulo: `Treine ${treino.id === "tudo" ? `${treino.treino}, tudo misturado` : `${treino.nome}, de ${treino.treino}`}`, texto: treino.porque, botao: ["Começar o treino", `/aulas${treino.para}`] },
    !feito && { id: "desafio", titulo: "Feche com o desafio do dia", texto: `${quantas} problemas, os mesmos para todo mundo hoje.`, botao: ["Abrir o desafio", "/aulas/desafio-do-dia"] },
  ].filter(Boolean);
  const feitos = [min > 0 && `${duracao(min)} de estudo`, feito && `desafio do dia, ${feito[0]} de ${quantas}`].filter(Boolean);

  return (
    <div className="roteiro">
      <h2>{new Date(agora).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</h2>
      {feitos.length > 0 && <p className="roteiro-feito">Feito hoje: {feitos.join(" e ")}.</p>}
      {!d && (
        <p className="recado">
          <span>O diagnóstico mostra em que matéria você está mais fraco e ajusta esta lista.</span>
          <Link href={`${base}/aulas/diagnostico`} className="botao secundario">Fazer o diagnóstico</Link>
        </p>
      )}
      <ol>
        {passos.map((p, i) => (
          <li key={p.id}>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
            {p.dentro}
            {p.botao && <p><Link href={base + p.botao[1]} className={`botao${i ? " secundario" : ""}`}>{p.botao[0]}</Link></p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
