// Lê o que a pessoa escreve ("x^2 − 2x", "y = sen 2x", "x² + y² = 9") e calcula o desenho. Leitor próprio, sem eval.
export class Erro extends Error {}

const sec = (x) => 1 / Math.cos(x), LIMITE = 160;
const fns = {
  sen: Math.sin, cos: Math.cos, tg: Math.tan, sec, cossec: (x) => 1 / Math.sin(x), cotg: (x) => Math.cos(x) / Math.sin(x),
  arcsen: Math.asin, arccos: Math.acos, arctg: Math.atan, senh: Math.sinh, cosh: Math.cosh, tgh: Math.tanh,
  ln: (x) => (x > 0 ? Math.log(x) : NaN), log: (x) => (x > 0 ? Math.log10(x) : NaN), exp: Math.exp, raiz: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
  piso: Math.floor, teto: Math.ceil, sinal: Math.sign, max: Math.max, min: Math.min,
};
const apelidos = { sin: "sen", tan: "tg", cot: "cotg", csc: "cossec", cosec: "cossec", cossec: "cossec", arcsin: "arcsen", asin: "arcsen", asen: "arcsen", acos: "arccos", arctan: "arctg", atan: "arctg", atg: "arctg", sinh: "senh", tanh: "tgh", sqrt: "raiz", floor: "piso", ceil: "teto", sgn: "sinal", mod: "abs", "√": "raiz", "∛": "cbrt" };
const nomes = [...Object.keys(fns), ...Object.keys(apelidos), "pi"].sort((a, b) => b.length - a.length);
const sobrescrito = "⁰¹²³⁴⁵⁶⁷⁸⁹";

