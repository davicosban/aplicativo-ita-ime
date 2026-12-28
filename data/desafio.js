// Desafio do dia: dez problemas das matérias da carta, sorteados pela data, então iguais para todos naquele dia.
// Guardado no navegador: { ita: { "2026-12-28": [acertos, segundos] } }. Pode ter sido mexido: confere antes de usar.
import { quantas } from "./contas";
import { nomes } from "./nomes";
import { somar } from "./plano";

const semente = (texto) => { let h = 2166136261; for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
// mulberry32: a mesma semente dá sempre os mesmos números
const sorteio = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// materias: [{ nome, areas }], só com o que cai na carta. Elas se revezam, e cada área aparece uma vez antes de repetir.
export function desafioDe(materias, carta, dia) {
  const sorte = sorteio(semente(`${carta} ${dia}`));
  const misturar = (l) => l.map((x) => [sorte(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
  const filas = misturar(materias.map((m) => ({ ...m, areas: misturar(m.areas) })));
  const lista = [];
  for (let i = 0; lista.length < quantas; i++) {
    const m = filas[i % filas.length], area = m.areas[Math.floor(i / filas.length) % m.areas.length], q = area.gera(sorte);
    if (!lista.some((x) => x.p === q.p)) lista.push({ ...q, materia: m.nome });
  }
  return lista;
}

const dataValida = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));
const feitoValido = (f) => Array.isArray(f) && f.length === 2 && Number.isInteger(f[0]) && f[0] >= 0 && f[0] <= quantas && Number.isInteger(f[1]) && f[1] > 0 && f[1] < 1e6;
const objeto = (o) => (o && typeof o === "object" && !Array.isArray(o) ? o : {});
export const desafiosValidos = (o) => Object.fromEntries(nomes.map((c) => [c.id, Object.fromEntries(Object.entries(objeto(objeto(o)[c.id])).filter(([d, f]) => dataValida(d) && feitoValido(f)).sort().slice(-1500))]));
// vale a primeira vez de cada dia, que é a que não viu as respostas
export const juntarDesafios = (a, b) => desafiosValidos(Object.fromEntries(nomes.map((c) => [c.id, { ...b[c.id], ...a[c.id] }])));

// dias seguidos até hoje; quem ainda não fez o de hoje conta até ontem
export function seguidos(feitos, hoje) {
  let n = 0;
  for (let d = feitos[hoje] ? hoje : somar(hoje, -1); feitos[d]; d = somar(d, -1)) n++;
  return n;
}
