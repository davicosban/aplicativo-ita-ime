// Quadro de Punnett. Cada gene é um par de alelos; os gametas repetidos saem, porque os que ficam têm chances iguais.
const pares = (g) => [...new Set(g)]; // alelos diferentes de um gene
const gene = (dominante, recessivo) => [[dominante, dominante], [dominante, recessivo], [recessivo, recessivo]];
const A = gene("A", "a"), B = gene("B", "b");
const dois = A.flatMap((a) => B.map((b) => [a, b]));
const [IA, IB, i] = ["I^{A}", "I^{B}", "i"];
const abo = [[IA, IA], [IA, i], [IB, IB], [IB, i], [IA, IB], [i, i]].map((g) => [g]);
const [XD, Xd, Y] = ["X^{D}", "X^{d}", "Y"];
const peso = [IA, IB, "A", "B", XD, "a", "b", Xd, i, Y];
const junta = (x, y) => [x, y].sort((m, n) => peso.indexOf(m) - peso.indexOf(n));

export const escrever = (g) => g.map((par) => par.join("")).join("");
export const cruzamentos = [
  { id: "um", nome: "Um gene", dica: "A domina a. Dois heterozigotos dão três dominantes para cada recessivo.",
    mae: A.map((g) => [g]), pai: A.map((g) => [g]), inicio: [1, 1],
    fenotipo: ([g]) => (g.includes("A") ? "Dominante" : "Recessivo") },
  { id: "dois", nome: "Dois genes", dica: "Os genes estão em cromossomos diferentes, então cada par se separa sem depender do outro.",
    mae: dois, pai: dois, inicio: [4, 4],
    fenotipo: ([a, b]) => `${a.includes("A") ? "A dominante" : "a recessivo"}, ${b.includes("B") ? "B dominante" : "b recessivo"}` },
  { id: "abo", nome: "Sangue ABO", dica: "I^{A} e I^{B} aparecem juntos (codominância). Os dois dominam i.",
    mae: abo, pai: abo, inicio: [1, 3],
    fenotipo: ([g]) => { const a = g.includes(IA), b = g.includes(IB); return `Tipo ${a && b ? "AB" : a ? "A" : b ? "B" : "O"}`; } },
  { id: "x", nome: "Daltonismo", dica: "O gene fica no X, e d causa daltonismo. O filho recebe o X da mãe, então um só d já basta para ele ser daltônico.",
    mae: [[XD, XD], [XD, Xd], [Xd, Xd]].map((g) => [g]), pai: [[XD, Y], [Xd, Y]].map((g) => [g]), inicio: [1, 0],
    fenotipo: ([g]) => (g.includes(Y) ? (g.includes(XD) ? "Filho com visão normal" : "Filho daltônico") : !g.includes(XD) ? "Filha daltônica" : g.includes(Xd) ? "Filha portadora" : "Filha sem o alelo d") },
];

export const gametas = (genotipo) => genotipo.reduce((todos, par) => todos.flatMap((g) => pares(par).map((alelo) => [...g, alelo])), [[]]);

const mdc = (a, b) => (b ? mdc(b, a % b) : a);
export function cruzar(tipo, mae, pai) {
  const gm = gametas(mae), gp = gametas(pai);
  const quadro = gm.map((m) => gp.map((p) => { const g = m.map((alelo, k) => junta(alelo, p[k])); return { genotipo: escrever(g), fenotipo: tipo.fenotipo(g) }; }));
  const total = gm.length * gp.length, celulas = quadro.flat();
  const contar = (chave) => {
    const n = new Map();
    for (const c of celulas) n.set(c[chave], (n.get(c[chave]) ?? 0) + 1);
    return [...n].map(([nome, vezes]) => { const d = mdc(vezes, total); return { nome, vezes, fracao: vezes === total ? "1" : `${vezes / d}/${total / d}`, parte: vezes / total }; }).sort((a, b) => b.vezes - a.vezes);
  };
  return { maes: gm.map((g) => g.join("")), pais: gp.map((g) => g.join("")), quadro, total, genotipos: contar("genotipo"), fenotipos: contar("fenotipo") };
}
