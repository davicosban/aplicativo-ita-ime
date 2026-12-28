import { Diagnostico } from "@/components/paginas/Diagnostico";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Diagnóstico" };

export default function Pagina() {
  return <Diagnostico carta={cartas.ita} />;
}
