// endereços dos desenhos de cada carta, com o prefixo do GitHub Pages
const url = (arquivo) => `url(${process.env.NEXT_PUBLIC_BASE}/${arquivo}.svg)`;

export const relevos = { "--mapa-claro": url("relevo"), "--mapa-escuro": url("relevo-escuro") };
export const mar = { "--mapa-claro": url("nautica"), "--mapa-escuro": url("nautica-escuro") };
export const ceu = { "--ceu": url("ceu") };
