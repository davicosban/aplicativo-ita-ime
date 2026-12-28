import { nomes } from "./nomes";
import { materias as picos } from "./materias";
import { graus as grausIta, slug, topicos as topicosIta } from "./topicos";
import { auloes as auloesIta } from "./auloes";
import * as mil from "./militares";
import * as fuv from "./fuvest";
import * as ene from "./enem";
import mudancas from "./admin.json";
import { aplicar, chavesDe, conferir } from "./regras";

const militar = /\bAFA\b|EFOMM|EsPCEx|Escola Naval|\bEN\b|militar|EEAR|\bESA\b|EsSA/i;
const deProva = /\bITA\b|\bIME\b/;

const graus = (nome, descricao) => [...grausIta.slice(0, 2), { id: "prova", nome, descricao }];
// matérias com outro nome nas cartas de onde as aulas vêm
const doFuvest = { artes: "portugues" };
const doIta = { linguas: "ingles", artes: "portugues" };
const semRepetir = (lista) => [...new Map(lista.map((v) => [v.id, v])).values()];

// Aproveita as aulas da carta ITA–IME (e, no Enem, as da Fuvest): base e vestibular servem a todas; as de prova só entram se o título citar o exame.
function montar({ aulas, auloes }, daCarta, fora) {
  const nivel = (v) => {
    if (daCarta.test(v.nome ?? "")) return "prova";
    return v.grau === "ita" || v.grau === "prova" || fora?.test(v.nome ?? "") ? null : v.grau;
  };
  const adaptar = (lista) => lista.map((v) => ({ ...v, grau: nivel(v) })).filter((v) => v.grau);

  const topicos = Object.fromEntries(Object.entries(aulas).map(([materia, lista]) => {
    const pool = lista.some((t) => t.de.length) ? topicosIta(doIta[materia] ?? materia) : [];
    return [materia, lista.map((t) => {
      const origem = t.de.map((titulo) => pool.find((x) => x.titulo === titulo));
      return {
        titulo: t.titulo,
        slug: slug(t.titulo),
        videos: semRepetir([...adaptar([...origem, ...(t.deFuvest ?? []).map((titulo) => fuv.aulas[doFuvest[materia] ?? materia].find((x) => x.titulo === titulo))].flatMap((x) => x.videos)), ...t.videos]),
        playlists: semRepetir(adaptar(origem.flatMap((x) => x.playlists))),
      };
    })];
  }));
  const longas = Object.fromEntries(Object.entries(auloes).map(([materia, lista]) =>
    [materia, semRepetir([...(materia === "geral" ? [] : adaptar(auloesIta[materia] ?? [])), ...lista])]));
  return { topicos: (materia) => topicos[materia], auloes: longas };
}

const [ita, militares, fuvest, enem] = nomes;

// as cartas como estão nos arquivos, antes do que foi mudado em /admin
export const originais = {
  ita: { ...ita, materias: picos, graus: grausIta, topicos: topicosIta, auloes: auloesIta },
  militares: {
    ...militares,
    ...montar(mil, militar),
    graus: graus("Provas militares", "Voltadas para AFA, EFOMM, Escola Naval, EsPCEx e outras provas militares."),
    // x/y: posição do farol na carta náutica (2200 x 1400)
    materias: [
      { slug: "matematica", nome: "Matemática", x: 1250, y: 400 },
      { slug: "fisica", nome: "Física", x: 1640, y: 350 },
      { slug: "portugues", nome: "Português", x: 1130, y: 640 },
      { slug: "ingles", nome: "Inglês", x: 1480, y: 560 },
      { slug: "quimica", nome: "Química", x: 1720, y: 720 },
      { slug: "historia", nome: "História", x: 1320, y: 830 },
      { slug: "geografia", nome: "Geografia", x: 1600, y: 960 },
    ],
  },
  fuvest: {
    ...fuvest,
    ...montar(fuv, /fuvest/i, new RegExp(`${militar.source}|${deProva.source}`, "i")),
    graus: graus("Fuvest", "Voltadas para a Fuvest, com questões e provas resolvidas."),
    // x/y: posição da constelação no disco, em %
    materias: [
      { slug: "matematica", nome: "Matemática", x: 35, y: 16 },
      { slug: "fisica", nome: "Física", x: 65, y: 17 },
      { slug: "quimica", nome: "Química", x: 82, y: 37 },
      { slug: "biologia", nome: "Biologia", x: 51, y: 36 },
      { slug: "historia", nome: "História", x: 81, y: 59 },
      { slug: "geografia", nome: "Geografia", x: 50, y: 58 },
      { slug: "portugues", nome: "Português", x: 18, y: 38 },
      { slug: "literatura", nome: "Obras obrigatórias", x: 23, y: 62 },
      { slug: "ingles", nome: "Inglês", x: 39, y: 83 },
      { slug: "filosofia", nome: "Filosofia e Sociologia", x: 63, y: 83 },
    ],
  },
  enem: {
    ...enem,
    ...montar(ene, /\benem\b/i, new RegExp(`${militar.source}|${deProva.source}|fuvest`, "i")),
    graus: graus("Enem", "Voltadas para o Enem, com revisões e questões da prova."),
    // x/y: posição da estação na planta da cidade (2200 x 1400)
    materias: [
      { slug: "redacao", nome: "Redação", x: 1010, y: 370 },
      { slug: "portugues", nome: "Português", x: 1010, y: 480 },
      { slug: "artes", nome: "Literatura e artes", x: 1010, y: 590 },
      { slug: "linguas", nome: "Inglês e espanhol", x: 1100, y: 710 },
      { slug: "historia", nome: "História", x: 1100, y: 820 },
      { slug: "geografia", nome: "Geografia", x: 1100, y: 930 },
      { slug: "filosofia", nome: "Filosofia e sociologia", x: 1190, y: 1035 },
      { slug: "matematica", nome: "Matemática", x: 1480, y: 420 },
      { slug: "fisica", nome: "Física", x: 1480, y: 590 },
      { slug: "quimica", nome: "Química", x: 1600, y: 770 },
      { slug: "biologia", nome: "Biologia", x: 1600, y: 940 },
    ],
  },
};

// tudo o que /admin pode mudar em cada carta; "geral" são os aulões de várias matérias
export const acervo = Object.values(originais).map((c) => ({
  id: c.id,
  nome: c.nome,
  graus: c.graus,
  materias: [
    ...c.materias.map((m) => ({ slug: m.slug, nome: m.nome, topicos: c.topicos(m.slug), auloes: c.auloes[m.slug] ?? [] })),
    { slug: "geral", nome: "Várias matérias", topicos: [], auloes: c.auloes.geral ?? [] },
  ],
}));

const erros = conferir(mudancas, chavesDe(acervo));
if (erros.length) throw new Error(`data/admin.json: ${erros.join("; ")}`);

export const cartas = Object.fromEntries(Object.entries(originais).map(([id, c]) => {
  const mudar = (lista, chave) => aplicar(lista, mudancas.aulas[`${id}/${chave}`]);
  return [id, {
    ...c,
    topicos: (materia) => c.topicos(materia)?.map((t) => ({
      ...t,
      videos: mudar(t.videos, `${materia}/${t.slug}`),
      playlists: mudar(t.playlists, `${materia}/${t.slug}/playlists`),
    })),
    auloes: Object.fromEntries([...new Set([...c.materias.map((m) => m.slug), "geral"])].map((m) => [m, mudar(c.auloes[m] ?? [], `${m}/auloes`)])),
  }];
}));

export const novas = [cartas.militares, cartas.fuvest, cartas.enem];
