import { Graficos } from "@/components/paginas/Graficos";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Gráficos de funções", description: "Mexa nos coeficientes e veja a curva mudar: 1º e 2º grau, modular, exponencial, logarítmica e seno." };

export default function Pagina() {
  return <Graficos carta={cartas.ita} />;
}
