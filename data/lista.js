import { provasResolvidas } from "./provasresolvidas";

// A lista que a pessoa montou: { q: [["ita-2025", 12], …], r: { "ita-2025/12": "C" } }.
// r guarda só o que foi respondido depois de montar: assim dá para pôr na lista uma questão já feita.
// Fica no navegador e pode ter sido mexida: confere antes de usar.
export const chaveDe = (prova, n) => `${prova}/${n}`;
export const gabaritoDe = (prova, n) => provasResolvidas.find((p) => p.id === prova)?.gabarito[n - 1];

export function listaValida(l) {
  if (!l || !Array.isArray(l.q)) return null;
  const vistas = new Set();
  const q = l.q.filter((x) => {
    if (!Array.isArray(x) || !Number.isInteger(x[1]) || !/^[A-E]$/.test(gabaritoDe(x[0], x[1]) ?? "") || vistas.has(chaveDe(...x))) return false;
    return vistas.add(chaveDe(...x));
  }).slice(0, 50).map(([prova, n]) => [prova, n]);
  if (!q.length) return null;
  const r = l.r && typeof l.r === "object" ? l.r : {};
  return { q, r: Object.fromEntries(q.map((x) => chaveDe(...x)).filter((c) => Object.hasOwn(r, c) && /^[A-E]$/.test(r[c])).map((c) => [c, r[c]])) };
}

export const sortear = (itens, quantas) => {
  const l = [...itens];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l.slice(0, quantas);
};
