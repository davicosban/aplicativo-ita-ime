import { FormulasDaMateria } from "@/components/paginas/Formulas";
import { cartas } from "@/data/cartas";
import { descricaoDasFormulas, formulasDe } from "@/data/formulas";

const carta = cartas.ita;
export const dynamicParams = false;
export const generateStaticParams = () => formulasDe(carta).map((m) => ({ materia: m.slug }));

export async function generateMetadata({ params }) {
  return descricaoDasFormulas(carta, (await params).materia);
}

export default async function Pagina({ params }) {
  return <FormulasDaMateria carta={carta} slug={(await params).materia} />;
}
