import { Graficos } from "@/components/paginas/Graficos";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Gráficos de funções", description: "Escreva qualquer função e veja o gráfico, com zeros, máximos, mínimos e cruzamentos. Ou comece por uma pronta." };

export default async function Pagina({ params }) {
  return <Graficos carta={cartas[(await params).carta ?? "ita"]} />;
}
