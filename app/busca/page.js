import { Faixa } from "@/components/Faixa";
import { Busca } from "@/components/Busca";
import { materias } from "@/data/materias";
import { auloes } from "@/data/auloes";
import { topicos } from "@/data/topicos";

export const metadata = { title: "Busca" };

export default function Pagina() {
  const indice = materias.flatMap((m) =>
    topicos(m.slug).map((t) => ({
      href: `/aulas/${m.slug}/${t.slug}`,
      titulo: t.titulo,
      materia: m.nome,
      aulas: [...t.videos, ...t.playlists].map((v) => [v.nome, v.canal].filter(Boolean).join(" · ")),
    }))
  ).concat(
    materias.map((m) => ({
      href: `/aulas/auloes#${m.slug}`,
      titulo: `Aulões de ${m.nome}`,
      materia: m.nome,
      aulas: auloes[m.slug].map((v) => `${v.nome} · ${v.canal}`),
    }))
  );
  return (
    <>
      <Faixa x={1420} y={5100} titulo="Busca" />
      <div className="pagina">
        <Busca indice={indice} />
      </div>
    </>
  );
}
