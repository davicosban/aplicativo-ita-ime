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
  const lista = aulas[materia.slug];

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
              <li key={p.id}><a href={`#${p.id}`}>{p.titulo}</a></li>
            ))}
          </ul>
        </nav>
        {lista.map((p) => (
          <section key={p.id} id={p.id} className="aula">
            <h2>{p.titulo}</h2>
            <p>Canal: {p.canal}</p>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(p.id)}`}
              title={`${p.titulo}, ${p.canal}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </section>
        ))}
        </>
      )}
    </div>
  );
}
