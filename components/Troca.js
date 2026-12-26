import { ViewTransition } from "react";

// O símbolo ou o título com o mesmo nome nas duas páginas viaja de uma para a outra.
export function Troca({ nome, tipo = "simbolo", children }) {
  if (!nome) return children;
  return <ViewTransition name={nome} share={tipo} default="none">{children}</ViewTransition>;
}
