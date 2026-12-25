import Link from "next/link";
import { notFound } from "next/navigation";
import { materias } from "@/data/materias";
import { graus, topicos } from "@/data/topicos";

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
    .map((g) => ({ ...g, videos: topico.playlists.filter((v) => v.grau === g.id) }))
    .filter((g) => g.videos.length);

  return (
    <div className="pagina">
      <p><Link href={`/aulas/${materia.slug}`}>← {materia.nome}</Link></p>
      <h1>{topico.titulo}</h1>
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
          <div className="videos">
            {g.videos.map((v) => (
              <figure key={v.id}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(v.id)}`}
                  title={`${topico.titulo}, ${v.canal}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
                <figcaption>
                  {v.nome && <strong>{v.nome}</strong>}
                  <span>Canal: {v.canal}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
