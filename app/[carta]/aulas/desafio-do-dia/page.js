import { Desafio } from "@/components/paginas/Contas";
import { cartas, novas } from "@/data/cartas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.map((c) => ({ carta: c.id }));
export const metadata = { title: "Desafio do dia", description: "Dez problemas curtos por dia, misturando as matérias de exatas e da natureza, iguais para todo mundo." };

export default async function Pagina({ params }) {
  return <Desafio carta={cartas[(await params).carta ?? "ita"]} />;
}
