import { cartas } from "@/data/cartas";

export { default, generateMetadata } from "@/app/[carta]/aulas/[materia]/[topico]/page";
export const dynamicParams = false;
export const generateStaticParams = () =>
  cartas.ita.materias.flatMap((m) => cartas.ita.topicos(m.slug).map((t) => ({ materia: m.slug, topico: t.slug })));
