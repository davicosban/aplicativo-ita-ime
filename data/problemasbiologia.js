// Problemas curtos de Biologia que pedem conta, com números sorteados. Mesmo formato de problemas.js.
import { fr, inteiro, um } from "./contas";
import { de, q, v } from "./problemas";

const cruzas = [
  ["Aa", "Aa", [["AA", 1, 4], ["Aa", 1, 2], ["aa", 1, 4]]],
  ["Aa", "aa", [["Aa", 1, 2], ["aa", 1, 2]]],
  ["AA", "Aa", [["AA", 1, 2], ["Aa", 1, 2]]],
];
const sangue = [
  ["I^{A}i", "I^{B}i", [["A", "I^{A}i", 1, 4], ["B", "I^{B}i", 1, 4], ["AB", "I^{A}I^{B}", 1, 4], ["O", "ii", 1, 4]]],
  ["I^{A}I^{B}", "ii", [["A", "I^{A}i", 1, 2], ["B", "I^{B}i", 1, 2]]],
  ["I^{A}i", "ii", [["A", "I^{A}i", 1, 2], ["O", "ii", 1, 2]]],
  ["I^{B}i", "I^{B}i", [["O", "ii", 1, 4]]],
  ["I^{A}I^{B}", "I^{A}I^{B}", [["AB", "I^{A}I^{B}", 1, 2], ["A", "I^{A}I^{A}", 1, 4]]],
];

