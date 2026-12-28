import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { MeuPlano } from "@/components/MeuPlano";
import { Seta } from "@/components/Seta";
import { emOrdem } from "@/data/preferidos";

const POR_NIVEL = 3; // o bastante para preencher o tempo sem pesar a página
const LONGA = 120; // aula de mais de 2 horas só entra no tópico que não tem outra

export function Plano({ carta }) {
  const conteudo = carta.materias.map((m) => ({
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

  return (
    <>
      <Faixa carta={carta} {...(carta.id === "ita" && { x: 1350, y: 3300 })} titulo="Plano de estudos" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>As aulas da carta divididas pelas semanas que faltam até a sua prova.</p>
      </Faixa>
      <div className="pagina larga">
        <MeuPlano id={carta.id} base={carta.base} conteudo={conteudo} niveis={carta.graus.map((g) => g.nome)} />
      </div>
    </>
  );
}
