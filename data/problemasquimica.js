// Cálculos curtos de Química, com números sorteados. Mesmo formato de problemas.js. Massas atômicas arredondadas, dadas no enunciado.
import { fr, inteiro, um } from "./contas";
import { de, q, v } from "./problemas";

const molar = [["H_{2}O", 18, "2 · 1 + 16"], ["CO_{2}", 44, "12 + 2 · 16"], ["NaOH", 40, "23 + 16 + 1"], ["CaCO_{3}", 100, "40 + 12 + 3 · 16"], ["H_{2}SO_{4}", 98, "2 · 1 + 32 + 4 · 16"], ["C_{6}H_{12}O_{6}", 180, "6 · 12 + 12 · 1 + 6 · 16"], ["NH_{3}", 17, "14 + 3 · 1"], ["CH_{4}", 16, "12 + 4 · 1"], ["Fe_{2}O_{3}", 160, "2 · 56 + 3 · 16"], ["HNO_{3}", 63, "1 + 14 + 3 · 16"], ["Ca(OH)_{2}", 74, "40 + 2 · 16 + 2 · 1"], ["C_{2}H_{6}O", 46, "2 · 12 + 6 · 1 + 16"], ["SO_{2}", 64, "32 + 2 · 16"], ["MgO", 40, "24 + 16"], ["KOH", 56, "39 + 16 + 1"]];
const massas = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, K: 39, Ca: 40, Fe: 56 };
const massasDe = (f) => [...new Set(f.match(/[A-Z][a-z]?/g))].map((e) => `${e} = ${massas[e]}`).join(", ").replace(/, (?=[^,]*$)/, " e ");

