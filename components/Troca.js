import { cloneElement, ViewTransition } from "react";

// O símbolo ou o título com o mesmo nome nas duas páginas viaja de uma para a outra. No Safari quem faz isso é leve.js, pelo data-troca.
export function Troca({ nome, tipo = "simbolo", children }) {
  if (!nome) return children;
  return <ViewTransition name={nome} share={tipo} default="none">{cloneElement(children, { "data-troca": nome, "data-tipo": tipo })}</ViewTransition>;
}
