import { Materia } from "@/components/paginas/Materia";
import { cartas, novas } from "@/data/cartas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.flatMap((c) => c.materias.map((m) => ({ carta: c.id, materia: m.slug })));

export async function generateMetadata({ params }) {
  const { carta, materia } = await params;
  return { title: cartas[carta]?.materias.find((m) => m.slug === materia)?.nome };
}

export default async function Pagina({ params }) {
  const { carta, materia } = await params;
  return <Materia carta={cartas[carta]} slug={materia} />;
}
