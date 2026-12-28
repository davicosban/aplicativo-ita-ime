// Treino de contas sem calculadora. As perguntas são sorteadas na hora e a resposta sai do próprio cálculo.
// p: enunciado, com a/b para fração, ^{n} para expoente e _{n} para base; r: [numerador, denominador] ou, com opcoes, o texto certo.
const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a));
export const fr = (n, d = 1) => { const g = mdc(n, d) * Math.sign(d); return [n / g, d / g]; };
export const inteiro = (min, max, sorte) => min + Math.floor(sorte() * (max - min + 1));
export const um = (lista, sorte) => lista[Math.floor(sorte() * lista.length)];
const neg = (n) => String(n).replace("-", "−");

const primosEntre = (d, sorte) => { let n; do n = inteiro(1, d + 2, sorte); while (mdc(n, d) > 1); return n; };
const R = { 0: "0", 1: "1/2", 2: "√2/2", 3: "√3/2", 4: "1" }; // valores de seno de 0°, 30°, 45°, 60° e 90°
const T = { 0: "0", 1: "√3/3", 2: "1", 3: "√3" };
const menos = (v) => (v === "0" ? v : `−${v}`);

const senoDe = (g) => {
  const a = ((g % 360) + 360) % 360, ref = a % 180 > 90 ? 180 - (a % 180) : a % 180;
  const v = R[{ 0: 0, 30: 1, 45: 2, 60: 3, 90: 4 }[ref]];
  return a > 180 ? menos(v) : v;
};
const cossenoDe = (g) => senoDe(g + 90);
const tangenteDe = (g) => {
  const a = g % 180, ref = a > 90 ? 180 - a : a;
  const v = T[{ 0: 0, 30: 1, 45: 2, 60: 3 }[ref]];
  return a > 90 ? menos(v) : v;
};

