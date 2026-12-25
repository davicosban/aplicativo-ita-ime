import Link from "next/link";
import { notFound } from "next/navigation";
import { materias } from "@/data/materias";
import { aulas } from "@/data/aulas";

export const dynamicParams = false;
export const generateStaticParams = () => materias.map((m) => ({ materia: m.slug }));

const achar = async (params) => {
  const { materia } = await params;
  return materias.find((m) => m.slug === materia);
};

export async function generateMetadata({ params }) {
  return { title: (await achar(params))?.nome };
}

export default async function Materia({ params }) {
  const materia = await achar(params);
  if (!materia) notFound();
  const lista = aulas[materia.slug].map((p) => ({
    ...p,
    ancora: p.titulo.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  }));

  return (
    <div className="pagina">
      <h1>{materia.nome}</h1>
      {lista.length === 0 ? (
        <p className="vazio">
          As playlists de {materia.nome} ainda não foram escolhidas. <Link href="/aulas">Ver outras matérias</Link>.
        </p>
      ) : (
        <>
        <nav aria-label="Tópicos">
          <ul className="topicos">
            {lista.map((p) => (
              <li key={p.ancora}><a href={`#${p.ancora}`}>{p.titulo}</a></li>
            ))}
          </ul>
        </nav>
        {lista.map((p) => (
          <section key={p.ancora} id={p.ancora} className="aula">
            <h2>{p.titulo}</h2>
            <div className="videos">
              {p.playlists.map((v) => (
                <figure key={v.id}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(v.id)}`}
                    title={`${p.titulo}, ${v.canal}`}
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
        </>
      )}
    </div>
  );
}
