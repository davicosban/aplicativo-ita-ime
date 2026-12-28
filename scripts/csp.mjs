// Roda depois do build do GitHub Pages, que não deixa configurar cabeçalhos: a Content Security Policy entra em cada página
// como <meta>. Só rodam os scripts do próprio site e os embutidos cuja impressão digital (sha256) está na lista da página.
// Ao usar um serviço novo (pagamento, estatística, outro player), libere aqui só o endereço dele.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";

const paginas = (await readdir("out", { recursive: true })).filter((f) => f.endsWith(".html"));
if (!paginas.length) throw new Error("nenhuma página em out/");

for (const pagina of paginas) {
  const arquivo = `out/${pagina}`;
  const html = await readFile(arquivo, "utf8");
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].filter(([, atributos]) => !/\ssrc=/.test(atributos));
  const digitais = new Set(scripts.map(([, , codigo]) => `'sha256-${createHash("sha256").update(codigo).digest("base64")}'`));
  const csp = [
    "default-src 'none'",
    `script-src 'self' ${[...digitais].join(" ")}`,
    "style-src 'self' 'unsafe-inline'", // para navegador antigo, que não conhece as duas linhas de baixo
    "style-src-elem 'self'",
    "style-src-attr 'unsafe-inline'", // posição de cada matéria no mapa
    "img-src 'self' data: https://i.ytimg.com",
    "font-src 'self'",
    "media-src 'self'",
    "worker-src 'self'", // public/sw.js: páginas já abertas, sem internet
    "manifest-src 'self'",
    // só a página do autor fala com o GitHub (gravar) e com o YouTube (título e canal da aula)
    `connect-src 'self'${/^admin(\/|\.)/.test(pagina) ? " https://api.github.com https://www.youtube.com" : ""}`,
    "frame-src https://www.youtube-nocookie.com",
    "form-action 'self'",
    "base-uri 'none'",
  ].join("; ");
  const novo = html.replace(/<meta charSet="utf-8"\/>/i, (m) => `${m}<meta http-equiv="Content-Security-Policy" content="${csp}"/>`);
  if (novo === html) throw new Error(`${arquivo}: não achei onde pôr a CSP`);
  if (novo.indexOf("<script") < novo.indexOf("Content-Security-Policy")) throw new Error(`${arquivo}: há script antes da CSP`);
  await writeFile(arquivo, novo);
}
console.log(`CSP em ${paginas.length} páginas`);
