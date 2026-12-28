"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nomes } from "@/data/nomes";
import { hojeIso, semanaDe, semanasAte, valido } from "@/data/plano";
import { useGuardado } from "./guardado";
import { Seta } from "./Seta";

// botão da página de aulas: muda de texto para quem já tem um plano
export function LinkPlano({ carta, base }) {
  const tem = valido(useGuardado(`plano-${carta}`, null));
  return <Link href={`${base}/aulas/plano`} className="botao">{tem ? "Abrir meu plano de estudos" : "Montar meu plano de estudos"}</Link>;
}

function Plano({ carta, hoje }) {
  const p = useGuardado(`plano-${carta.id}`, null);
  if (!valido(p) || hoje >= p.prova) return null;
  const total = semanasAte(p);
  return (
    <Link href={`${carta.base}/aulas/plano`} className="continuar">
      <span>
        Plano de estudos
        <strong>Semana {semanaDe(p, hoje, total)} de {total}</strong>
        <small>Carta {carta.nome}</small>
      </span>
      <Seta para="direita" />
    </Link>
  );
}

// página inicial: a volta aos planos em andamento
export function Planos() {
  const [hoje, setHoje] = useState(null);
  useEffect(() => setHoje(hojeIso()), []);
  return hoje && nomes.map((c) => <Plano key={c.id} carta={c} hoje={hoje} />);
}
