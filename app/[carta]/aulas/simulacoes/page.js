import { Simulacoes } from "@/components/paginas/Simulacoes";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Simulações", description: "Simulações de todas as matérias para mexer no navegador." };

export default async function Pagina({ params }) {
  return <Simulacoes carta={cartas[(await params).carta ?? "ita"]} />;
}
