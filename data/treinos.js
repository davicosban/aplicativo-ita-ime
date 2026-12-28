// Os treinos de cada carta, com a chave em que a marca de cada assunto fica guardada.
import { assuntos } from "./contas";
import { temBiologia, temGeografia } from "./pratica";
import { areas, daCarta } from "./problemas";
import { areasBiologia } from "./problemasbiologia";
import { areasGeografia } from "./problemasgeografia";
import { areasHistoria } from "./problemashistoria";
import { areasIngles, areasPortugues } from "./problemaslinguas";
import { areasMatematica } from "./problemasmatematica";
import { areasQuimica } from "./problemasquimica";
import { temTempo } from "./tempo";

const nomes = (prefixo, lista) => [{ id: "tudo", nome: "Tudo misturado" }, ...lista].map((a) => [prefixo + a.id, a.nome]);
export const treinosDe = (c) => [
  { rota: "treino-de-contas", nome: "Contas", areas: nomes("", assuntos) },
  { rota: "treino-de-matematica", nome: "Matemática", areas: nomes("m-", daCarta(areasMatematica, c.id)) },
  { rota: "treino-de-fisica", nome: "Física", areas: nomes("f-", daCarta(areas, c.id)) },
  { rota: "treino-de-quimica", nome: "Química", areas: nomes("q-", daCarta(areasQuimica, c.id)) },
  ...(temBiologia(c) ? [{ rota: "treino-de-biologia", nome: "Biologia", areas: nomes("b-", areasBiologia) }] : []),
  ...(temTempo(c) ? [{ rota: "treino-de-historia", nome: "História", areas: nomes("h-", areasHistoria) }] : []),
  ...(temGeografia(c) ? [{ rota: "treino-de-geografia", nome: "Geografia", areas: nomes("g-", areasGeografia) }] : []),
  { rota: "treino-de-portugues", nome: "Português", areas: nomes("p-", areasPortugues) },
  { rota: "treino-de-ingles", nome: "Inglês", areas: nomes("i-", areasIngles) },
];
