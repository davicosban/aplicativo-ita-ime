import { Plano } from "@/components/paginas/Plano";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Plano de estudos" };

export default function Pagina() {
  return <Plano carta={cartas.ita} />;
}