export const areasQuimica = [
  { id: "mol", nome: "Mol e massa molar", gera: de([
    (s) => { const [f, M, como] = um(molar, s); return q(`Qual é a massa molar de ${f}? Use ${massasDe(f)}.`, fr(M), "g/mol", `M = soma das massas dos átomos = ${como}`); },
    (s) => { const [f, M] = um(molar, s), n = um([0.5, 2, 3, 4, 5, 0.1, 0.2, 1.5], s); return q(`Quantos gramas há em ${v(n)} mol de ${f}? A massa molar é ${M} g/mol.`, fr(Math.round(n * M * 10), 10), "g", `m = n · M = ${v(n)} · ${M}`); },
    (s) => { const [f, M] = um(molar, s), n = um([0.5, 2, 3, 0.25, 5, 10], s), m = n * M; return q(`Quantos mols há em ${v(m)} g de ${f}? A massa molar é ${M} g/mol.`, fr(n * 100, 100), "mol", `n = m ÷ M = ${v(m)} ÷ ${M}`); },
    (s) => { const n = inteiro(1, 10, s) / 2; return q(`Que volume ${v(n)} mol de gás ocupa nas CNTP? O volume molar é 22,4 L/mol.`, fr(Math.round(n * 224), 10), "L", `V = n · 22,4 = ${v(n)} · 22,4`); },
    (s) => { const n = um([0.5, 2, 3, 4, 1.5, 5], s); return q(`Quantos mols são ${v(n * 6)} · 10^{23} moléculas? Use a constante de Avogadro 6 · 10^{23} por mol.`, fr(n * 10, 10), "mol", `n = N ÷ N_{A}, e o 10^{23} se cancela; n = ${v(n * 6)} ÷ 6`); },
  ]) },
  { id: "estequiometria", nome: "Estequiometria", gera: de([
    (s) => { const n = inteiro(1, 12, s) * 2; return q(`2 H_{2} + O_{2} → 2 H_{2}O. Quantos mols de O_{2} reagem com ${n} mol de H_{2}?`, fr(n, 2), "mol", `n(O_{2}) = n(H_{2}) ÷ 2 = ${n} ÷ 2`); },
    (s) => { const n = inteiro(1, 10, s) * 3; return q(`N_{2} + 3 H_{2} → 2 NH_{3}. Quantos mols de NH_{3} se formam com ${n} mol de H_{2} e N_{2} de sobra?`, fr((2 * n) / 3), "mol", `n(NH_{3}) = 2 · n(H_{2}) ÷ 3 = 2 · ${n} ÷ 3`); },
    (s) => { const n = inteiro(1, 12, s); return q(`CaCO_{3} → CaO + CO_{2}. Quantos gramas de CO_{2} saem de ${n * 100} g de CaCO_{3}? Massas molares: 100 e 44 g/mol.`, fr(44 * n), "g", `n = m ÷ M = ${n * 100} ÷ 100 = ${n} mol; m = n · M = ${n} · 44`); },
    (s) => { const n = inteiro(1, 8, s); return q(`CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O. Quantos gramas de água se formam ao queimar ${16 * n} g de CH_{4}? Massas molares: CH_{4} 16 e H_{2}O 18 g/mol.`, fr(36 * n), "g", `n(CH_{4}) = m ÷ M = ${16 * n} ÷ 16 = ${n} mol; m(H_{2}O) = 2 · n · M = 2 · ${n} · 18`); },
    (s) => { const t = inteiro(4, 20, s) * 10, r = um([50, 60, 70, 75, 80, 90], s); return q(`Uma reação deveria formar ${t} g de produto, mas o rendimento foi de ${r}%. Quantos gramas se formaram?`, fr(t * r, 100), "g", `m = m_{teórica} · rendimento ÷ 100 = ${t} · ${r} ÷ 100`); },
    (s) => { const a = inteiro(2, 9, s), b = inteiro(1, 9, s); return q(`H_{2} + Cl_{2} → 2 HCl. Misturam-se ${a} mol de H_{2} e ${b} mol de Cl_{2}. Quantos mols de HCl se formam?`, fr(2 * Math.min(a, b)), "mol", `reagem ${Math.min(a, b)} mol de cada um${a === b ? "" : ` e sobra ${a > b ? "H_{2}" : "Cl_{2}"}`}; n(HCl) = 2 · n = 2 · ${Math.min(a, b)}`); },
  ]) },
  { id: "solucoes", nome: "Soluções", gera: de([
    (s) => { const n = inteiro(1, 12, s), V = um([2, 4, 5, 10], s); return q(`Qual é a concentração, em mol/L, de ${n} mol de soluto em ${V} L de solução?`, fr(n, V), "mol/L", `C = n ÷ V = ${n} ÷ ${V}`); },
    (s) => { const m = inteiro(2, 30, s) * 10, V = um([200, 250, 500, 400], s); return q(`Dissolvem-se ${m} g de sal até completar ${V} mL de solução. Qual é a concentração?`, fr(m * 1000, V), "g/L", `${V} mL = ${v(V / 1000)} L; C = m ÷ V = ${m} ÷ ${v(V / 1000)}`); },
    (s) => { const V1 = inteiro(1, 10, s) * 20, k = um([2, 4, 5, 10], s), C1 = inteiro(1, 6, s); return q(`${V1} mL de solução ${C1} mol/L são diluídos até ${V1 * k} mL. Qual é a nova concentração?`, fr(C1, k), "mol/L", `C_{1} · V_{1} = C_{2} · V_{2}; C_{2} = C_{1} · V_{1} ÷ V_{2} = ${C1} · ${V1} ÷ ${V1 * k}`); },
    (s) => { const a = inteiro(1, 5, s), Va = inteiro(1, 10, s) * 10, b = um([1, 2, 4, 5], s); return q(`Quantos mL de NaOH ${v(b / 10)} mol/L neutralizam ${Va} mL de HCl ${v(a / 10)} mol/L?`, fr(a * Va, b), "mL", `C_{a} · V_{a} = C_{b} · V_{b}; V_{b} = C_{a} · V_{a} ÷ C_{b} = ${v(a / 10)} · ${Va} ÷ ${v(b / 10)}`); },
    (s) => { const m = inteiro(1, 9, s) * 5, t = um([200, 250, 500, 1000], s); return q(`Uma solução de ${t} g tem ${m} g de sal. Qual é a porcentagem em massa de sal?`, fr(m * 100, t), "%", `% = 100 · m_{soluto} ÷ m_{solução} = 100 · ${m} ÷ ${t}`); },
  ]) },
  { id: "ph", nome: "pH", gera: de([
    (s) => { const n = inteiro(1, 13, s); return q(`A concentração de H^{+} é 10^{−${n}} mol/L. Qual é o pH?`, fr(n), "", `pH = −log [H^{+}] = ${n}`); },
    (s) => { const n = inteiro(1, 13, s); return q(`Uma solução a 25 °C tem pOH ${n}. Qual é o pH?`, fr(14 - n), "", `pH + pOH = 14; pH = 14 − pOH = 14 − ${n}`); },
    (s) => { const n = inteiro(1, 6, s); return q(`A concentração de OH^{−} é 10^{−${n}} mol/L, a 25 °C. Qual é o pH?`, fr(14 - n), "", `pOH = ${n}; pH = 14 − pOH = 14 − ${n}`); },
    (s) => { const n = inteiro(1, 4, s), k = inteiro(1, 5 - n, s); return q(`Uma solução de HCl tem pH ${n} e é diluída com água até o volume ficar ${10 ** k} vezes maior. Qual é o novo pH?`, fr(n + k), "", `[H^{+}] cai 10^{${k}} vezes, então o pH sobe ${k}; pH = ${n} + ${k}`); },
  ]) },
  { id: "termo", nome: "Termoquímica e gases", gera: de([
    (s) => { const p = inteiro(-9, -1, s) * 50, r = inteiro(-6, 6, s) * 25 || 25; return q(`Os produtos somam entalpia ${v(p).replace("-", "−")} kJ e os reagentes, ${v(r).replace("-", "−")} kJ. Qual é a variação de entalpia?`, fr(p - r), "kJ", `ΔH = H_{produtos} − H_{reagentes} = ${v(p).replace("-", "−")} − ${r < 0 ? `(−${-r})` : r}`); },
    (s) => { const Q = um([890, 286, 394, 1300], s), n = um([2, 3, 4, 0.5, 10], s); return q(`A queima de 1 mol de um combustível libera ${Q} kJ. Quantos quilojoules liberam ${v(n)} mol?`, fr(Q * n), "kJ", `Q = n · calor por mol = ${v(n)} · ${Q}`); },
    (s) => { const n = inteiro(1, 6, s), T = um([300, 400, 500], s), V = um([2, 4, 5, 10], s); return q(`${n} mol de gás ideal ocupam ${V} L a ${T} K. Qual é a pressão? Use R = 0,08 atm · L/(mol · K).`, fr(n * 8 * T, 100 * V), "atm", `P · V = n · R · T; P = n · R · T ÷ V = ${n} · 0,08 · ${T} ÷ ${V}`); },
    (s) => { const t = inteiro(2, 9, s), k = inteiro(1, 5, s), m = 2 ** k * um([5, 10, 20], s); return q(`Um isótopo tem meia-vida de ${t} dias. Quantos gramas restam de ${m} g depois de ${t * k} dias?`, fr(m, 2 ** k), "g", `número de meias-vidas = ${t * k} ÷ ${t} = ${k}; m = m_{0} ÷ 2^{${k}} = ${m} ÷ ${2 ** k}`); },
    (s) => { const p = inteiro(1, 6, s), V = inteiro(2, 12, s), k = um([2, 3, 4], s); return q(`Um gás a ${p * k} atm ocupa ${V} L. À mesma temperatura, que volume ocupa a ${p} atm?`, fr(V * k), "L", `P_{1} · V_{1} = P_{2} · V_{2}; V_{2} = P_{1} · V_{1} ÷ P_{2} = ${p * k} · ${V} ÷ ${p}`); },
  ]) },
];
