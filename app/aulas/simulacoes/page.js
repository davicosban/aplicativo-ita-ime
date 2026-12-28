import { Simulacoes } from "@/components/paginas/Simulacoes";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Simulações", description: "Simulações de todas as matérias para mexer no navegador." };

export default function Pagina() {
  return <Simulacoes carta={cartas.ita} />;
}
