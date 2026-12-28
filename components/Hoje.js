"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { desafiosValidos } from "@/data/desafio";
import { errosValidos, meiaNoite, paraRever } from "@/data/erros";
import { duracao, estudosValidos } from "@/data/estudo";
import { fichasValidas, vencidas } from "@/data/fichas";
import { hojeIso, semanaDe, semanasAte, valido } from "@/data/plano";
import { useGuardado } from "./guardado";

const nada = [];
const vazio = {};

// o que a pessoa tem para hoje nesta carta; quem ainda não usa nada não vê a caixa
export function Hoje({ carta, base, prontos }) {
  const [agora, setAgora] = useState(0);
  useEffect(() => setAgora(Date.now()), []);
  const recente = useGuardado("recente", null);
  const plano = useGuardado(`plano-${carta}`, null);
  const erros = useGuardado("erros", nada);
  const fichas = useGuardado("fichas", vazio);
  const desafio = useGuardado("desafio", vazio);
  const estudo = useGuardado("estudo", nada);

  const itens = useMemo(() => {
    if (!agora) return nada;
    const l = [];
    const r = recente;
    // o endereço é montado aqui, com partes conferidas: o que está no navegador pode ter sido mexido
    if (r?.carta === carta && [r.slug, r.topico].every((x) => /^[a-z0-9-]+$/.test(x)) && typeof r.titulo === "string") l.push(["Continuar de onde parou", r.titulo, `/${r.slug}/${r.topico}`]);
    const hoje = hojeIso();
    if (valido(plano) && hoje < plano.prova) { const total = semanasAte(plano); l.push(["Plano de estudos", `Semana ${semanaDe(plano, hoje, total)} de ${total}`, "/plano"]); }
    const { minhas, vistas } = fichasValidas(fichas);
    const f = [...prontos, { id: "minhas", ids: minhas.map((x) => x.id) }].reduce((s, b) => s + vencidas(b.ids, b.id, vistas, agora).length, 0);
    if (f) l.push(["Flashcards", `${f} para rever`, "/fichas"]);
    const e = errosValidos(erros).filter((x) => x.carta === carta && paraRever(x, agora)).length;
    if (e) l.push(["Caderno de erros", `${e} para rever`, "/erros"]);
    const feitos = desafiosValidos(desafio)[carta];
    if (Object.keys(feitos).length && !feitos[hoje]) l.push(["Desafio do dia", "10 problemas novos", "/desafio-do-dia"]);
    const min = estudosValidos(estudo).filter((x) => x.carta === carta && x.dia >= meiaNoite(agora)).reduce((s, x) => s + x.min, 0);
    if (min) l.push(["Estudado hoje", duracao(min), "/estudo"]);
    return l;
  }, [agora, recente, plano, erros, fichas, desafio, estudo, carta, prontos]);

  if (!itens.length) return null;
  return (
    <section className="para-hoje" aria-labelledby="t-hoje">
      <div><h2 id="t-hoje">Para hoje</h2><Link href={`${base}/aulas/hoje`}>O que estudar hoje, em ordem</Link></div>
      <ul>{itens.map(([nome, valor, para]) => <li key={para}><Link href={`${base}/aulas${para}`}><small>{nome}</small> <strong>{valor}</strong></Link></li>)}</ul>
    </section>
  );
}
