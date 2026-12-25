"use client";
import { gravar, useGuardado } from "./guardado";

const nenhum = [];

export function Visto({ id, rotulo }) {
  const vistos = useGuardado("vistos", nenhum);
  const visto = vistos.includes(id);
  return (
    <button
      type="button"
      className="visto"
      aria-pressed={visto}
      aria-label={`${visto ? "Assistida" : "Marcar como assistida"}: ${rotulo}`}
      onClick={() => gravar("vistos", visto ? vistos.filter((x) => x !== id) : [...vistos, id])}
    >
      {visto ? "Assistida" : "Marcar como assistida"}
    </button>
  );
}

// "3 de 8 assistidas"; antes da primeira marcação não aparece nada
export function Progresso({ ids }) {
  const vistos = useGuardado("vistos", nenhum);
  const n = ids.filter((id) => vistos.includes(id)).length;
  return n ? <span className="progresso">{n} de {ids.length} assistidas</span> : null;
}
