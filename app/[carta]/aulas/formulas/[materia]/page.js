import { FormulasDaMateria } from "@/components/paginas/Formulas";
import { cartas, novas } from "@/data/cartas";
import { descricaoDasFormulas, formulasDe } from "@/data/formulas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.flatMap((c) => formulasDe(c).map((m) => ({ carta: c.id, materia: m.slug })));

export async function generateMetadata({ params }) {
  const { carta = "ita", materia } = await params;
  return cartas[carta] ? descricaoDasFormulas(cartas[carta], materia) : {};
}

export default async function Pagina({ params }) {
  const { carta = "ita", materia } = await params;
  return <FormulasDaMateria carta={cartas[carta]} slug={materia} />;
}
