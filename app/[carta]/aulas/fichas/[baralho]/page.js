import { FichasDoBaralho, minhas } from "@/components/paginas/Fichas";
import { baralhosDe } from "@/data/baralhos";
import { cartas, novas } from "@/data/cartas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.flatMap((c) => [...baralhosDe(c), minhas].map((b) => ({ carta: c.id, baralho: b.id })));

export async function generateMetadata({ params }) {
  const { carta = "ita", baralho } = await params;
  const b = cartas[carta] && [...baralhosDe(cartas[carta]), minhas].find((x) => x.id === baralho);
  return b ? { title: `Flashcards: ${b.nome}` } : {};
}

export default async function Pagina({ params }) {
  const { carta = "ita", baralho } = await params;
  return <FichasDoBaralho carta={cartas[carta]} slug={baralho} />;
}
