import { Notas } from "@/components/paginas/Notas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Anotações" };

export default async function Pagina({ params }) {
  return <Notas carta={cartas[(await params).carta ?? "ita"]} />;
}
