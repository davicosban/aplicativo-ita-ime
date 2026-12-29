import { Circulo } from "@/components/paginas/Circulo";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Círculo trigonométrico", description: "Círculo trigonométrico interativo: seno, cosseno e tangente de qualquer ângulo, em graus e radianos." };

export default async function Pagina({ params }) {
  return <Circulo carta={cartas[(await params).carta ?? "ita"]} />;
}