export const assuntos = [
  { id: "tabuada", nome: "Multiplicação e divisão", gera: (s) => um([
    () => { const a = inteiro(12, 49, s), b = inteiro(6, 19, s); return { p: `${a} × ${b}`, r: fr(a * b) }; },
    () => { const a = inteiro(12, 49, s), b = inteiro(6, 19, s); return { p: `${a * b} ÷ ${b}`, r: fr(a) }; },
    () => { const a = inteiro(13, 48, s), b = um([5, 15, 25, 50, 99, 101], s); return { p: `${a} × ${b}`, r: fr(a * b) }; },
  ], s)() },
  { id: "quadrados", nome: "Quadrados, cubos e raízes", gera: (s) => um([
    () => { const a = inteiro(11, 35, s); return { p: `${a}^{2}`, r: fr(a * a) }; },
    () => { const a = inteiro(11, 35, s); return { p: `√${a * a}`, r: fr(a) }; },
    () => { const a = inteiro(3, 12, s); return { p: `${a}^{3}`, r: fr(a ** 3) }; },
    () => { const a = inteiro(3, 12, s); return { p: `∛${a ** 3}`, r: fr(a) }; },
    () => { const a = inteiro(21, 60, s), b = a - inteiro(1, 9, s); return { p: `${a}^{2} − ${b}^{2}`, r: fr(a * a - b * b) }; },
  ], s)() },
  { id: "fracoes", nome: "Frações", gera: (s) => {
    const b = inteiro(2, 12, s), d = inteiro(2, 12, s), a = primosEntre(b, s), c = primosEntre(d, s);
    return um([
      { p: `${a}/${b} + ${c}/${d}`, r: fr(a * d + c * b, b * d) },
      { p: `${a}/${b} − ${c}/${d}`, r: fr(a * d - c * b, b * d) },
      { p: `${a}/${b} × ${c}/${d}`, r: fr(a * c, b * d) },
      { p: `${a}/${b} ÷ ${c}/${d}`, r: fr(a * d, b * c) },
    ], s);
  } },
  { id: "porcentagem", nome: "Porcentagem", gera: (s) => {
    const p = inteiro(1, 19, s) * 5, base = inteiro(3, 40, s) * 20;
    return um([
      () => ({ p: `${p}% de ${base}`, r: fr(p * base, 100) }),
      () => ({ p: `${base} com aumento de ${p}%`, r: fr(base * (100 + p), 100) }),
      () => ({ p: `${base} com desconto de ${p}%`, r: fr(base * (100 - p), 100) }),
      () => { const q = um([10, 20, 25, 40, 50, 60, 75, 80], s); return { p: `${(q * base) / 100} é quantos % de ${base}?`, r: fr(q) }; },
    ], s)();
  } },
  { id: "potencias", nome: "Potências", gera: (s) => um([
    () => { const e = inteiro(5, 12, s); return { p: `2^{${e}}`, r: fr(2 ** e) }; },
    () => { const [a, max] = um([[2, 6], [3, 4], [5, 3], [10, 3]], s), e = inteiro(1, max, s); return { p: `${a}^{−${e}}`, r: fr(1, a ** e) }; },
    () => { const [a, max] = um([[2, 7], [3, 4], [5, 3]], s), e = inteiro(2, max, s); return { p: `(−${a})^{${e}}`, r: fr((-a) ** e) }; },
    () => { const [a, i] = um([[2, 2], [3, 2], [5, 2], [2, 3], [3, 3], [2, 4]], s), k = um([1, 2, 3].filter((x) => x % i), s); return { p: `${a ** i}^{${k}/${i}}`, r: fr(a ** k) }; },
    () => { const a = um([2, 3, 5], s), m = inteiro(4, 9, s), n = inteiro(3, 8, s), k = inteiro(0, 3, s); return { p: `(${a}^{${m}} · ${a}^{${n}}) ÷ ${a}^{${m + n - k}}`, r: fr(a ** k) }; },
  ], s)() },
  { id: "logaritmos", nome: "Logaritmos", gera: (s) => um([
    () => { const [a, max] = um([[2, 10], [3, 5], [5, 4], [10, 6], [7, 2]], s), e = inteiro(2, max, s); return { p: `log_{${a}} ${a ** e}`, r: fr(e) }; },
    () => { const [a, max] = um([[2, 6], [3, 4], [5, 3], [10, 3]], s), e = inteiro(1, max, s); return { p: `log_{${a}} (1/${a ** e})`, r: fr(-e) }; },
    () => { const [a, i, max] = um([[2, 2, 5], [2, 3, 5], [3, 2, 4], [5, 2, 3]], s); let e; do e = inteiro(1, max, s); while (e === i); return { p: `log_{${a ** i}} ${a ** e}`, r: fr(e, i) }; },
    () => { const [a, x, y, e] = um([[6, 4, 9, 2], [6, 12, 3, 2], [6, 8, 27, 3], [10, 4, 25, 2], [10, 5, 20, 2], [10, 8, 125, 3], [12, 9, 16, 2], [15, 9, 25, 2]], s); return { p: `log_{${a}} ${x} + log_{${a}} ${y}`, r: fr(e) }; },
  ], s)() },
  { id: "equacoes", nome: "Equações", gera: (s) => um([
    () => { const a = inteiro(2, 9, s), x = inteiro(-9, 12, s), b = inteiro(1, 20, s), soma = s() < 0.5; return { p: `${a}x ${soma ? "+" : "−"} ${b} = ${neg(a * x + (soma ? b : -b))}. Quanto vale x?`, r: fr(x) }; },
    () => {
      let p, q;
      do { p = inteiro(-9, 9, s); q = inteiro(-9, 9, s); } while (!p || !q || p === q || p + q === 0);
      const soma = p + q, prod = p * q, b = Math.abs(soma) === 1 ? "x" : `${Math.abs(soma)}x`, maior = s() < 0.5;
      return { p: `x^{2} ${soma > 0 ? "−" : "+"} ${b} ${prod > 0 ? "+" : "−"} ${Math.abs(prod)} = 0. Qual é a ${maior ? "maior" : "menor"} raiz?`, r: fr(maior ? Math.max(p, q) : Math.min(p, q)) };
    },
    () => { const x = inteiro(1, 9, s), y = inteiro(1, 9, s), a = inteiro(2, 4, s); return { p: `x + y = ${x + y} e ${a}x − y = ${neg(a * x - y)}. Quanto vale x?`, r: fr(x) }; },
  ], s)() },
  { id: "trigonometria", nome: "Seno, cosseno e tangente", gera: (s) => {
    const f = um(["sen", "cos", "tg"], s);
    const angulos = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330].filter((g) => f !== "tg" || g % 180 !== 90);
    const g = um(angulos, s), certa = { sen: senoDe, cos: cossenoDe, tg: tangenteDe }[f](g);
    const todas = f === "tg" ? ["−√3", "−1", "−√3/3", "0", "√3/3", "1", "√3"] : ["−1", "−√3/2", "−√2/2", "−1/2", "0", "1/2", "√2/2", "√3/2", "1"];
    return { p: `${f} ${g}°`, r: certa, opcoes: todas };
  } },
];

