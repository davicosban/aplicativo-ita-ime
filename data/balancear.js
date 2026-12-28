// Equações para treinar balanceamento. Cada uma: "reagentes -> produtos" e o que ela é. Os coeficientes saem da conta dos átomos e das cargas (balancear),
// então não ficam escritos aqui. Fórmulas em ASCII: H2SO4, MnO4^-, Fe^3+.
const grupos = [
  { id: "tentativa", nome: "Por tentativa", dica: "Comece pelo elemento que aparece em menos lugares e deixe o oxigênio para o fim.", lista: [
    ["H2 + O2 -> H2O", "Formação da água"], ["N2 + H2 -> NH3", "Síntese da amônia (Haber-Bosch)"], ["Fe + O2 -> Fe2O3", "Oxidação do ferro"], ["Al + O2 -> Al2O3", "Oxidação do alumínio"],
    ["CH4 + O2 -> CO2 + H2O", "Combustão do metano"], ["C3H8 + O2 -> CO2 + H2O", "Combustão do propano"], ["C2H6O + O2 -> CO2 + H2O", "Combustão do etanol"], ["C8H18 + O2 -> CO2 + H2O", "Combustão do octano"], ["C6H12O6 -> C2H6O + CO2", "Fermentação alcoólica"], ["CO2 + H2O -> C6H12O6 + O2", "Fotossíntese, equação global"],
    ["KClO3 -> KCl + O2", "Decomposição do clorato de potássio"], ["H2O2 -> H2O + O2", "Decomposição da água oxigenada"], ["NaN3 -> Na + N2", "Azida de sódio, usada em airbags"], ["SO2 + O2 -> SO3", "Etapa da produção de ácido sulfúrico"], ["Al + HCl -> AlCl3 + H2", "Metal com ácido"], ["Na + H2O -> NaOH + H2", "Metal alcalino com água"],
    ["Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O", "Neutralização total"], ["Al(OH)3 + H2SO4 -> Al2(SO4)3 + H2O", "Neutralização total"], ["Fe2O3 + CO -> Fe + CO2", "Alto-forno"], ["Al + Fe2O3 -> Al2O3 + Fe", "Aluminotermia"], ["FeS2 + O2 -> Fe2O3 + SO2", "Ustulação da pirita"], ["NH3 + O2 -> NO + H2O", "Etapa da produção de ácido nítrico (Ostwald)"],
    ["CaC2 + H2O -> C2H2 + Ca(OH)2", "Obtenção do acetileno"], ["P4 + O2 -> P4O10", "Queima do fósforo branco"], ["Na2CO3 + HCl -> NaCl + H2O + CO2", "Carbonato com ácido"], ["AgNO3 + CaCl2 -> AgCl + Ca(NO3)2", "Precipitação do cloreto de prata"], ["Pb(NO3)2 + KI -> PbI2 + KNO3", "Precipitado amarelo de iodeto de chumbo"], ["NH4NO3 -> N2O + H2O", "Decomposição do nitrato de amônio"],
  ] },
  { id: "redox", nome: "Oxirredução", dica: "Ache quem muda de número de oxidação. Os elétrons perdidos têm de ser iguais aos recebidos.", lista: [
    ["Cu + HNO3 -> Cu(NO3)2 + NO + H2O", "Cobre com ácido nítrico diluído"], ["Cu + HNO3 -> Cu(NO3)2 + NO2 + H2O", "Cobre com ácido nítrico concentrado"], ["Cu + H2SO4 -> CuSO4 + SO2 + H2O", "Cobre com ácido sulfúrico concentrado e quente"], ["KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O", "Obtenção de cloro no laboratório"], ["MnO2 + HCl -> MnCl2 + Cl2 + H2O", "Obtenção de cloro no laboratório"],
    ["K2Cr2O7 + HCl -> KCl + CrCl3 + Cl2 + H2O", "Dicromato em meio ácido"], ["KMnO4 + FeSO4 + H2SO4 -> K2SO4 + MnSO4 + Fe2(SO4)3 + H2O", "Titulação de ferro(II)"], ["KMnO4 + H2C2O4 + H2SO4 -> K2SO4 + MnSO4 + CO2 + H2O", "Permanganato com ácido oxálico"], ["P + HNO3 + H2O -> H3PO4 + NO", "Fósforo com ácido nítrico"], ["I2 + HNO3 -> HIO3 + NO2 + H2O", "Iodo com ácido nítrico"],
    ["Cl2 + NaOH -> NaCl + NaClO3 + H2O", "Desproporcionação a quente"], ["Cl2 + NaOH -> NaCl + NaClO + H2O", "Desproporcionação a frio"], ["Zn + HNO3 -> Zn(NO3)2 + NH4NO3 + H2O", "Zinco com ácido nítrico muito diluído"], ["As2S3 + HNO3 + H2O -> H3AsO4 + H2SO4 + NO", "Dois elementos se oxidam"], ["CrI3 + Cl2 + NaOH -> Na2CrO4 + NaIO4 + NaCl + H2O", "Um desafio clássico"],
  ] },
  { id: "ionicas", nome: "Iônicas", dica: "Além dos átomos, a carga total tem de ser igual dos dois lados.", lista: [
    ["Al + H^+ -> Al^3+ + H2", "Metal em meio ácido"], ["Ag^+ + Cu -> Ag + Cu^2+", "Pilha de cobre e prata"], ["MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O", "Titulação de ferro(II)"], ["Cr2O7^2- + Fe^2+ + H^+ -> Cr^3+ + Fe^3+ + H2O", "Dicromato com ferro(II)"], ["MnO4^- + C2O4^2- + H^+ -> Mn^2+ + CO2 + H2O", "Titulação do oxalato"],
    ["Cu + NO3^- + H^+ -> Cu^2+ + NO + H2O", "Cobre em meio ácido com nitrato"], ["MnO4^- + SO3^2- + H2O -> MnO2 + SO4^2- + OH^-", "Permanganato em meio neutro"], ["Cr(OH)3 + ClO^- + OH^- -> CrO4^2- + Cl^- + H2O", "Hipoclorito em meio básico"], ["S2O3^2- + I2 -> S4O6^2- + I^-", "Iodometria"], ["IO3^- + I^- + H^+ -> I2 + H2O", "Formação de iodo"], ["Cl2 + OH^- -> Cl^- + ClO3^- + H2O", "Desproporcionação a quente"], ["Al + OH^- + H2O -> Al(OH)4^- + H2", "Alumínio em meio básico"],
  ] },
];

