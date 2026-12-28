import { Progresso } from "@/components/paginas/Progresso";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Meu progresso" };

export default function Pagina() {
  return <Progresso carta={cartas.ita} />;
}
