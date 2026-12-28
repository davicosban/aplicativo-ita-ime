// As aulas que entram no plano de estudos, por matéria e tópico, já na ordem de preferência.
import { emOrdem } from "./preferidos";

const POR_NIVEL = 3; // o bastante para preencher o tempo sem pesar a página
const LONGA = 120; // aula de mais de 2 horas só entra no tópico que não tem outra

export const conteudoDoPlano = (carta) => carta.materias.map((m) => ({
  slug: m.slug,
  nome: m.nome,
  topicos: carta.topicos(m.slug).map((t) => {
    const curtas = t.videos.filter((v) => v.min <= LONGA);
    return { ...t, videos: curtas.length ? curtas : t.videos };
  }).map((t) => ({
    slug: t.slug,
    titulo: t.titulo,
    videos: carta.graus.flatMap((g, grau) => emOrdem(t.videos.filter((v) => v.grau === g.id && v.min)).slice(0, POR_NIVEL).map(({ id, nome, canal, min }) => ({ id, nome: nome ?? t.titulo, canal, min, grau }))),
  })).filter((t) => t.videos.length),
})).filter((m) => m.topicos.length);
