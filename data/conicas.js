// Cônicas com centro (ou vértice) na origem. O quadro vai de −10 a 10; os pontos ficam até 9.
import { igual, numero } from "./graficos";

export { numero };
export const temConicas = (carta) => carta.id !== "enem"; // o Enem não cobra
export const limite = 10;
const ate = 9;
const raiz = Math.sqrt;
const d = ([x, y], [u, v]) => Math.hypot(x - u, y - v);
const sobre = (letra, q) => (q === 1 ? `${letra}²` : `${letra}² ÷ ${numero(q)}`);
// raiz exata sai com =; as outras, com ≈
const comRaiz = (nome, q) => `${nome} = √${numero(q)} ${igual(raiz(q))}`;
const passos = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

export const conicas = [
  { id: "elipse", nome: "Elipse", definicao: "A soma das distâncias aos dois focos não muda.",
    coefs: [["m", "Semieixo horizontal", 1, 9], ["n", "Semieixo vertical", 1, 9]], inicio: { m: 5, n: 3 },
    montar({ m, n }) {
      const deitada = m >= n, a = Math.max(m, n), b = Math.min(m, n), c = raiz(a * a - b * b), circulo = m === n;
      const focos = deitada ? [[-c, 0], [c, 0]] : [[0, -c], [0, c]];
      const em = (t) => [m * Math.cos(2 * Math.PI * t), n * Math.sin(2 * Math.PI * t)];
      return {
        lei: `${sobre("x", m * m)} + ${sobre("y", n * n)} = 1`, ramos: [passos(120, em)], focos: circulo ? [[0, 0]] : focos, retas: [], em,
        medir: (p) => (circulo ? [["Distância ao centro", `r = ${numero(m)}`]] : [["Soma das distâncias", `PF_{1} + PF_{2} ≈ ${numero(d(p, focos[0]))} + ${numero(d(p, focos[1]))}`, `PF_{1} + PF_{2} = 2a = ${numero(2 * a)}`]]),
        contas: circulo ? [["Caso especial", "Com semieixos iguais, os focos se juntam no centro: é uma circunferência, e e = 0"]] : [
          ["Eixo maior", `2a = ${numero(2 * a)}, ${deitada ? "na horizontal" : "na vertical"}`],
          ["Focos", `c² = a² − b² = ${numero(a * a)} − ${numero(b * b)} = ${numero(a * a - b * b)}`, comRaiz("c", a * a - b * b)],
          ["Excentricidade", `e = c ÷ a ${igual(c / a)}, menor que 1`]],
      };
    } },
  { id: "hiperbole", nome: "Hipérbole", definicao: "A diferença das distâncias aos dois focos não muda.",
    coefs: [["a", "Semieixo real", 1, 6], ["b", "Semieixo imaginário", 1, 6]], inicio: { a: 3, b: 4 },
    montar({ a, b }) {
      const c = raiz(a * a + b * b), focos = [[-c, 0], [c, 0]], x = (y) => a * raiz(1 + (y * y) / (b * b));
      const topo = (lim) => Math.min(lim, b * raiz((lim / a) ** 2 - 1));
      const em = (t) => { const y = (2 * t - 1) * topo(ate); return [x(y), y]; };
      const ramo = passos(80, (t) => { const y = (2 * t - 1) * topo(limite); return [x(y), y]; });
      return {
        lei: `${sobre("x", a * a)} − ${sobre("y", b * b)} = 1`, ramos: [ramo, ramo.map(([u, v]) => [-u, v])], focos, em,
        retas: [1, -1].map((s) => { const k = Math.min(limite, (limite * a) / b); return [[-k, (-s * k * b) / a], [k, (s * k * b) / a]]; }),
        medir: (p) => [["Diferença das distâncias", `PF_{1} − PF_{2} ≈ ${numero(d(p, focos[0]))} − ${numero(d(p, focos[1]))}`, `PF_{1} − PF_{2} = 2a = ${numero(2 * a)}`]],
        contas: [
          ["Focos", `c² = a² + b² = ${numero(a * a)} + ${numero(b * b)} = ${numero(a * a + b * b)}`, comRaiz("c", a * a + b * b)],
          ["Assíntotas", a === b ? "y = ± (b ÷ a) · x = ± x: hipérbole equilátera" : `y = ± (b ÷ a) · x = ± (${numero(b)} ÷ ${numero(a)}) · x`],
          ["Excentricidade", `e = c ÷ a ${igual(c / a)}, maior que 1`]],
      };
    } },
  { id: "parabola", nome: "Parábola", definicao: "A distância ao foco é igual à distância à reta diretriz.",
    coefs: [["p", "Parâmetro", 1, 8]], inicio: { p: 4 },
    montar({ p }) {
      const foco = [p / 2, 0], ponto = (lim) => (t) => { const y = (2 * t - 1) * Math.min(lim, raiz(2 * p * lim)); return [(y * y) / (2 * p), y]; };
      const em = ponto(ate);
      return {
        lei: `y² = ${numero(2 * p)}x`, ramos: [passos(80, ponto(limite))], focos: [foco], retas: [[[-p / 2, -limite], [-p / 2, limite]]], em, diretriz: -p / 2,
        medir: (q) => [["Distâncias iguais", `Até o foco ≈ ${numero(d(q, foco))}`, `Até a diretriz ≈ ${numero(q[0] + p / 2)}`]],
        contas: [
          ["Forma reduzida", `y² = 2p · x = 2 · ${numero(p)} · x = ${numero(2 * p)}x`],
          ["Foco e diretriz", `F = (p ÷ 2; 0) = (${numero(p / 2)}; 0)`, `Diretriz: x = −p ÷ 2 = −${numero(p / 2)}`],
          ["Excentricidade", "e = 1, em toda parábola"]],
      };
    } },
];
