import { Fichas } from "@/components/paginas/Fichas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Flashcards", description: "Flashcards com revisão espaçada: fórmulas, elementos, íons, conectivos, falsos cognatos e os que você criar." };

export default async function Pagina({ params }) {
  return <Fichas carta={cartas[(await params).carta ?? "ita"]} />;
}