export const areasBiologia = [
  { id: "genetica", nome: "Genética", gera: de([
    (s) => { const [a, b, l] = um(cruzas, s), [g, n, d] = um(l, s); return q(`No cruzamento ${a} × ${b}, qual é a probabilidade de um descendente ser ${g}?`, fr(n, d), "", `${a} × ${b} dá ${l.map(([x, y, z]) => `${y}/${z} ${x}`).join(" e ").replace(" e ", l.length > 2 ? ", " : " e ")}; P = ${n}/${d}`); },
    (s) => { const [a, b, l] = um(sangue, s), [t, g, n, d] = um(l, s); return q(`Os pais têm genótipos ${a} e ${b}. Qual é a probabilidade de um filho ter sangue tipo ${t}?`, fr(n, d), "", `o tipo ${t} vem de ${g}, que aparece em ${n} de cada ${d} combinações de gametas; P = ${n}/${d}`); },
    (s) => { const [f, x, y, n, d] = um([["dominante nas duas características", "3/4", "3/4", 9, 16], ["dominante na primeira e recessivo na segunda", "3/4", "1/4", 3, 16], ["recessivo nas duas características", "1/4", "1/4", 1, 16]], s); return q(`No cruzamento AaBb × AaBb, com genes independentes, qual é a probabilidade de um descendente ser ${f}?`, fr(n, d), "", `genes independentes: multiplica as probabilidades; P = ${x} · ${y}`); },
    (s) => { const n = inteiro(2, 4, s), doente = s() < 0.5 && n < 4; return q(`Pai e mãe são heterozigotos para o albinismo, que é recessivo. O casal tem ${n} filhos. Qual é a probabilidade de ${doente ? "todos serem" : "nenhum ser"} albino${doente ? "s" : ""}?`, fr(doente ? 1 : 3 ** n, 4 ** n), "", `Aa × Aa: cada filho tem ${doente ? "1/4 de chance de ser albino" : "3/4 de chance de não ser albino"}; P = (${doente ? 1 : 3}/4)^{${n}}`); },
    (s) => q(...um([["Pai e mãe não têm uma doença recessiva, mas os dois são portadores. Um filho nasceu sem a doença. Qual é a probabilidade de ele ser portador?", fr(2, 3), "", "sem a doença, sobram AA (1 parte) e Aa (2 partes); P = 2 ÷ (1 + 2)"], ["A mãe é portadora de hemofilia (ligada ao X) e o pai não tem a doença. Qual é a probabilidade de um menino do casal ter hemofilia?", fr(1, 2), "", "o menino recebe o Y do pai e um dos dois X da mãe, e só um tem o alelo; P = 1/2"], ["A mãe é portadora de hemofilia (ligada ao X) e o pai não tem a doença. Qual é a probabilidade de o casal ter um menino com hemofilia?", fr(1, 4), "", "ser menino é 1/2, e receber o X com o alelo é 1/2; P = 1/2 · 1/2"]], s)),
    (s) => { const n = inteiro(2, 6, s); return q(`Um indivíduo é heterozigoto para ${n} genes independentes. Quantos tipos de gameta ele pode formar?`, fr(2 ** n), "", `cada par de alelos dobra os tipos; total = 2^{${n}}`); },
    (s) => { const t = um([200, 400, 500, 1000], s), p = inteiro(2, 40, s); return q(`Num cruzamento-teste, ${(p * t) / 100} de ${t} descendentes são recombinantes. Qual é a distância entre os dois genes?`, fr(p), "cM", `distância = 100 · recombinantes ÷ total = 100 · ${(p * t) / 100} ÷ ${t}`); },
  ]) },
  { id: "dna", nome: "DNA e cromossomos", gera: de([
    (s) => { const a = inteiro(8, 42, s), [x, y] = um([["adenina", "guanina"], ["timina", "citosina"], ["citosina", "adenina"], ["guanina", "timina"]], s); return q(`Numa molécula de DNA de fita dupla, ${a}% das bases são ${x}. Qual é a porcentagem de ${y}?`, fr(50 - a), "%", `A = T e C = G, então uma base de cada par, somadas, dá 50%; ${y} = 50 − ${a}`); },
    (s) => { const p = inteiro(4, 30, s) * 50, a = inteiro(1, p / 50 - 1, s) * 50; return q(`Um trecho de DNA tem ${p} pares de bases e ${a} adeninas. Quantas citosinas ele tem?`, fr(p - a), "", `cada par é A com T ou C com G; C = pares − A = ${p} − ${a}`); },
    (s) => { const n = inteiro(30, 400, s); return q(`A parte traduzida de um RNA mensageiro, sem contar o códon de parada, tem ${3 * n} nucleotídeos. Quantos aminoácidos tem a proteína?`, fr(n), "", `cada códon tem 3 nucleotídeos; aminoácidos = ${3 * n} ÷ 3`); },
    (s) => { const n = inteiro(2, 9, s); return q(`Uma molécula de DNA passa por ${n} ciclos de replicação. Quantas moléculas ela forma?`, fr(2 ** n), "", `cada ciclo dobra o número de moléculas; total = 2^{${n}}`); },
    (s) => { const [nome, n] = um([["humana", 46], ["de cão", 78], ["de milho", 20], ["de drosófila", 8], ["de ervilha", 14], ["de cavalo", 64], ["de gato", 38]], s), [f, r, c] = um([["cromossomos há num gameta", n / 2, `a meiose divide por dois; n = ${n} ÷ 2`], ["cromátides há na metáfase da mitose", 2 * n, `cada cromossomo está duplicado, com 2 cromátides; cromátides = 2 · ${n}`], ["cromossomos tem cada célula-filha da mitose", n, `a mitose mantém o número de cromossomos; total = ${n}`]], s); return q(`Uma célula ${nome} tem 2n = ${n} cromossomos. Quantos${f.startsWith("cromátides") ? "@" : ""} ${f}?`.replace("Quantos@", "Quantas"), fr(r), "", c); },
  ]) },
  { id: "populacoes", nome: "Populações e ecologia", gera: de([
    (s) => { const b = inteiro(1, 9, s), a = 10 - b; return { ...q(`Uma população está em equilíbrio de Hardy-Weinberg, e ${v((b * b) / 100)} dela é aa. Qual é a frequência de heterozigotos?`, fr(2 * a * b, 100), "", `q^{2} = ${v((b * b) / 100)}, então q = ${v(b / 10)} e p = 1 − q = ${v(a / 10)}; 2 · p · q = 2 · ${v(a / 10)} · ${v(b / 10)}`), decimal: true }; },
    (s) => { const b = inteiro(1, 9, s); return { ...q(`Numa população em equilíbrio de Hardy-Weinberg, o alelo a tem frequência ${v(b / 10)}. Qual é a frequência de indivíduos aa?`, fr(b * b, 100), "", `q^{2} = ${v(b / 10)}^{2}`), decimal: true }; },
    (s) => { const k = inteiro(1, 3, s), E = inteiro(1, 9, s) * 10000; return q(`Os produtores de um ecossistema fixam ${E} kcal, e 10% da energia passa de um nível trófico para o seguinte. Quanto chega aos consumidores ${["primários", "secundários", "terciários"][k - 1]}?`, fr(E, 10 ** k), "kcal", `a cada nível a energia é dividida por 10; E = ${E} ÷ 10^{${k}}`); },
    (s) => { const R = um([4, 5, 8, 10], s), M = inteiro(4, 12, s) * 10, C = R * inteiro(3, 9, s); return q(`Foram marcados e soltos ${M} peixes de um lago. Dias depois, de ${C} capturados, ${R} tinham marca. Quantos peixes há no lago, por essa estimativa?`, fr((M * C) / R), "peixes", `M ÷ N = marcados na 2ª captura ÷ total da 2ª captura; N = ${M} · ${C} ÷ ${R}`); },
    (s) => { const N = inteiro(5, 40, s) * 20, [n, m, i, e] = [40, 30, 20, 20].map((x) => inteiro(2, x, s)); return q(`Uma população de ${N} indivíduos teve, em um ano, ${n} nascimentos, ${m} mortes, ${i} imigrantes e ${e} emigrantes. Com quantos ela terminou?`, fr(N + n - m + i - e), "indivíduos", `N = N_{0} + nascimentos − mortes + imigrantes − emigrantes = ${N} + ${n} − ${m} + ${i} − ${e}`); },
    (s) => { const A = um([2, 4, 5, 10, 20], s), n = inteiro(3, 40, s) * 10; return q(`Há ${n} árvores de uma espécie em ${A} hectares. Qual é a densidade populacional?`, fr(n, A), "árvores/ha", `D = N ÷ A = ${n} ÷ ${A}`); },
  ]) },
];
