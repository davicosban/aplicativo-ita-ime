// Resultado do diagnóstico, guardado no navegador: { ita: { dia, notas: { matematica: [acertos, total] }, areas: { "m-plana": 0 | 1 } } }.
// Pode ter sido mexido: confere antes de usar. As questões ficam em bancos.js, que é pesado.
import { nomes } from "./nomes";

const objeto = (o) => (o && typeof o === "object" && !Array.isArray(o) ? o : {});
const so = (o, vale) => Object.fromEntries(Object.entries(objeto(o)).filter(vale).slice(0, 60));
const nota = ([k, n]) => /^[a-z]{1,20}$/.test(k) && Array.isArray(n) && n.length === 2 && n.every(Number.isInteger) && n[1] > 0 && n[1] <= 10 && n[0] >= 0 && n[0] <= n[1];
const area = ([k, v]) => /^[fmqbpihg]-[a-z]{1,20}$/.test(k) && (v === 0 || v === 1);

const conferir = (d) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(objeto(d).dia) || Number.isNaN(Date.parse(d.dia))) return null;
  const notas = so(d.notas, nota);
  return Object.keys(notas).length ? { dia: d.dia, notas, areas: so(d.areas, area) } : null;
};
export const diagnosticosValidos = (o) => Object.fromEntries(nomes.map((c) => [c.id, conferir(objeto(o)[c.id])]).filter(([, d]) => d));

// fica o mais novo de cada carta
export const juntarDiagnosticos = (a, b) => Object.fromEntries(nomes.map((c) => [c.id, !b[c.id] || a[c.id]?.dia >= b[c.id].dia ? a[c.id] : b[c.id]]).filter(([, d]) => d));

// as três matérias com menos acertos, contando só as que ficaram em metade ou menos
export const fracas = (d) => (d ? Object.entries(d.notas).map(([slug, [a, n]]) => [slug, a / n]).filter(([, x]) => x <= 0.5).sort((x, y) => x[1] - y[1]).slice(0, 3).map(([slug]) => slug) : []);

/* O treino de hoje. treinos: [{ rota, nome, areas: [[chave, nome]] }]; marcas: as do localStorage "contas".
   Vale a menor nota: a melhor marca de cada assunto ou, sem marca, o diagnóstico; no empate, a matéria que foi pior nele. Quem vai bem em tudo recebe um assunto novo, que muda com o dia. */
export function treinoDeHoje(treinos, marcas, d, dia) {
  const daMateria = (rota) => { const slug = rota.replace("treino-de-", ""), n = d?.notas[slug] ?? (slug === "ingles" ? d?.notas.linguas : null); return n ? n[0] / n[1] : 1; };
  const lista = treinos.flatMap((t) => t.areas.map(([chave, nome]) => {
    const id = chave.replace(/^[a-z]-/, ""), m = marcas[chave], r = d?.areas[chave];
    return {
      treino: t.nome, nome, materia: daMateria(t.rota), para: `/${t.rota}${id === "tudo" ? "" : `#${id}`}`, id,
      nota: m ? m.acertos / 10 : r === 0 ? 0.25 : r === 1 ? 0.85 : null,
      porque: m ? `Sua melhor marca é ${m.acertos} de 10.` : r === 0 ? "Você errou este assunto no diagnóstico." : "Você ainda não treinou este assunto.",
    };
  }));
  const fraco = lista.filter((x) => x.nota !== null && x.nota < 0.8).sort((a, b) => a.nota - b.nota || a.materia - b.materia)[0];
  if (fraco) return fraco;
  const novos = lista.filter((x) => x.nota === null && x.id !== "tudo");
  const de = novos.length ? novos : lista;
  return { ...de[Math.floor(Date.parse(dia) / 86400000) * 7 % de.length], ...(novos.length ? null : { porque: "Para manter em dia." }) };
}
