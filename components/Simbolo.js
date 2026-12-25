import { Pico } from "./Pico";
import { Farol } from "./Farol";
import { Constelacao } from "./Constelacao";

export function Simbolo({ carta, materia }) {
  if (carta.id === "militares") return <Farol />;
  if (carta.id === "fuvest") return <Constelacao figura={materia} />;
  return <Pico />;
}
