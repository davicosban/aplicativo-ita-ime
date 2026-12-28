// endereços dos desenhos de cada carta, com o prefixo do GitHub Pages
const url = (arquivo) => `url(${process.env.NEXT_PUBLIC_BASE}/${arquivo}.svg)`;

export const mar = { "--mapa-claro": url("nautica"), "--mapa-escuro": url("nautica-escuro") };
export const cidade = { "--mapa-claro": url("cidade"), "--mapa-escuro": url("cidade-escuro") };
export const ceu = { "--ceu": url("ceu") };
