import { Pico } from "./Pico";
import { Farol } from "./Farol";
import { Constelacao } from "./Constelacao";
import { Estacao } from "./Estacao";

export function Simbolo({ carta, materia, ...resto }) {
  if (carta.id === "militares") return <Farol {...resto} />;
  if (carta.id === "fuvest") return <Constelacao figura={materia} {...resto} />;
  if (carta.id === "enem") return <Estacao materia={materia} {...resto} />;
  return <Pico {...resto} />;
}
