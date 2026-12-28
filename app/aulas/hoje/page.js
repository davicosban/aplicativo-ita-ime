import { Hoje } from "@/components/paginas/Hoje";
import { cartas } from "@/data/cartas";

export const metadata = { title: "O que estudar hoje" };

export default function Pagina() {
  return <Hoje carta={cartas.ita} />;
}
