import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { MeuProgresso } from "@/components/MeuProgresso";
import { Seta } from "@/components/Seta";

export function Progresso({ carta }) {
  const materias = carta.materias.map((m) => ({
    slug: m.slug,
    nome: m.nome,
    topicos: carta.topicos(m.slug).map((t) => ({ slug: t.slug, titulo: t.titulo, aulas: t.videos.map((v) => [v.id, v.min ?? 0]), playlists: t.playlists.map((v) => v.id) })),
  }));
  return (
    <>
      <Faixa carta={carta} {...(carta.id === "ita" && { x: 1420, y: 5100 })} titulo="Meu progresso" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>O que você já assistiu e os simulados que anotou. Só aparece neste aparelho.</p>
      </Faixa>
      <div className="pagina">
        <MeuProgresso carta={carta.id} base={carta.base} materias={materias} />
      </div>
    </>
  );
}
