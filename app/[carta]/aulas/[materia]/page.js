import { Materia } from "@/components/paginas/Materia";
import { cartas, novas } from "@/data/cartas";
import { daMateria } from "@/data/descricoes";

export const dynamicParams = false;
export const generateStaticParams = () => novas.flatMap((c) => c.materias.map((m) => ({ carta: c.id, materia: m.slug })));

export async function generateMetadata({ params }) {
  const { carta = "ita", materia } = await params;
  return daMateria(cartas[carta], cartas[carta]?.materias.find((m) => m.slug === materia)) ?? {};
}

export default async function Pagina({ params }) {
  const { carta = "ita", materia } = await params;
  return <Materia carta={cartas[carta]} slug={materia} />;
}
