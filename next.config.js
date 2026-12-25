// PAGES=1 gera o site estático (pasta out/) para o GitHub Pages.
export default process.env.PAGES ? { output: "export", trailingSlash: true } : {};
