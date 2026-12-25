import { Auloes } from "@/components/paginas/Auloes";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Aulões" };

export default function Pagina() {
  return <Auloes carta={cartas.ita} />;
}
