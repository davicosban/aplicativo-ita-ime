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
      className="visto de-aula"
      aria-pressed={visto}
      aria-label={`${visto ? "Assistida" : "Marcar como assistida"}: ${rotulo}`}
      data-agora={agora || undefined}
      onClick={() => {
        setAgora(true);
        gravar("vistos", visto ? vistos.filter((x) => x !== id) : [...vistos, id]);
      }}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <rect x="1.5" y="1.5" width="17" height="17" strokeWidth="1.5" />
        {visto && <path d="m5 10.5 3.5 3.5L15 6.5" pathLength="1" />}
      </svg>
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
