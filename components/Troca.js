import { ViewTransition } from "react";

// O símbolo com o mesmo nome nas duas páginas viaja de uma para a outra.
export function Troca({ nome, children }) {
  if (!nome) return children;
  return <ViewTransition name={nome} share="simbolo" default="none">{children}</ViewTransition>;
}