export const quantas = 10;
// marcas dos dois treinos: as dos problemas levam a inicial da matéria: f-, m-, q-, b-, p-, i-, h-, g-
const existe = (id) => /^([fmqbpihg]-)?[a-z]{1,20}$/.test(id) && (id[1] === "-" || id === "tudo" || assuntos.some((a) => a.id === id));

// dez perguntas diferentes de uma lista de assuntos; em "tudo", eles se revezam
export function rodada(id, todos = assuntos, sorte = Math.random) {
  const lista = [], usados = new Set();
  const fila = id === "tudo" ? todos.map((a) => [sorte(), a]).sort((x, y) => x[0] - y[0]).map(([, a]) => a) : [todos.find((a) => a.id === id)];
  while (lista.length < quantas) {
    const q = fila[lista.length % fila.length].gera(sorte);
    if (usados.has(q.p)) continue;
    usados.add(q.p);
    lista.push(q);
  }
  return lista;
}

export const escrever = (r) => (Array.isArray(r) ? neg(r[0]) + (r[1] > 1 ? `/${r[1]}` : "") : r);

// "−3/4", "0,75" e "12" viram número; o que não é número vira null
// resposta de uma pergunta: com unidade ou marcada como decimal, em decimal quando a conta fecha (12,8 kcal); sem unidade, em fração (3/10)
export const resposta = (q) => {
  const n = q.u || q.decimal ? q.r[0] / q.r[1] : NaN;
  return Math.abs(n * 1000 - Math.round(n * 1000)) < 1e-9 ? neg(n).replace(".", ",") : escrever(q.r);
};

export function lerResposta(texto) {
  const t = texto.trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/%$/, "");
  const f = t.match(/^(-?\d{1,9})\/(-?\d{1,9})$/);
  if (f) return Number(f[2]) ? Number(f[1]) / Number(f[2]) : null;
  return /^[+-]?\d{1,9}([.,]\d{1,9})?$/.test(t) ? Number(t.replace(",", ".")) : null;
}
export const acertou = (q, texto) => {
  if (q.opcoes) return texto === q.r;
  const n = lerResposta(texto);
  return n !== null && Math.abs(n - q.r[0] / q.r[1]) < 1e-9;
};

// melhor marca de cada assunto: mais acertos e, no empate, menos tempo
const marcaValida = (m) => !!m && typeof m === "object" && Number.isInteger(m.acertos) && m.acertos >= 0 && m.acertos <= quantas && Number.isInteger(m.tempo) && m.tempo > 0 && m.tempo < 1e5;
export const melhor = (a, b) => (!a ? b : !b ? a : b.acertos > a.acertos || (b.acertos === a.acertos && b.tempo < a.tempo) ? b : a);
export const contasValidas = (o) => Object.fromEntries(Object.entries(o && typeof o === "object" && !Array.isArray(o) ? o : {}).filter(([id, m]) => existe(id) && marcaValida(m)).map(([id, m]) => [id, { acertos: m.acertos, tempo: m.tempo }]));
export const juntarContas = (a, b) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((id) => [id, melhor(a[id], b[id])]));
