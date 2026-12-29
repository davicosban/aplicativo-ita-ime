import { cartas } from "@/data/cartas";

export { default, generateMetadata } from "@/app/[carta]/aulas/simulacoes/[materia]/page";
export const dynamicParams = false;
export const generateStaticParams = () => cartas.ita.materias.map((m) => ({ materia: m.slug }));
