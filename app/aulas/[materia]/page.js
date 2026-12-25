import Link from "next/link";
import { notFound } from "next/navigation";
import { materias } from "@/data/materias";
import { graus, topicos } from "@/data/topicos";
import { Progresso } from "@/components/Visto";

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

  return (
    <div className="pagina">
      <h1>{materia.nome}</h1>
      <p>Escolha um tópico.</p>
      <ul className="topicos">
        {topicos(materia.slug).map((t) => (
          <li key={t.slug}>
            <Link href={`/aulas/${materia.slug}/${t.slug}`}>
              <strong>{t.titulo}</strong>
              <span>
                {graus.filter((g) => [...t.playlists, ...t.videos].some((v) => v.grau === g.id)).map((g) => g.nome).join(" · ")}
              </span>
              <Progresso ids={[...t.videos, ...t.playlists].map((v) => v.id)} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
