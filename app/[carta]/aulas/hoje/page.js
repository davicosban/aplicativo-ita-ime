import { Hoje } from "@/components/paginas/Hoje";
import { cartas } from "@/data/cartas";

export const metadata = { title: "O que estudar hoje" };

export default async function Pagina({ params }) {
  return <Hoje carta={cartas[(await params).carta ?? "ita"]} />;
}
