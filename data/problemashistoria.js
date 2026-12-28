// Treino de História: as perguntas saem dos fatos da linha do tempo, sorteadas na hora.
import { fatos } from "./tempo";

const ano = (n) => (n < 0 ? `${-n} a.C.` : String(n));
const romano = (n) => ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"][n];
export const seculo = (n) => `${romano(Math.ceil(Math.abs(n) / 100))}${n < 0 ? " a.C." : ""}`;

// na linha do tempo o ano ajuda; aqui o nome precisa bastar
const porInteiro = { "Reino Unido": "Reino Unido de Portugal, Brasil e Algarves" };

// a descrição destes entrega o título, serve para outro fato ou não basta para reconhecer
const semDescricao = new Set(["Reformas de Clístenes em Atenas", "Primeira Cruzada", "Expulsão dos jesuítas", "Independência do Brasil", "Hitler vira chanceler", porInteiro["Reino Unido"], "Unificação alemã e Comuna de Paris", "Fim da Guerra do Vietnã", "Impeachment de Collor", "Capital vai para o Rio de Janeiro"]);

const criar = (lista) => {
  const com = lista.map(([quando, onde, , titulo, nota]) => ({ quando, onde, titulo: porInteiro[titulo] ?? titulo, nota }));
  const semAno = com.filter((f) => !/\d{4}/.test(f.titulo)); // o título com o ano entregaria a resposta
  const um = (v, sorte) => v[Math.floor(sorte() * v.length)];
  const misturar = (v, sorte) => v.map((x) => [sorte(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  // dois fatos com 4 a 60 anos de distância: nem empate, nem óbvio
  const dupla = (sorte, base) => {
    for (;;) {
      const a = um(base, sorte), perto = base.filter((f) => { const d = Math.abs(f.quando - a.quando); return d >= 4 && d <= 60; });
      if (perto.length) return misturar([a, um(perto, sorte)], sorte);
    }
  };
  const ordem = (base) => (sorte) => {
    const [a, b] = dupla(sorte, base), r = a.quando < b.quando ? a : b, outro = r === a ? b : a;
    return { p: `O que aconteceu primeiro: “${a.titulo}” ou “${b.titulo}”?`, r: r.titulo, opcoes: [a.titulo, b.titulo], regra: `${r.titulo}: ${ano(r.quando)}. ${outro.titulo}: ${ano(outro.quando)}.` };
  };
  return [
    { id: "fato", nome: "Que fato é este?", gera: (sorte) => {
      const f = um(com.filter((x) => !semDescricao.has(x.titulo)), sorte);
      const parecidos = com.filter((x) => x.onde === f.onde && x.quando !== f.quando).sort((a, b) => Math.abs(a.quando - f.quando) - Math.abs(b.quando - f.quando)).slice(0, 6);
      return { p: `“${f.nota}” Que fato é este?`, r: f.titulo, opcoes: misturar([f, ...misturar(parecidos, sorte).slice(0, 2)], sorte).map((x) => x.titulo), regra: `Ano: ${ano(f.quando)}.` };
    } },
    { id: "ordem", nome: "O que veio primeiro no mundo", gera: ordem(semAno.filter((f) => f.onde === "m")) },
    { id: "brasil", nome: "O que veio primeiro no Brasil", gera: ordem(semAno.filter((f) => f.onde === "b")) },
    { id: "seculo", nome: "Em que século?", gera: (sorte) => {
      const f = um(semAno, sorte), s = Math.ceil(Math.abs(f.quando) / 100), sinal = Math.sign(f.quando);
      const vizinhos = [s - 2, s - 1, s, s + 1, s + 2].filter((n) => n >= 1 && n <= (sinal < 0 ? 8 : 21));
      const i = Math.max(0, Math.min(vizinhos.length - 3, vizinhos.indexOf(s) - Math.floor(sorte() * 3)));
      const r = seculo(f.quando);
      return { p: `“${f.titulo}” é de que século?`, r, opcoes: vizinhos.slice(i, i + 3).map((n) => seculo(sinal * n * 100)), regra: `${ano(f.quando)}${f.quando < 0 ? "" : ","} século ${r.replace(" a.C.", "")}.${f.quando % 100 === 0 ? ` O ano ${f.quando} ainda fecha o século ${r}: o seguinte começa em ${f.quando + 1}.` : ""}` };
    } },
  ];
};

export const areasHistoria = criar(fatos);
// as escolas militares não cobram a Antiguidade
export const areasHistoriaMilitares = criar(fatos.filter((f) => f[2] !== "ant"));
