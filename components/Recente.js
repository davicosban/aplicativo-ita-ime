"use client";
import Link from "next/link";
import { useEffect } from "react";
import { nomes } from "@/data/nomes";
import { gravar, useGuardado } from "./guardado";
import { Seta } from "./Seta";
import { Progresso } from "./Visto";

// guarda o último tópico aberto, para a página inicial oferecer a volta a ele
export function Lembrar({ carta, slug, topico, titulo, materia, ids, idsMateria }) {
  useEffect(() => gravar("recente", { carta, slug, topico, titulo, materia, ids, idsMateria }), [carta, slug, topico]); // só ao trocar de tópico
  return null;
}

const textos = (lista) => Array.isArray(lista) && lista.every((x) => typeof x === "string");

export function Continuar() {
  const r = useGuardado("recente", null);
  const carta = nomes.find((c) => c.id === r?.carta);
  // o endereço é montado aqui, com partes conferidas: o que está no navegador pode ter sido mexido
  if (!carta || ![r.slug, r.topico].every((x) => /^[a-z0-9-]+$/.test(x)) || !textos([r.titulo, r.materia]) || !textos(r.ids) || !textos(r.idsMateria)) return null;
  return (
    <Link href={`${carta.base}/aulas/${r.slug}/${r.topico}`} className="continuar">
      <span>
        Continuar de onde parou
        <strong>{r.titulo}</strong>
        <small>{r.materia}, Carta {carta.nome}</small>
        <small className="andamento">
          <span>No tópico: <Progresso ids={r.ids} zero /></span>
          <span>Em {r.materia}: <Progresso ids={r.idsMateria} zero /></span>
        </small>
      </span>
      <Seta para="direita" />
    </Link>
  );
}