// "Ca3(PO4)2" vira { Ca: 3, P: 2, O: 8, carga: 0 }
export function atomos(f) {
  const [corpo, c] = f.split("^");
  const conta = {};
  const soma = (t, k) => { for (const [, el, n, dentro, m] of t.matchAll(/([A-Z][a-z]?)(\d*)|\(([^)]+)\)(\d*)/g)) el ? (conta[el] = (conta[el] ?? 0) + k * (Number(n) || 1)) : soma(dentro, k * (Number(m) || 1)); };
  soma(corpo, 1);
  conta.carga = c ? (Number(c.slice(0, -1)) || 1) * (c.endsWith("-") ? -1 : 1) : 0;
  return conta;
}
const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a));

// menores coeficientes inteiros, por escalonamento com inteiros
export function balancear(esq, dir) {
  const termos = [...esq, ...dir].map(atomos), n = termos.length;
  const linhas = [...new Set(termos.flatMap((t) => Object.keys(t)))].map((el) => termos.map((t, i) => (t[el] ?? 0) * (i < esq.length ? 1 : -1)));
  const pivos = [];
  for (let c = 0, l = 0; c < n && l < linhas.length; c++) {
    const p = linhas.findIndex((x, i) => i >= l && x[c]);
    if (p < 0) continue;
    [linhas[l], linhas[p]] = [linhas[p], linhas[l]];
    for (let i = 0; i < linhas.length; i++) if (i !== l && linhas[i][c]) {
      const a = linhas[l][c], b = linhas[i][c], nova = linhas[i].map((x, j) => x * a - linhas[l][j] * b), g = nova.reduce(mdc, 0) || 1;
      linhas[i] = nova.map((x) => x / g);
    }
    pivos.push(c);
    l++;
  }
  if (pivos.length !== n - 1) return null; // sem solução única
  const livre = [...Array(n).keys()].find((c) => !pivos.includes(c));
  const m = pivos.reduce((k, c, l) => { const d = Math.abs(linhas[l][c]) / mdc(linhas[l][c], linhas[l][livre]); return (k * d) / mdc(k, d); }, 1);
  const r = Array(n).fill(m);
  pivos.forEach((c, l) => { r[c] = (-linhas[l][livre] * m) / linhas[l][c]; });
  const g = r.reduce(mdc, 0);
  return r.every((x) => x > 0) ? r.map((x) => x / g) : null;
}

const id = (t) => t.replace(/->/g, "").replace(/\^/g, "").replace(/\+(?=\s|$)/g, "p").replace(/-(?=\s|$)/g, "n").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
export const equacoes = grupos.map((g) => ({ ...g, lista: g.lista.map(([t, nome]) => {
  const [esq, dir] = t.split(" -> ").map((l) => l.split(" + "));
  return { id: id(t), nome, esq, dir };
}) }));

// quanto há de cada elemento (e de carga) dos dois lados, com os coeficientes dados
export function conferir({ esq, dir }, coef) {
  const total = (lado, desde) => { const s = {}; lado.forEach((f, i) => Object.entries(atomos(f)).forEach(([el, n]) => { s[el] = (s[el] ?? 0) + n * coef[desde + i]; })); return s; };
  const a = total(esq, 0), b = total(dir, esq.length);
  const itens = Object.keys(a).filter((el) => el !== "carga" || [...esq, ...dir].some((f) => f.includes("^"))).map((el) => ({ el, a: a[el], b: b[el] ?? 0 }));
  return { itens, certa: itens.every((x) => x.a === x.b), menor: coef.reduce(mdc, 0) === 1 };
}

const todas = new Set(equacoes.flatMap((g) => g.lista.map((e) => e.id)));
export const feitasValidas = (l) => (Array.isArray(l) ? [...new Set(l.filter((x) => todas.has(x)))] : []);
