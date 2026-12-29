import { baralhosDe } from "@/data/baralhos";
import { minhas } from "@/components/paginas/Fichas";
import { cartas } from "@/data/cartas";

export { default, generateMetadata } from "@/app/[carta]/aulas/fichas/[baralho]/page";
export const dynamicParams = false;
export const generateStaticParams = () => [...baralhosDe(cartas.ita), minhas].map((b) => ({ baralho: b.id }));