function fichas(texto) {
  const s = texto.toLowerCase().replace(/[−–—]/g, "-").replace(/[·×∙]/g, "*").replace(/÷/g, "/").replace(/\*\*/g, "^").replace(/π/g, "pi").replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/[’′]/g, "'").replace(/[[]/g, "(").replace(/\]/g, ")");
  const l = [];
  for (let i = 0; i < s.length;) {
    const r = s.slice(i), c = s[i];
    let m;
    if (/\s/.test(c)) i++;
    else if ((m = r.match(/^(\d+([.,]\d+)?|[.,]\d+)/))) { l.push({ t: "n", v: Number(m[0].replace(",", ".")) }); i += m[0].length; }
    else if (sobrescrito.includes(c)) { let v = ""; while (i < s.length && sobrescrito.includes(s[i])) v += sobrescrito.indexOf(s[i++]); l.push({ t: "^" }, { t: "n", v: Number(v) }); }
    else if ((m = nomes.find((n) => r.startsWith(n)))) { l.push(m === "pi" ? { t: "n", v: Math.PI, pi: true } : { t: "f", v: apelidos[m] ?? m }); i += m.length; }
    else if (/[a-z]/.test(c)) { l.push(c === "e" ? { t: "n", v: Math.E } : { t: "v", v: c }); i++; }
    else if ((m = r.match(/^(<=|>=|[<>=+\-*/^(){}|;,_'!])/))) { l.push({ t: m[0] === "," ? ";" : m[0] }); i += m[0].length; }
    else throw new Erro(`Não conheço o símbolo “${texto[i] ?? c}”`);
  }
  return l;
}

const inteiro = (n) => (n.n !== undefined && Number.isInteger(n.n) ? n.n : n.op === "neg" && Number.isInteger(n.a.n) ? -n.a.n : null);

function ler(l) {
  let i = 0, barras = 0;
  const ve = (t) => l[i]?.t === t, pega = (t) => (ve(t) ? l[i++] : null);
  const fecha = (t, nome) => { if (!pega(t)) throw new Erro(`Falta fechar ${nome}`); };
  const soma = () => {
    let a = termo();
    for (;;) { if (pega("+")) a = { op: "+", a, b: termo() }; else if (pega("-")) a = { op: "-", a, b: termo() }; else return a; }
  };
  const comeca = () => { const t = l[i]?.t; return t === "n" || t === "v" || t === "f" || t === "(" || (t === "|" && !barras); };
  const termo = () => {
    let a = sinal();
    for (;;) { if (pega("*")) a = { op: "*", a, b: sinal() }; else if (pega("/")) a = { op: "/", a, b: sinal() }; else if (comeca()) a = { op: "*", a, b: potencia() }; else return a; }
  };
  const sinal = () => (pega("-") ? { op: "neg", a: sinal() } : pega("+") ? sinal() : potencia());
  const potencia = () => { const a = atomo(); return pega("^") ? { op: "^", a, b: sinal() } : a; };
  // sen 2x: sem parênteses, o argumento vai até o próximo sinal ou a próxima função
  const solto = () => {
    let a = ve("-") ? sinal() : potencia();
    while (comeca() && l[i].t !== "f") a = { op: "*", a, b: potencia() };
    return a;
  };
  const args = () => { const v = [soma()]; while (pega(";")) v.push(soma()); fecha(")", "o parêntese"); return v; };
  const atomo = () => {
    const f = l[i++];
    if (!f) throw new Erro("A conta está incompleta");
    if (f.t === "n") return { n: f.v };
    if (f.t === "(") { const a = soma(); fecha(")", "o parêntese"); return a; }
    if (f.t === "|") { const antes = barras; barras = 1; const a = soma(); barras = antes; fecha("|", "o módulo"); return { fn: "abs", args: [a] }; }
    if (f.t === "v") {
      if ("fgh".includes(f.v) && (ve("(") || ve("'"))) {
        let linhas = 0; while (pega("'")) linhas++;
        if (linhas > 2) throw new Erro("Só vou até a segunda derivada");
        if (!pega("(")) throw new Erro(`Escreva ${f.v}'(x), com parênteses`);
        const v = args(); if (v.length > 1) throw new Erro(`${f.v} recebe um valor só`);
        return { chama: f.v, linhas, args: v };
      }
      return { v: f.v };
    }
    if (f.t === "f") {
      let base, pot;
      if (f.v === "log" && (pega("_") || (ve("n") && l[i + 1]?.t === "("))) base = pega("{") ? (() => { const b = soma(); fecha("}", "a chave"); return b; })() : pega("(") ? (() => { const b = soma(); fecha(")", "o parêntese"); return b; })() : atomo();
      if (pega("^")) pot = sinal();
      let v = pega("(") ? args() : [solto()];
      if (f.v === "log" && v.length === 2) { base = v[0]; v = [v[1]]; }
      if (f.v !== "max" && f.v !== "min" && v.length > 1) throw new Erro(`Use só um valor em ${f.v}. Para decimal, escreva 2,5 sem espaço`);
      const a = base ? { op: "/", a: { fn: "ln", args: v }, b: { fn: "ln", args: [base] } } : { fn: f.v, args: v };
      return pot ? { op: "^", a, b: pot } : a;
    }
    if (f.t === "!") throw new Erro("Não faço fatorial");
    throw new Erro(f.t === ")" ? "Há um parêntese sobrando" : "A conta está incompleta");
  };
  const a = soma();
  if (i < l.length) throw new Erro(l[i].t === ")" ? "Há um parêntese sobrando" : "Não entendi o final da conta");
  return a;
}

const usa = (n, achou) => {
  if (n.v) achou.v.add(n.v);
  if (n.chama) achou.f.add(n.chama);
  for (const k of [n.a, n.b, ...(n.args ?? [])]) if (k) usa(k, achou);
  return achou;
};

// vira função (x, y, amb), com amb = { p: { a: 1 }, f: { f: (x) => … } }
function montar(n) {
  if (n.n !== undefined) return () => n.n;
  if (n.v === "x") return (x) => x;
  if (n.v === "y") return (x, y) => y;
  if (n.v) return (x, y, amb) => amb.p[n.v];
  if (n.chama) {
    const a = montar(n.args[0]), h = n.linhas === 1 ? 1e-5 : 1e-3;
    return (x, y, amb) => {
      const f = amb.f[n.chama], t = a(x, y, amb);
      return n.linhas === 0 ? f(t) : n.linhas === 1 ? (f(t + h) - f(t - h)) / (2 * h) : (f(t + h) - 2 * f(t) + f(t - h)) / (h * h);
    };
  }
  if (n.fn) { const f = fns[n.fn], a = n.args.map(montar); return a.length === 1 ? (x, y, amb) => f(a[0](x, y, amb)) : (x, y, amb) => f(...a.map((g) => g(x, y, amb))); }
  const a = montar(n.a);
  if (n.op === "neg") return (x, y, amb) => -a(x, y, amb);
  const b = montar(n.b);
  if (n.op === "^") {
    // expoente p/q com q ímpar existe também para base negativa: x^(1/3)
    const p = n.b.op === "/" ? inteiro(n.b.a) : null, q = n.b.op === "/" ? inteiro(n.b.b) : null;
    if (p !== null && q && q % 2) return (x, y, amb) => { const v = a(x, y, amb); return v < 0 ? (p % 2 ? -1 : 1) * (-v) ** (p / q) : v ** (p / q); };
    return (x, y, amb) => a(x, y, amb) ** b(x, y, amb);
  }
  return { "+": (x, y, m) => a(x, y, m) + b(x, y, m), "-": (x, y, m) => a(x, y, m) - b(x, y, m), "*": (x, y, m) => a(x, y, m) * b(x, y, m), "/": (x, y, m) => a(x, y, m) / b(x, y, m) }[n.op];
}

const comparar = { "<": (a, b) => a < b, ">": (a, b) => a > b, "<=": (a, b) => a <= b, ">=": (a, b) => a >= b, "=": (a, b) => Math.abs(a - b) < 1e-9 };
const partir = (l) => l.reduce((r, f) => { if (comparar[f.t]) r.push([f.t], []); else r.at(-1).push(f); return r; }, [[]]);

// Uma linha escrita vira { tipo, … }. Tipos: vazio, y (função de x), curva (equação em x e y), regiao, ponto, valor (a = 3).
export function interpretar(texto) {
  if (!texto.trim()) return { tipo: "vazio" };
  if (texto.length > LIMITE) throw new Erro("Ficou longo demais");
  const par = texto.trim().match(/^\(([^();,]+)[;,]([^();,]+)\)$/) ?? texto.trim().match(/^\(([^();]+);([^();]+)\)$/);
  if (par) { const [a, b] = [ler(fichas(par[1])), ler(fichas(par[2]))], u = usa(b, usa(a, { v: new Set(), f: new Set() })); if (u.v.has("x") || u.v.has("y")) throw new Erro("No ponto, use só números"); return { tipo: "ponto", a: montar(a), b: montar(b), usa: u }; }
  let l = fichas(texto);
  const u = { v: new Set(), f: new Set() }, no = (p) => { if (!p.length) throw new Erro("A conta está incompleta"); const n = ler(p); usa(n, u); return n; };
  let onde = null;
  const ch = l.findIndex((f, i) => f.t === "{" && l[i - 1]?.t !== "_");
  if (ch >= 0) {
    if (l.at(-1).t !== "}") throw new Erro("Falta fechar a chave");
    const p = partir(l.slice(ch + 1, -1)); l = l.slice(0, ch);
    if (p.length < 3) throw new Erro("Na chave, escreva uma condição, como {x > 0}");
    const v = p.filter((_, i) => i % 2 === 0).map((x) => montar(no(x))), ops = p.filter((_, i) => i % 2).map(([o]) => comparar[o]);
    onde = (x, y, amb) => ops.every((o, i) => o(v[i](x, y, amb), v[i + 1](x, y, amb)));
  }
  const p = partir(l);
  if (p.length > 3) throw new Erro("Use um sinal de comparação só. Para um intervalo, escreva {0 < x < 3} no fim");
  const [e, op, d] = p, so = (q, v) => q.length === 1 && q[0].t === "v" && q[0].v === v;
  const def = op?.[0] === "=" && e.length === 4 && e[0].t === "v" && e[1].t === "(" && so([e[2]], "x") && e[3].t === ")" ? e[0].v : null;
  if (def && !"fgh".includes(def)) throw new Erro("Dê à função o nome f, g ou h");
  const deX = (q) => { const n = no(q); if (u.v.has("y")) throw new Erro("Para usar y, escreva uma equação, como x² + y² = 9"); return n; };
  if (!op || def) return { tipo: "y", f: montar(deX(op ? d : e)), nome: def, onde, usa: u };
  if (op[0] === "=" && e.length === 1 && e[0].t === "v" && !"xy".includes(e[0].v)) {
    const n = no(d);
    if (u.v.size || u.f.size) throw new Erro(`Dê um número para ${e[0].v}`);
    return { tipo: "valor", letra: e[0].v, valor: montar(n)(0, 0), usa: u };
  }
  const outro = so(e, "y") ? d : so(d, "y") ? e : null;
  if (outro && op[0] === "=") { const n = no(outro); if (!u.v.has("y")) return { tipo: "y", f: montar(n), nome: null, onde, usa: u }; u.v.clear(); u.f.clear(); }
  const a = montar(no(e)), b = montar(no(d));
  if (!u.v.has("x") && !u.v.has("y")) throw new Erro("Falta x ou y");
  return { tipo: op[0] === "=" ? "curva" : "regiao", F: (x, y, m) => a(x, y, m) - b(x, y, m), op: op[0], onde, usa: u };
}

// Todas as linhas juntas: quem define f, g e h, e quais letras viram controle
export function interpretarTudo(textos) {
  const linhas = textos.map((t) => { try { return interpretar(t); } catch (e) { if (e instanceof Erro) return { tipo: "erro", erro: e.message }; throw e; } });
  const dona = {}, fixos = {};
  linhas.forEach((l, i) => {
    if (l.nome) { if (l.nome in dona) linhas[i] = { tipo: "erro", erro: `${l.nome}(x) já está em outra linha` }; else dona[l.nome] = i; }
    if (l.tipo === "valor") { if (l.letra in fixos) linhas[i] = { tipo: "erro", erro: `${l.letra} já está em outra linha` }; else fixos[l.letra] = l.valor; }
  });
  const problema = (i, pilha = []) => {
    for (const f of linhas[i].usa?.f ?? []) {
      if (!(f in dona)) return `Defina ${f}(x) em outra linha`;
      if (linhas[dona[f]].tipo === "erro") return `Há um erro em ${f}(x)`;
      if (dona[f] === i || pilha.includes(dona[f])) return "Uma função não pode depender dela mesma";
      const p = problema(dona[f], [...pilha, i]); if (p) return p;
    }
    return null;
  };
  const erros = linhas.map((_, i) => problema(i));
  const boas = linhas.map((l, i) => (erros[i] ? { tipo: "erro", erro: erros[i] } : l));
  const letras = [...new Set(boas.flatMap((l) => [...(l.usa?.v ?? [])]))].filter((v) => v !== "x" && v !== "y" && !(v in fixos)).sort();
  return { linhas: boas, letras, fixos };
}
// junta os valores das letras e as funções f, g e h; cada linha ganha a conta pronta em calc
export function ligar({ linhas, fixos }, valores) {
  const amb = { p: { ...valores, ...fixos }, f: {} };
  const prontas = linhas.map((l) => {
    if (l.tipo === "y") { const calc = (x) => (l.onde && !l.onde(x, 0, amb) ? NaN : l.f(x, 0, amb)); if (l.nome) amb.f[l.nome] = calc; return { ...l, calc }; }
    if (l.tipo === "curva" || l.tipo === "regiao") return { ...l, calc: (x, y) => l.F(x, y, amb), dentro: (x, y) => !l.onde || l.onde(x, y, amb) };
    if (l.tipo === "ponto") return { ...l, ponto: [l.a(0, 0, amb), l.b(0, 0, amb)] };
    return l;
  });
  return prontas;
}

// ——— desenho. vista: { cx, cy, s }, com s = unidades do quadro (de −500 a 500) por unidade do gráfico ———
export const M = 500;
export const paraX = (v, x) => (x - v.cx) * v.s, paraY = (v, y) => -(y - v.cy) * v.s;
const f1 = (n) => n.toFixed(1);

export function caminho(f, v, passos = 500) {
  const x0 = v.cx - M / v.s, dx = (2 * M) / v.s / passos, Y = (y) => paraY(v, y), fora = (p) => (p > M + 40 ? 1 : p < -M - 40 ? -1 : 0), prende = (p) => Math.max(-3 * M, Math.min(3 * M, p));
  let d = "", pena = false;
  const anda = (x, p) => { d += `${pena ? "L" : "M"}${f1(paraX(v, x))},${f1(prende(p))}`; pena = true; };
  const trecho = (xa, pa, xb, pb, n) => {
    const a = Number.isFinite(pa), b = Number.isFinite(pb);
    if (!a && !b) { pena = false; return; }
    if (n > 0 && (a !== b || (Math.abs(pb - pa) > 6 && !(fora(pa) && fora(pa) === fora(pb))))) { const m = (xa + xb) / 2, pm = Y(f(m)); trecho(xa, pa, m, pm, n - 1); trecho(m, pm, xb, pb, n - 1); return; }
    if (a !== b) { if (a) { anda(xa, pa); pena = false; } else { pena = false; anda(xb, pb); } return; }
    if (fora(pa) && fora(pb)) { pena = false; return; }
    if (Math.abs(pb - pa) > 6.01) { if (pena) anda(xa, pa); pena = false; return; } // salto: assíntota ou degrau
    if (!pena) anda(xa, pa);
    anda(xb, pb);
  };
  let xa = x0, pa = Y(f(xa));
  for (let i = 1; i <= passos; i++) { const xb = x0 + i * dx, pb = Y(f(xb)); trecho(xa, pa, xb, pb, 11); xa = xb; pa = pb; }
  return d;
}

// curva F(x, y) = 0 por quadradinhos: em cada um, liga os lados onde F troca de sinal
export function contorno(F, dentro, v, n = 120) {
  const t = (2 * M) / n, X = (i) => v.cx + (i * t - M) / v.s, Yv = (j) => v.cy - (j * t - M) / v.s, val = [];
  for (let j = 0; j <= n; j++) { const l = new Float64Array(n + 1); for (let i = 0; i <= n; i++) l[i] = F(X(i) + 1e-9, Yv(j) + 1e-9); val.push(l); }
  let d = "";
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const c = [val[j][i], val[j][i + 1], val[j + 1][i + 1], val[j + 1][i]];
    if (!c.every(Number.isFinite)) continue;
    const lado = [[0, 1, i, j, 1, 0], [1, 2, i + 1, j, 0, 1], [3, 2, i, j + 1, 1, 0], [0, 3, i, j, 0, 1]], p = [];
    for (const [a, b, x, y, ux, uy] of lado) if (c[a] < 0 !== c[b] < 0) { const k = c[a] / (c[a] - c[b]); p.push([(x + ux * k) * t - M, (y + uy * k) * t - M]); }
    if (p.length < 2) continue;
    const mx = v.cx + (p[0][0] + p[1][0]) / 2 / v.s, my = v.cy - (p[0][1] + p[1][1]) / 2 / v.s;
    // troca de sinal sem passar por zero é salto (1/x), não curva
    if (Math.abs(F(mx, my)) > Math.max(...c.map(Math.abs)) || !dentro(mx, my)) continue;
    for (let k = 0; k + 1 < p.length; k += 2) d += `M${f1(p[k][0])},${f1(p[k][1])}L${f1(p[k + 1][0])},${f1(p[k + 1][1])}`;
  }
  return d;
}
export function sombra(F, op, dentro, v, n = 120) {
  const t = (2 * M) / n, menor = op[0] === "<";
  let d = "";
  for (let j = 0; j < n; j++) {
    let de = -1;
    for (let i = 0; i <= n; i++) {
      const x = v.cx + ((i + 0.5) * t - M) / v.s, y = v.cy - ((j + 0.5) * t - M) / v.s, z = i < n ? F(x, y) : NaN, sim = (menor ? z < 0 : z > 0) && dentro(x, y);
      if (sim && de < 0) de = i;
      if (!sim && de >= 0) { d += `M${f1(de * t - M)},${f1(j * t - M)}h${f1((i - de) * t)}v${f1(t)}h${f1((de - i) * t)}Z`; de = -1; }
    }
  }
  return d;
}

// ——— o que dá para ler: zeros, máximos e mínimos e cruzamentos dentro do quadro ———
const passosDe = 800;
export function zerosDe(f, v) {
  const a = v.cx - M / v.s, h = (2 * M) / v.s / passosDe, l = [], perto = h * 1e-3;
  const poe = (x) => { if (!l.some((o) => Math.abs(o - x) < perto * 2)) l.push(x); };
  let tudoZero = 0;
  for (let i = 0, x = a - h * 0.37, y = f(x); i <= passosDe; i++) {
    const x2 = x + h, y2 = f(x2);
    if (Math.abs(y) < 1e-12) tudoZero++;
    if (Number.isFinite(y) && Number.isFinite(y2) && y < 0 !== y2 < 0) {
      let [p, q, fp] = [x, x2, y];
      for (let k = 0; k < 60; k++) { const m = (p + q) / 2, fm = f(m); if (fm < 0 === fp < 0) { p = m; fp = fm; } else q = m; }
      const z = Math.abs(f(p)) < Math.abs(f(q)) ? p : q;
      if (Math.abs(f(z)) < 1e-6 * (1 + Math.max(Math.abs(y), Math.abs(y2)))) poe(z);
    }
    // zero bem na beira do domínio, como em √x
    if (Number.isFinite(y) !== Number.isFinite(y2)) {
      let [p, q] = Number.isFinite(y) ? [x, x2] : [x2, x];
      for (let k = 0; k < 60; k++) { const m = (p + q) / 2; if (Number.isFinite(f(m))) p = m; else q = m; }
      if (Math.abs(f(p)) < 1e-6) poe(p);
    }
    x = x2; y = y2;
  }
  if (tudoZero > 20) return null; // coincide com zero em um trecho inteiro
  for (const e of extremosDe(f, v)) if (Math.abs(e.y) < 1e-9) poe(e.x); // raiz dupla: encosta sem cruzar
  return l.sort((p, q) => p - q);
}
export function extremosDe(f, v) {
  const a = v.cx - M / v.s, h = (2 * M) / v.s / passosDe, l = [];
  let [x, y0, y1] = [a - h * 0.37, NaN, NaN];
  for (let i = 0; i <= passosDe + 1; i++, x += h) {
    const y2 = f(x);
    const s = y1 > y0 && y1 > y2 ? 1 : y1 < y0 && y1 < y2 ? -1 : 0;
    if (s) {
      let p = x - 2 * h, q = x;
      for (let k = 0; k < 80; k++) { const m1 = p + (q - p) / 3, m2 = q - (q - p) / 3; if (s * f(m1) < s * f(m2)) p = m1; else q = m2; }
      const z = (p + q) / 2, y = f(z), dist = h * 1e-4;
      // em um salto, um dos lados fica longe do valor
      if ([z - dist, z + dist].every((w) => Math.abs(f(w) - y) < 0.05 * (Math.abs(y0 - y1) + Math.abs(y2 - y1)) + 1e-9)) l.push({ x: z, y, tipo: s > 0 ? "máximo" : "mínimo" });
    }
    y0 = y1; y1 = y2;
  }
  return l;
}
// sobra do ponto flutuante: 0,9999999 vira 1
export const limpo = (x) => { const r = Math.round(x * 1e4) / 1e4; return Math.abs(r - x) < 2e-6 ? r + 0 : x; };

export function marcasDoEixo(v, emPi) {
  const min = 100 / v.s, u = emPi ? Math.PI : 1, bruto = min / u;
  let passo;
  if (emPi && bruto <= 1) passo = [1 / 12, 1 / 6, 1 / 4, 1 / 3, 1 / 2, 1].find((p) => p >= bruto);
  else { const dez = 10 ** Math.floor(Math.log10(bruto)); passo = [1, 2, 5, 10].find((p) => p * dez >= bruto * 0.999) * dez; }
  return passo;
}
export const vezesPi = (k) => { // k = múltiplo de π
  if (Math.abs(k) < 1e-9) return "0";
  const d = [1, 2, 3, 4, 6, 12].find((q) => Math.abs(k * q - Math.round(k * q)) < 1e-6) ?? 1, n = Math.round(Math.abs(k) * d);
  return `${k < 0 ? "−" : ""}${n === 1 ? "" : n}π${d > 1 ? `/${d}` : ""}`;
};

export const exemplos = [
  ["1º grau", ["2x - 3"]], ["2º grau", ["x^2 - 2x - 3"]], ["Família da parábola", ["a x^2 + b x + c"]], ["3º grau", ["x^3 - 3x"]], ["Modular", ["|x - 1| - 2"]], ["Raiz quadrada", ["√(x + 4)"]], ["1 sobre x", ["1/x"]],
  ["Exponencial", ["2^x"]], ["Logaritmo", ["log_2(x)"]], ["Seno", ["sen x"], true], ["Tangente", ["tg x"], true], ["Onda completa", ["a sen(b x + c) + d"], true],
  ["Por partes", ["x^2 {x < 1}", "2 - x {x >= 1}"]], ["Função e derivada", ["f(x) = x^3/4 - 2x", "f'(x)"]], ["Composta", ["f(x) = x^2", "g(x) = x - 2", "f(g(x))"]], ["Circunferência", ["x^2 + y^2 = 9"]], ["Elipse", ["x^2/25 + y^2/9 = 1"]], ["Região", ["y > x^2 - 4"]], ["Maior inteiro", ["piso(x)"]],
];

const maximo = 6;
// o gráfico inteiro cabe no link: #g=linha~linha&p=a:2,b:3
export const paraLink = (textos, valores) => `#g=${textos.filter((t) => t.trim()).map(encodeURIComponent).join("~")}${Object.keys(valores).length ? `&p=${Object.entries(valores).map(([k, v]) => `${k}:${v}`).join(",")}` : ""}`;
export function doLink(hash) {
  const m = hash.match(/^#g=([^&]*)(?:&p=(.*))?$/);
  if (!m) return null;
  try {
    const textos = m[1].split("~").slice(0, maximo).map((t) => decodeURIComponent(t).slice(0, LIMITE)).filter(Boolean);
    const valores = Object.fromEntries((m[2] ?? "").split(",").map((p) => p.split(":")).filter(([k, v]) => /^[a-z]$/.test(k) && Number.isFinite(Number(v))).map(([k, v]) => [k, Math.max(-10, Math.min(10, Number(v)))]));
    return textos.length ? { textos, valores } : null;
  } catch { return null; }
}
