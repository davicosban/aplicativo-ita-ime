"use client";
import dynamic from "next/dynamic";

// cada simulação é um arquivo à parte: a página de uma matéria não baixa as das outras
const pecas = {
  juros: dynamic(() => import("./Juros").then((m) => m.Juros)),
  triangulo: dynamic(() => import("./Triangulo").then((m) => m.Triangulo)),
  complexos: dynamic(() => import("./Complexos").then((m) => m.Complexos)),
  colisoes: dynamic(() => import("./Choque").then((m) => m.Choque)),
  mola: dynamic(() => import("./Mola").then((m) => m.Mola)),
  refracao: dynamic(() => import("./Refracao").then((m) => m.Refracao)),
  campo: dynamic(() => import("./Campo").then((m) => m.Campo)),
  pilha: dynamic(() => import("./Pilha").then((m) => m.Pilha)),
  bohr: dynamic(() => import("./Bohr").then((m) => m.Bohr)),
  "meia-vida": dynamic(() => import("./MeiaVida").then((m) => m.MeiaVida)),
  dados: dynamic(() => import("./Dados").then((m) => m.Dados)),
  rampa: dynamic(() => import("./Plano").then((m) => m.Plano)),
  equilibrio: dynamic(() => import("./Equilibrio").then((m) => m.Equilibrio)),
  selecao: dynamic(() => import("./Selecao").then((m) => m.Selecao)),
  crase: dynamic(() => import("./Crase").then((m) => m.Crase)),
  verso: dynamic(() => import("./Verso").then((m) => m.Verso)),
  "tempos-verbais": dynamic(() => import("./Verbo").then((m) => m.Verbo)),
  "mesmo-ano": dynamic(() => import("./MesmoAno").then((m) => m.MesmoAno)),
  estacoes: dynamic(() => import("./Dia").then((m) => m.Dia)),
  silogismo: dynamic(() => import("./Silogismo").then((m) => m.Silogismo)),
  correcao: dynamic(() => import("./DuasNotas").then((m) => m.DuasNotas)),
};

export function Peca({ id }) {
  const Desta = pecas[id];
  return <Desta />;
}
