import Link from "next/link";
import { notFound } from "next/navigation";
import { materias } from "@/data/materias";
import { graus, topicos } from "@/data/topicos";
import { Progresso, Visto } from "@/components/Visto";

export const dynamicParams = false;
export const generateStaticParams = () =>
  materias.flatMap((m) => topicos(m.slug).map((t) => ({ materia: m.slug, topico: t.slug })));

const achar = async (params) => {
  const { materia, topico } = await params;
  const m = materias.find((x) => x.slug === materia);
  return { materia: m, topico: m && topicos(m.slug).find((t) => t.slug === topico) };
};

export async function generateMetadata({ params }) {
  const { materia, topico } = await achar(params);
  return { title: topico && `${topico.titulo} (${materia.nome})` };
}

export default async function Topico({ params }) {
  const { materia, topico } = await achar(params);
  if (!topico) notFound();
  const niveis = graus
    .map((g) => ({
      ...g,
      grupos: [
        { titulo: "Aulas avulsas", itens: topico.videos.filter((v) => v.grau === g.id) },
        { titulo: "Playlists", itens: topico.playlists.filter((v) => v.grau === g.id), lista: true },
      ].filter((x) => x.itens.length),
    }))
    .filter((g) => g.grupos.length);

  return (
    <div className="pagina">
      <p><Link href={`/aulas/${materia.slug}`}>← {materia.nome}</Link></p>
      <h1>{topico.titulo}</h1>
      <p><Progresso ids={[...topico.videos, ...topico.playlists].map((v) => v.id)} /></p>
      <nav aria-label="Níveis">
        <ul className="niveis">
          {niveis.map((g) => (
            <li key={g.id}><a href={`#${g.id}`}>{g.nome}</a></li>
          ))}
        </ul>
      </nav>
      {niveis.map((g) => (
        <section key={g.id} id={g.id} className="aula">
          <h2>{g.nome}</h2>
          <p>{g.descricao}</p>
          {g.grupos.map((grupo) => (
            <div key={grupo.titulo}>
              <h3>{grupo.titulo}</h3>
              <div className="videos">
                {grupo.itens.map((v) => (
                  <figure key={v.id}>
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${grupo.lista ? "videoseries?list=" : ""}${encodeURIComponent(v.id)}`}
                      title={`${v.nome ?? topico.titulo}, ${v.canal}`}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                    <figcaption>
                      {v.nome && <strong>{v.nome}</strong>}
                      <span>Canal: {v.canal}{v.min && ` · ${v.min} min`}</span>
                    </figcaption>
                    <Visto id={v.id} rotulo={v.nome ?? v.canal} />
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
