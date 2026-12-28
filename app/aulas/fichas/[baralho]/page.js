import { FichasDoBaralho, minhas } from "@/components/paginas/Fichas";
import { baralhosDe } from "@/data/baralhos";
import { cartas } from "@/data/cartas";

export const dynamicParams = false;
export const generateStaticParams = () => [...baralhosDe(cartas.ita), minhas].map((b) => ({ baralho: b.id }));

export async function generateMetadata({ params }) {
  const { baralho } = await params;
  const b = [...baralhosDe(cartas.ita), minhas].find((x) => x.id === baralho);
  return b ? { title: `Flashcards: ${b.nome}` } : {};
}

export default async function Pagina({ params }) {
  const { baralho } = await params;
  return <FichasDoBaralho carta={cartas.ita} slug={baralho} />;
}
