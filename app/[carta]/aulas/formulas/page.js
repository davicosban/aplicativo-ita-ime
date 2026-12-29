import { Formulas } from "@/components/paginas/Formulas";
import { cartas } from "@/data/cartas";

export async function generateMetadata({ params }) {
  const c = cartas[(await params).carta];
  return c ? { title: "Fórmulas", description: `Fórmulas de Matemática, Física e Química da carta ${c.nome}, com link para as aulas de cada assunto.` } : {};
}

export default async function Pagina({ params }) {
  return <Formulas carta={cartas[(await params).carta ?? "ita"]} />;
}
