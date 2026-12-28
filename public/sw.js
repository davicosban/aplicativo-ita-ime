// Deixa abrir sem internet as páginas já visitadas. Com internet, a página vem sempre da rede: ninguém fica preso a uma versão velha.
// Só cuida do próprio site; o YouTube passa direto. Para desligar de vez, troque este arquivo por:
//   self.addEventListener("install", () => self.skipWaiting()); self.addEventListener("activate", () => self.registration.unregister());
const PAGINAS = "paginas-1", ARQUIVOS = "arquivos-1";
const limite = { [PAGINAS]: 500, [ARQUIVOS]: 300 };
const base = new URL(self.registration.scope).pathname;
const espera = 4000; // com a rede ruim, depois disso vale a cópia

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const nome of await caches.keys()) if (/^(paginas|arquivos)-/.test(nome) && !limite[nome]) await caches.delete(nome);
  await self.clients.claim();
})()));

// o endereço sem ?busca e com a barra no fim: a página é a mesma
const chave = (url) => { const u = new URL(url); return u.origin + u.pathname.replace(/\/[^/.]+$/, "$&/"); };

async function guardar(nome, url, resposta) {
  if (!resposta.ok || resposta.redirected || resposta.type !== "basic") return;
  try {
    const cache = await caches.open(nome);
    await cache.put(chave(url), resposta);
    const todas = await cache.keys(); // as mais antigas saem primeiro
    if (todas.length > limite[nome]) await Promise.all(todas.slice(0, todas.length - limite[nome]).map((k) => cache.delete(k)));
  } catch {} // sem espaço no aparelho: segue sem guardar
}

const semPagina = () => new Response(`<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light dark"><title>Sem internet</title><body style="font:1.1rem/1.6 system-ui;max-width:34rem;margin:20vh auto;padding:0 1.5rem"><h1 style="font-size:1.6rem">Sem internet</h1><p>Esta página ainda não foi aberta neste aparelho. As que você já abriu continuam funcionando.</p><p><a href="${base}">Ir para a página inicial</a></p></body></html>`, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });

async function daRede(e) {
  const { request: r } = e;
  const copia = () => caches.open(PAGINAS).then((c) => c.match(chave(r.url)));
  const rede = fetch(r).then((resposta) => {
    if (resposta.ok) e.waitUntil(guardar(PAGINAS, r.url, resposta.clone()));
    return resposta;
  });
  const demora = new Promise((ok) => setTimeout(ok, espera)).then(copia).then((c) => c ?? rede);
  try {
    return await Promise.race([rede, demora]);
  } catch (erro) {
    const c = await copia();
    if (c) return c;
    if (r.mode === "navigate") return semPagina();
    throw erro;
  }
}

// o nome do arquivo muda quando o conteúdo muda: a cópia nunca fica velha
async function doAparelho(e) {
  const { request: r } = e;
  const c = await caches.open(ARQUIVOS).then((x) => x.match(chave(r.url))).catch(() => null);
  if (c) return c;
  const resposta = await fetch(r);
  if (resposta.ok) e.waitUntil(guardar(ARQUIVOS, r.url, resposta.clone()));
  return resposta;
}

self.addEventListener("fetch", (e) => {
  const { request: r } = e, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin || r.headers.has("range") || !u.pathname.startsWith(base)) return;
  const caminho = u.pathname.slice(base.length);
  if (/^(admin|sw\.js)/.test(caminho)) return;
  if (caminho.startsWith("_next/static/")) return e.respondWith(doAparelho(e));
  if (r.mode === "navigate" || /\.(txt|svg)$/.test(caminho)) e.respondWith(daRede(e));
});

// quem chega a uma página por um link não baixa o HTML dela: guarda à parte, para ela abrir também do zero
self.addEventListener("message", (e) => {
  if (typeof e.data?.guardar !== "string") return;
  const u = new URL(e.data.guardar, self.location.origin);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(base) || u.pathname.startsWith(`${base}admin`)) return;
  e.waitUntil((async () => {
    if (await (await caches.open(PAGINAS)).match(chave(u.href))) return;
    await fetch(u.href).then((r) => guardar(PAGINAS, u.href, r), () => {});
  })());
});
