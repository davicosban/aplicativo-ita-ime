import { cartas, novas } from "@/data/cartas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.map((c) => ({ carta: c.id }));

export async function generateMetadata({ params }) {
  const carta = cartas[(await params).carta];
  if (!carta) return {};
  return {
    title: { absolute: `Carta ${carta.nome}: aulas grátis por matéria`, template: `%s · Carta ${carta.nome}` },
    description: `Aulas gratuitas do YouTube organizadas por matéria. ${carta.resumo}.`,
  };
}

export default function Layout({ children }) {
  return children;
}
