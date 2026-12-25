import { Busca } from "@/components/Busca";
import { materias } from "@/data/materias";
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
  );
  return (
    <div className="pagina">
      <h1>Busca</h1>
      <Busca indice={indice} />
    </div>
  );
}
