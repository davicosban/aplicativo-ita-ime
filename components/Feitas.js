"use client";
import { useResultados } from "./Resultados";

// na lista de provas: os simulados que a pessoa já fez daquela edição
export function Feitas({ carta, vest, ano }) {
  const feitas = useResultados().filter((r) => r.carta === carta && r.vest === vest && r.ano === ano);
  if (!feitas.length) return null;
  return (
    <ul className="feitas" aria-label={`Seus simulados de ${vest} ${ano}`}>
      {feitas.map((r) => <li key={r.dia}><b>{r.acertos} de {r.total}</b> em {r.prova}</li>)}
    </ul>
  );
}
