// Provas inteiras resolvidas no site, e as respostas que a pessoa marcou nelas. Arquivo leve: vai para o navegador.
// gabarito: uma letra por questão, "*" para a anulada. A página confere com as resoluções na montagem do site.
// prova: o id da prova em provas.js. partes: [matéria, nome, primeira questão, última].
export const provasResolvidas = [
  { id: "ita-2027", nome: "ITA 2027, 1ª fase", vest: "ITA", ano: 2027, prova: "fase1", gabarito: "EDCACCBDDEBBADEBCACDBBACA*CADCCBEBBCDBCDCBCDACBC", partes: [["matematica", "Matemática", 1, 12], ["fisica", "Física", 13, 24], ["quimica", "Química", 25, 36], ["ingles", "Inglês", 37, 48]] },
  { id: "ita-2026", nome: "ITA 2026, 1ª fase", vest: "ITA", ano: 2026, prova: "fase1", gabarito: "DBECD*ABDEABBADCAEBCDECCAEDBEBEABAACDCCBADCBBBDC", partes: [["matematica", "Matemática", 1, 12], ["fisica", "Física", 13, 24], ["quimica", "Química", 25, 36], ["ingles", "Inglês", 37, 48]] },
  { id: "ita-2025", nome: "ITA 2025, 1ª fase", vest: "ITA", ano: 2025, prova: "fase1", gabarito: "BECDDBAE*DACBABDB*CDABCEBABCBDBACDECCBDBDACEEBCE", partes: [["matematica", "Matemática", 1, 12], ["fisica", "Física", 13, 24], ["quimica", "Química", 25, 36], ["ingles", "Inglês", 37, 48]] },
  { id: "ita-2024", nome: "ITA 2024, 1ª fase", vest: "ITA", ano: 2024, prova: "fase1", gabarito: "DDCBBBEAE*CCEDDBBBDCDDDCBADCEDECDCABBEABDCEDCDACCCEEDAABCBDB", partes: [["fisica", "Física", 1, 12], ["portugues", "Português", 13, 24], ["ingles", "Inglês", 25, 36], ["matematica", "Matemática", 37, 48], ["quimica", "Química", 49, 60]] },
  { id: "ita-2023", nome: "ITA 2023, 1ª fase", vest: "ITA", ano: 2023, prova: "fase1", gabarito: "DEECC*BCEEBDEBBEA*BDBEACADDBBEDBBBDCCEBCBDDABEACECBDDAACEBAB", partes: [["fisica", "Física", 1, 12], ["portugues", "Português", 13, 24], ["ingles", "Inglês", 25, 36], ["matematica", "Matemática", 37, 48], ["quimica", "Química", 49, 60]] },
  { id: "ita-2022", nome: "ITA 2022, 1ª fase", vest: "ITA", ano: 2022, prova: "fase1", gabarito: "BD*ACCE*ABEACABCEAEEBBB*CADDCECABCBCDBEABECADEDCDACACCCDDBA*BDBADEBBEA", partes: [["fisica", "Física", 1, 15], ["portugues", "Português", 16, 30], ["ingles", "Inglês", 31, 40], ["matematica", "Matemática", 41, 55], ["quimica", "Química", 56, 70]] },
  { id: "ita-2021", nome: "ITA 2021, 1ª fase", vest: "ITA", ano: 2021, prova: "fase1", gabarito: "BDBBCCECBEE*DAEDBDCECAEDACBCDBBC*EEBEADCDDEDDBCABEABBECDBDEDBEACCAEEAC", partes: [["fisica", "Física", 1, 15], ["portugues", "Português", 16, 30], ["ingles", "Inglês", 31, 40], ["matematica", "Matemática", 41, 55], ["quimica", "Química", 56, 70]] },
  { id: "ita-2020", nome: "ITA 2020, 1ª fase", vest: "ITA", ano: 2020, prova: "fase1", gabarito: "BECACDBABEC*CEECBBDABEDADEBADED*BEDADEDCADACCBEBEDCCBABDAED*BDEDAECEBA", partes: [["fisica", "Física", 1, 15], ["portugues", "Português", 16, 30], ["ingles", "Inglês", 31, 40], ["matematica", "Matemática", 41, 55], ["quimica", "Química", 56, 70]] },
  { id: "ita-2019", nome: "ITA 2019, 1ª fase", vest: "ITA", ano: 2019, prova: "fase1", gabarito: "CABDCEBCDECBBEAACCDCEDCBDEBDABCCDBEACAADBECBABBEADCDCBBAEECD", partes: [["fisica", "Física", 1, 12], ["portugues", "Português", 13, 24], ["ingles", "Inglês", 25, 36], ["matematica", "Matemática", 37, 48], ["quimica", "Química", 49, 60]] },
  { id: "ime-2025-2026", nome: "IME 2025-2026, 1ª fase", vest: "IME", ano: "2025-2026", prova: "fase1", gabarito: "DDCCDEDAACCAACDACDABCBAECCBEDECEBCDEAAD*", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
  { id: "ime-2024-2025", nome: "IME 2024-2025, 1ª fase", vest: "IME", ano: "2024-2025", prova: "fase1", gabarito: "CEBCDEDDABCBADEACDBAAEBEDDACDCDCACDDEBBE", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
  { id: "ime-2023-2024", nome: "IME 2023-2024, 1ª fase", vest: "IME", ano: "2023-2024", prova: "fase1", gabarito: "AAEBDEB*CDDCACEECCEDDDABCBADBEADDCEEBABE", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
  { id: "ime-2022-2023", nome: "IME 2022-2023, 1ª fase", vest: "IME", ano: "2022-2023", prova: "fase1", gabarito: "BBDDDAEBABBCABAECCCBBADBEBBCD*DCDEECBAE*", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
  { id: "ime-2021-2022", nome: "IME 2021-2022, 1ª fase", vest: "IME", ano: "2021-2022", prova: "fase1", gabarito: "*BAECCADBADBEEDBDDECEACEBDEE*DDBBEDCDDBB", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
  { id: "ime-2020-2021", nome: "IME 2020-2021, 1ª fase", vest: "IME", ano: "2020-2021", prova: "fase1", gabarito: "CBCDBABADECEEDACECBDCAABCBEEEDBCDDBEDEDD", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
  { id: "ime-2019-2020", nome: "IME 2019-2020, 1ª fase", vest: "IME", ano: "2019-2020", prova: "fase1", gabarito: "ECDAABBDECCDA*EADBBBEBBBDEB*BEBEBECDDEEA", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
  { id: "ime-2018-2019", nome: "IME 2018-2019, 1ª fase", vest: "IME", ano: "2018-2019", prova: "fase1", gabarito: "DDEBCCEEBDAAEBDADBADADBCCABCACEECCDBABDA", partes: [["matematica", "Matemática", 1, 15], ["fisica", "Física", 16, 30], ["quimica", "Química", 31, 40]] },
];

export const provaResolvida = (vest, ano, prova) => provasResolvidas.find((p) => p.vest === vest && p.ano === ano && (!prova || p.prova === prova));

// { "ita-2027": { 5: "C" } }. Fica no navegador e pode ter sido mexido: confere antes de usar.
export const respostasValidas = (tudo) => {
  if (!tudo || typeof tudo !== "object") return {};
  const boas = provasResolvidas.map(({ id, gabarito }) => {
    const r = Object.hasOwn(tudo, id) && tudo[id] && typeof tudo[id] === "object" ? tudo[id] : {};
    return [id, Object.fromEntries(Object.entries(r).filter(([n, l]) => /^[1-9]\d{0,2}$/.test(n) && n <= gabarito.length && /^[A-E]$/.test(l)))];
  });
  return Object.fromEntries(boas.filter(([, r]) => Object.keys(r).length));
};
// soma os dois aparelhos; na mesma questão, vale a resposta deste
export const juntarRespostas = (a, b) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((id) => [id, { ...b[id], ...a[id] }]));

// as questões cuja última resposta está errada
export const erradasDe = (tudo) => provasResolvidas.flatMap((p) => p.partes.flatMap(([materia, , de, ate]) => Object.entries(tudo[p.id] ?? {})
  .map(([n, letra]) => ({ prova: p.id, n: +n, letra, materia, certa: p.gabarito[n - 1] }))
  .filter((q) => q.n >= de && q.n <= ate && q.certa !== "*" && q.letra !== q.certa)));

export const placar = ({ gabarito }, respostas = {}, de = 1, ate = gabarito.length) => {
  const feitas = Object.entries(respostas).filter(([n]) => +n >= de && +n <= ate && gabarito[n - 1] !== "*");
  return { feitas: feitas.length, acertos: feitas.filter(([n, l]) => gabarito[n - 1] === l).length };
};
