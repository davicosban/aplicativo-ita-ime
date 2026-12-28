import { Circulo } from "@/components/paginas/Circulo";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Círculo trigonométrico", description: "Círculo trigonométrico interativo: seno, cosseno e tangente de qualquer ângulo, em graus e radianos." };

export default function Pagina() {
  return <Circulo carta={cartas.ita} />;
}
