import { Procura } from "@/components/paginas/Procura";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Busca" };

export default async function Pagina({ params }) {
  return <Procura carta={cartas[(await params).carta ?? "ita"]} />;
}
