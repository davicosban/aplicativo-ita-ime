// título e resumo que aparecem no Google e na prévia do link
const prova = { ita: "o ITA e o IME", militares: "AFA, EFOMM, Escola Naval e EsPCEx", fuvest: "a Fuvest", enem: "o Enem" };

export const daMateria = (carta, m) => m && {
  title: `${m.nome}: aulas grátis`,
  description: `Aulas grátis de ${m.nome} no YouTube para ${prova[carta.id]}, separadas em ${carta.topicos(m.slug).length} tópicos.`,
};

export const doTopico = (carta, m, t) => t && {
  title: `${t.titulo} (${m.nome}): aulas grátis`,
  description: `${t.titulo}, em ${m.nome}: aulas grátis do YouTube para ${prova[carta.id]}, separadas por nível, da base à prova.`,
};
