"use client";
import { useState } from "react";
import { gravar, useGuardado } from "./guardado";

const nenhum = [];

export function Visto({ id, rotulo }) {
  const vistos = useGuardado("vistos", nenhum);
  const visto = vistos.includes(id);
  const [agora, setAgora] = useState(false); // anima só no clique, não ao carregar a página
  return (
    <button
      type="button"
      className="visto"
      aria-pressed={visto}
      aria-label={`${visto ? "Assistida" : "Marcar como assistida"}: ${rotulo}`}
      data-agora={agora || undefined}
      onClick={() => {
        setAgora(true);
        gravar("vistos", visto ? vistos.filter((x) => x !== id) : [...vistos, id]);
      }}
    >
      {visto && <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m2 8.5 4 4 8-9" pathLength="1" /></svg>}
      {visto ? "Assistida" : "Marcar como assistida"}
    </button>
  );
}

// "3 de 8 assistidas"; antes da primeira marcação não aparece nada
export function Progresso({ ids, zero }) {
  const vistos = useGuardado("vistos", nenhum);
  const n = ids.filter((id) => vistos.includes(id)).length;
  return n || zero ? <span className="progresso">{n} de {ids.length} assistidas</span> : null;
}
