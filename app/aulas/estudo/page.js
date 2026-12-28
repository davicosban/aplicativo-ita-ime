import { Estudo } from "@/components/paginas/Estudo";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Relógio de estudo" };

export default function Pagina() {
  return <Estudo carta={cartas.ita} />;
}
