// Canais preferidos do Davi: vêm primeiro em cada nível e são os primeiros a procurar quando faltar aula.
const preferidos = /^Universo Narrado|^Caio Bianchi$|Caio Temponi|^Estratégia Militares$/;

export const emOrdem = (lista) => {
  const primeiro = (v) => (preferidos.test(v.canal) ? 0 : 1);
  return [...lista].sort((a, b) => primeiro(a) - primeiro(b));
};
