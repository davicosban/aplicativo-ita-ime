import { formulasDe } from "@/data/formulas";
import { cartas } from "@/data/cartas";

export { default, generateMetadata } from "@/app/[carta]/aulas/formulas/[materia]/page";
export const dynamicParams = false;
export const generateStaticParams = () => formulasDe(cartas.ita).map((m) => ({ materia: m.slug }));
