import { Progresso } from "@/components/paginas/Progresso";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Meu progresso" };

export default async function Pagina({ params }) {
  return <Progresso carta={cartas[(await params).carta ?? "ita"]} />;
}
