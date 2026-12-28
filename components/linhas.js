// As duas linhas da carta Enem, uma por dia de prova, na mesma caixa da planta da cidade (2200 x 1400).
export const W = 2200, H = 1400;
export const linhas = [
  { id: "dia1", nome: "1º dia", paradas: ["redacao", "portugues", "artes", "linguas", "historia", "geografia", "filosofia"], d: "M1010,360V605L1100,695V945L1190,1035" },
  { id: "dia2", nome: "2º dia", paradas: ["matematica", "fisica", "quimica", "biologia"], d: "M1480,410V640L1600,760V950" },
];
export const linhaDe = (materia) => linhas.find((l) => l.paradas.includes(materia));
