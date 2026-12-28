// Fichas de memória com revisão espaçada. As fichas próprias e o andamento ficam no navegador e podem ter sido mexidos: confere antes de usar.
import { meiaNoite } from "./erros";

// dias até a próxima revisão, por etapa; errou, volta ao começo
export const intervalos = [1, 3, 7, 16, 35];
export const porVez = 20;
export const limites = { lado: 300, minhas: 1000, vistas: 6000 };

const chave = (k) => /^[a-z0-9-]{1,40}\/[a-z0-9-]{1,120}$/.test(k);
const visto = (v) => Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && v[0] >= 0 && v[0] <= intervalos.length && Number.isInteger(v[1]) && v[1] >= 0 && v[1] <= 1e14;
const lado = (t) => typeof t === "string" && t.trim().length > 0 && t.length <= limites.lado;
const minha = (f) => !!f && typeof f === "object" && /^m\d{1,15}$/.test(f.id) && lado(f.frente) && lado(f.verso);
const objeto = (o) => (o && typeof o === "object" && !Array.isArray(o) ? o : {});

export function fichasValidas(o) {
  const { minhas, vistas } = objeto(o);
  const unicas = new Map((Array.isArray(minhas) ? minhas : []).filter(minha).map((f) => [f.id, { id: f.id, frente: f.frente, verso: f.verso }]));
  return {
    minhas: [...unicas.values()].slice(0, limites.minhas),
    vistas: Object.fromEntries(Object.entries(objeto(vistas)).filter(([k, v]) => chave(k) && visto(v)).slice(0, limites.vistas)),
  };
}
// lista colada, uma ficha por linha: frente e verso separados por tabulação (Quizlet, Anki e planilhas), ponto e vírgula, igual ou travessão
export function lerLista(texto) {
  const linhas = texto.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !/^#(separator|html|columns|tags|deck|notetype)\b/.test(l));
  const boas = [], ruins = [];
  for (const l of linhas) {
    const corte = ["\t", ";", " = ", " – ", " — ", " - "].find((s) => l.includes(s));
    const i = corte ? l.indexOf(corte) : -1;
    const f = { frente: l.slice(0, Math.max(i, 0)).trim(), verso: corte ? l.slice(i + corte.length).trim() : "" };
    (lado(f.frente) && lado(f.verso) ? boas : ruins).push(lado(f.frente) && lado(f.verso) ? f : l);
  }
  return { boas, ruins };
}

// de dois aparelhos, fica a revisão marcada para mais longe
export function juntarFichas(a, b) {
  const vistas = { ...a.vistas };
  for (const [k, v] of Object.entries(b.vistas)) if (!vistas[k] || v[1] > vistas[k][1]) vistas[k] = v;
  return fichasValidas({ minhas: [...a.minhas, ...b.minhas], vistas });
}

export const avancar = (antes, acertou, agora) => {
  const etapa = acertou ? Math.min((antes?.[0] ?? 0) + 1, intervalos.length) : 0;
  return [etapa, meiaNoite(agora, intervalos[Math.max(0, etapa - 1)])];
};
export const vencidas = (ids, baralho, vistas, agora) => ids.filter((i) => vistas[`${baralho}/${i}`]?.[1] <= agora);

// primeiro as que venceram, da mais atrasada para a mais nova; depois as nunca vistas, na ordem do baralho
export function filaDe(ids, baralho, vistas, agora) {
  const v = (i) => vistas[`${baralho}/${i}`];
  const hoje = vencidas(ids, baralho, vistas, agora).sort((a, b) => v(a)[1] - v(b)[1]);
  return [...hoje, ...ids.filter((i) => !v(i))].slice(0, porVez);
}

// teste de alternativas: até dez fichas, cada uma com quatro respostas diferentes do mesmo baralho
export const porTeste = 10;
const embaralhar = (l, sorte) => l.map((x) => [sorte(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
export function testeDe(fichas, sorte = Math.random) {
  const chave = (f) => (f.chave ?? f.verso).trim().toLowerCase();
  const unicas = [...new Map(embaralhar(fichas, sorte).map((f) => [chave(f), f])).values()];
  if (unicas.length < 4) return [];
  return embaralhar(fichas, sorte).slice(0, porTeste).map((f) => ({
    id: f.id,
    opcoes: embaralhar([f, ...embaralhar(unicas.filter((x) => chave(x) !== chave(f)), sorte).slice(0, 3)], sorte).map((x) => x.id),
  }));
}
