"use client";
import { useMemo } from "react";
import { conferidos } from "@/data/resultados";
import { gravar, useGuardado } from "./guardado";

const nenhum = [];
export const tempo = (s) => s < 3570 ? `${Math.max(1, Math.round(s / 60))} min` : `${Math.floor(s / 3600)} h ${String(Math.round((s % 3600) / 60) % 60).padStart(2, "0")} min`;
const quando = (ms) => new Date(ms).toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" }).replace(/\./g, "");

export function useResultados() {
  const guardados = useGuardado("resultados", nenhum);
  return useMemo(() => conferidos(guardados), [guardados]);
}

// os simulados desta carta, do mais novo para o mais velho
export function Resultados({ carta, titulo, vazio = null }) {
  const todos = useResultados();
  const lista = todos.filter((r) => r.carta === carta);
  if (!lista.length) return vazio;
  return (
    <>
    {titulo && <h2>{titulo}</h2>}
    <ul className="resultados">
      {lista.map((r) => {
        const nome = `${r.vest} ${r.ano}, ${r.prova}`;
        return (
          <li key={r.dia}>
            <span><strong>{nome}</strong><small>{quando(r.dia)}, em {tempo(r.gasto)}</small></span>
            <span className="acerto"><i className="medidor" style={{ "--parte": r.acertos / r.total }} /><b>{r.acertos} de {r.total}</b> <small>{Math.round((r.acertos / r.total) * 100)}%</small></span>
            <button type="button" className="visto" aria-label={`Apagar ${nome}`} onClick={() => confirm("Apagar este resultado?") && gravar("resultados", todos.filter((x) => x !== r))}>Apagar</button>
          </li>
        );
      })}
    </ul>
    </>
  );
}
