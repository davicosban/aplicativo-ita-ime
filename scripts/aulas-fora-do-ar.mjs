// Lê as aulas do site publicado e pergunta ao YouTube se cada uma ainda abre em outros sites.
// Escreve o relatório em relatorio.md (vazio se estiver tudo certo). Roda toda semana em .github/workflows/aulas.yml.
import { writeFile } from "node:fs/promises";
import { site } from "../data/endereco.js";

const esperar = (ms) => new Promise((f) => setTimeout(f, ms));
async function buscar(url) {
  for (let i = 0; ; i++) {
    const r = await fetch(url, { signal: AbortSignal.timeout(20000) }).catch(() => null);
    if (r && r.status !== 429 && r.status < 500) return r;
    if (i === 3) return r;
    await esperar(2000 * 2 ** i);
  }
}
async function emGrupo(itens, n, f) {
  const fila = [...itens];
  await Promise.all(Array.from({ length: n }, async () => { while (fila.length) await f(fila.shift()); }));
}
const texto = (s) => s.replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n))
  .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

// COPIA: endereço de uma cópia local do site, para testar antes de publicar
const copia = process.env.COPIA ?? site;
const mapa = await buscar(`${copia}/sitemap.xml`);
if (!mapa?.ok) throw new Error("o mapa do site não abriu");
const paginas = [...(await mapa.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const aulas = new Map();
await emGrupo(paginas, 8, async (pagina) => {
  const r = await buscar(pagina.replace(site, copia));
  if (!r?.ok) throw new Error(`a página ${pagina} não abriu`);
  for (const [a] of (await r.text()).matchAll(/<a class="capa"[^>]*>/g)) {
    const url = texto(a.match(/href="([^"]+)"/)[1]);
    const nome = texto(a.match(/aria-label="([^"]*)"/)[1]).replace(/^(Assistir|Abrir a playlist): /, "");
    if (!aulas.has(url)) aulas.set(url, { url, nome, paginas: new Set() });
    aulas.get(url).paginas.add(pagina);
  }
});
if (aulas.size < 500) throw new Error(`só ${aulas.size} aulas encontradas: o formato das páginas mudou?`);

const motivos = { 400: "não existe mais", 401: "o dono não deixa tocar em outros sites", 403: "virou privada", 404: "foi apagada ou virou privada" };
const ruins = [];
let duvida = 0;
await emGrupo(aulas.values(), 6, async (aula) => {
  const r = await buscar(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(aula.url)}`);
  if (r?.ok) return;
  if (motivos[r?.status]) ruins.push({ ...aula, motivo: motivos[r.status] });
  else duvida++;
});
console.log(`${paginas.length} páginas, ${aulas.size} aulas, ${ruins.length} fora do ar, ${duvida} sem resposta`);
// muita falha junta é o YouTube recusando a checagem, não aulas apagadas
if (duvida > aulas.size * 0.05 || ruins.length > aulas.size * 0.15) throw new Error("o YouTube não respondeu direito: nada foi avisado");

// o nome vai entre crases, para um "@" no título não chamar outra pessoa no GitHub
const linhas = ruins.sort((a, b) => a.nome.localeCompare(b.nome)).map((a) =>
  `- \`${a.nome.replace(/[`\s]+/g, " ")}\`: ${a.motivo}. [Abrir no YouTube](${a.url})\n${[...a.paginas].map((p) => `  - ${p}`).join("\n")}`);
await writeFile("relatorio.md", linhas.length
  ? `Estas aulas não abrem mais no site. Para tirar uma delas, entre em ${site}/admin/ e abra o tópico indicado. Playlists e aulões ainda não mudam por lá: peça ao Claude.\n\n${linhas.join("\n").slice(0, 60000)}\n`
  : "");
