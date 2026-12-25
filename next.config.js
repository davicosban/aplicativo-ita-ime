// PAGES=1 gera o site estático (pasta out/) para o GitHub Pages,
// publicado em davicosban.github.io/aplicativo-ita-ime.
const base = process.env.PAGES ? "/aplicativo-ita-ime" : "";

export default {
  env: { NEXT_PUBLIC_BASE: base },
  ...(base && { output: "export", trailingSlash: true, basePath: base }),
};
