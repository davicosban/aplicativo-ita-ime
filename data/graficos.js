// Funções da página de gráficos: cada uma tem os coeficientes que a pessoa mexe, a conta, a lei escrita e o que ler na curva.
const faixa = (de, ate, passo = 1) => Array.from({ length: Math.round((ate - de) / passo) + 1 }, (_, i) => de + i * passo);
// o controle vai do menor ao maior valor da lista; a lista é de onde o jogo sorteia
export const reguaDoCoef = (fn, k) => {
  const l = fn.coef[k];
  return { de: l[0], ate: l.at(-1), ima: l.includes(0.5) || l.includes(1.5) ? 0.5 : 1, fora: l[0] < 0 && !l.includes(0) ? 0 : undefined, ...fn.regua?.[k] };
};
const semZero = (l) => l.filter((x) => x !== 0);

// duas casas; o que é pequeno demais para elas aparece com dois algarismos, para não virar zero
export const numero = (x) => { const m = Math.abs(x), r = m < 0.005 && m > 1e-6 ? Number(x.toPrecision(2)) : Math.round(x * 100) / 100; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
const exato = (x) => Math.abs(Number(numero(x).replace("−", "-").replace(",", ".")) - x) < 1e-9;
const cerca = (x) => (exato(x) ? "" : "≈ ") + numero(x);
// "= 2,5" quando o número está inteiro ali; "≈ 14,14" quando foi arredondado
export const igual = (x) => `${exato(x) ? "=" : "≈"} ${numero(x)}`;
// sobra da conta em ponto flutuante não conta como diferente de zero
const limpo = (x) => (Math.abs(x) < 1e-9 ? 0 : x);
const delta = ({ a, b, c }) => limpo(b * b - 4 * a * c);
const ponto = (x, y) => `(${numero(x)}; ${numero(y)})`;
// [[2, "x^{2}"], [-1, "x"], [3, ""]] vira 2x² − x + 3
const soma = (termos) => {
  const t = termos.filter(([c]) => c !== 0).map(([c, x], i) => {
    const m = Math.abs(c) === 1 && x ? x : `${numero(Math.abs(c))}${x}`;
    return i ? ` ${c < 0 ? "−" : "+"} ${m}` : `${c < 0 ? "−" : ""}${m}`;
  });
  return t.join("") || "0";
};
const desvio = (h) => (h === 0 ? "x" : `x ${h > 0 ? "−" : "+"} ${numero(Math.abs(h))}`);
const zeros = (v) => (v.length ? v.map(cerca).join(" e ") : "nenhum");
const emPi = (p) => ({ 0.5: "π/2", 1: "π", 2: "2π", 4: "4π" }[p] ?? (Math.abs(p - 2 / 3) < 1e-9 ? "2π/3" : `${numero(p)}π`));

export const funcoes = [
  { id: "afim", nome: "1º grau", geral: "ax + b",
    coef: { a: faixa(-4, 4, 0.5), b: faixa(-6, 6) }, inicio: { a: 1, b: 2 },
    f: (x, { a, b }) => a * x + b,
    lei: ({ a, b }) => soma([[a, "x"], [b, ""]]),
    ler: ({ a, b }) => [
      ["Inclinação", a > 0 ? "a > 0: sobe" : a < 0 ? "a < 0: desce" : "a = 0: reta deitada"],
      ["Corta o eixo y em", numero(b)],
      ["Zero: −b ÷ a", a ? cerca(-b / a) : b ? "não tem" : "todo x"],
    ],
    marcas: ({ a, b }) => [[0, b], ...(a && b ? [[-b / a, 0]] : [])] },
  { id: "quadratica", nome: "2º grau", geral: "ax^{2} + bx + c",
    coef: { a: semZero(faixa(-3, 3, 0.5)), b: faixa(-6, 6), c: faixa(-6, 6) }, inicio: { a: 1, b: -2, c: -3 },
    f: (x, { a, b, c }) => a * x * x + b * x + c,
    lei: ({ a, b, c }) => soma([[a, "x^{2}"], [b, "x"], [c, ""]]),
    ler: ({ a, b, c }) => {
      const d = delta({ a, b, c }), r = d < 0 ? [] : d === 0 ? [-b / (2 * a)] : [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort((x, y) => x - y);
      return [
        ["Concavidade", a > 0 ? "a > 0: para cima" : "a < 0: para baixo"],
        ["Δ = b^{2} − 4ac", `${cerca(d)}, ${d > 0 ? "duas raízes" : d === 0 ? "uma raiz dupla" : "nenhuma raiz real"}`],
        ["Raízes", zeros(r)],
        ["Vértice (−b ÷ 2a; −Δ ÷ 4a)", ponto(-b / (2 * a), -d / (4 * a))],
        ["Corta o eixo y em", numero(c)],
      ];
    },
    marcas: ({ a, b, c }) => {
      const d = delta({ a, b, c });
      return [[-b / (2 * a), -d / (4 * a)], [0, c], ...(d > 0 ? [-1, 1].map((s) => [(-b + s * Math.sqrt(d)) / (2 * a), 0]) : [])];
    } },
  { id: "modular", nome: "Modular", geral: "a|x − h| + k",
    coef: { a: semZero(faixa(-3, 3, 0.5)), h: faixa(-5, 5), k: faixa(-5, 5) }, inicio: { a: 1, h: 0, k: -2 },
    f: (x, { a, h, k }) => a * Math.abs(x - h) + k,
    lei: ({ a, h, k }) => soma([[a, `|${desvio(h)}|`], [k, ""]]),
    ler: ({ a, h, k }) => [
      ["Bico em (h; k)", ponto(h, k)],
      ["Abertura", a > 0 ? "a > 0: para cima" : "a < 0: para baixo"],
      ["Imagem", `y ${a > 0 ? "≥" : "≤"} ${numero(k)}`],
      ["Zeros", zeros(-k / a < 0 ? [] : k === 0 ? [h] : [h + k / a, h - k / a].sort((x, y) => x - y))],
    ],
    marcas: ({ a, h, k }) => [[h, k], ...(-k / a > 0 ? [[h + k / a, 0], [h - k / a, 0]] : [])] },
  { id: "exponencial", nome: "Exponencial", geral: "a^{x} + k",
    regua: { a: { log: true, ima: 0.25, fora: 1 } },
    coef: { a: [0.25, 0.5, 0.75, 1.5, 2, 3, 4], k: faixa(-5, 5) }, inicio: { a: 2, k: 0 },
    f: (x, { a, k }) => a ** x + k,
    lei: ({ a, k }) => `${numero(a)}^{x}${k ? ` ${k < 0 ? "−" : "+"} ${numero(Math.abs(k))}` : ""}`,
    ler: ({ a, k }) => [
      ["Comportamento", a > 1 ? "a > 1: crescente" : "0 < a < 1: decrescente"],
      ["Assíntota", `y = ${numero(k)}`],
      ["Imagem", `y > ${numero(k)}`],
      ["Corta o eixo y em 1 + k", numero(1 + k)],
      ["Zero", k < 0 ? cerca(Math.log(-k) / Math.log(a)) : "não tem"],
    ],
    marcas: ({ k }) => [[0, 1 + k]], assintota: ({ k }) => ({ y: k }) },
  { id: "logaritmica", nome: "Logarítmica", geral: "log_{a} (x − h)",
    regua: { a: { log: true, ima: 0.25, fora: 1 } },
    coef: { a: [0.25, 0.5, 2, 3, 4, 10], h: faixa(-5, 5) }, inicio: { a: 2, h: 0 },
    f: (x, { a, h }) => (x > h ? Math.log(x - h) / Math.log(a) : NaN),
    lei: ({ a, h }) => `log_{${numero(a)}} ${h ? `(${desvio(h)})` : "x"}`,
    ler: ({ a, h }) => [
      ["Comportamento", a > 1 ? "a > 1: crescente" : "0 < a < 1: decrescente"],
      ["Domínio", `x > ${numero(h)}`],
      ["Assíntota", `x = ${numero(h)}`],
      ["Zero: h + 1", numero(h + 1)],
    ],
    marcas: ({ h }) => [[h + 1, 0]], assintota: ({ h }) => ({ x: h }) },
  { id: "seno", nome: "Seno", geral: "a sen(bx) + d",
    coef: { a: semZero(faixa(-3, 3, 0.5)), b: [0.5, 1, 2, 3, 4], d: faixa(-3, 3) }, inicio: { a: 2, b: 1, d: 0 },
    f: (x, { a, b, d }) => a * Math.sin(b * x) + d,
    lei: ({ a, b, d }) => soma([[a, ` sen ${b === 1 ? "x" : `(${numero(b)}x)`}`], [d, ""]]).replace(/^(−?) /, "$1"),
    ler: ({ a, b, d }) => [
      ["Amplitude |a|", numero(Math.abs(a))],
      ["Período 2π ÷ b", `${emPi(2 / b)} ≈ ${numero((2 * Math.PI) / b)}`],
      ["Imagem", `de ${numero(d - Math.abs(a))} a ${numero(d + Math.abs(a))}`],
      ["Oscila em torno de", `y = ${numero(d)}`],
    ],
    marcas: ({ a, b, d }) => [[Math.PI / (2 * b), a + d], [(3 * Math.PI) / (2 * b), d - a]] },
];

export const janela = 7; // o quadro mostra de −7 a 7 nos dois eixos

// caminho da curva em unidades do gráfico; interrompe onde a função não existe ou foge muito do quadro
export function curva(fn, c) {
  let d = "", solta = true;
  for (let i = 0; i <= 560; i++) {
    const x = -janela + (i * 2 * janela) / 560, y = fn.f(x, c);
    if (!Number.isFinite(y) || Math.abs(y) > 60) { solta = true; continue; }
    d += `${solta ? "M" : "L"}${(x * 40).toFixed(1)},${(-y * 40).toFixed(1)}`;
    solta = false;
  }
  return d;
}

const iguais = (a, b) => Object.keys(a).every((k) => a[k] === b[k]);
// no jogo vale chegar a 1% da régua: a essa distância as duas curvas já se cobrem
export const achou = (fn, a, b) => Object.keys(a).every((k) => {
  const { de, ate, log } = reguaDoCoef(fn, k), ir = log ? Math.log : (v) => v;
  return Math.abs(ir(a[k]) - ir(b[k])) <= 0.01 * (ir(ate) - ir(de));
});

// função sorteada para o jogo: diferente da inicial e com boa parte da curva à vista
export function sortear(fn, sorte = Math.random) {
  for (;;) {
    const c = Object.fromEntries(Object.entries(fn.coef).map(([k, l]) => [k, l[Math.floor(sorte() * l.length)]]));
    const vista = Array.from({ length: 57 }, (_, i) => fn.f(-janela + i / 4, c)).filter((y) => Math.abs(y) < janela);
    if (!iguais(c, fn.inicio) && vista.length >= 14 && fn.marcas(c).some(([x, y]) => Math.abs(x) < 6 && Math.abs(y) < 6) && (c.a !== 0)) return c;
  }
}
