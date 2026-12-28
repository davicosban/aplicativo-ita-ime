import { cartas } from "@/data/cartas";
import { Militares } from "@/components/paginas/Militares";
import { Fuvest } from "@/components/paginas/Fuvest";
import { Enem } from "@/components/paginas/Enem";

const inicios = { militares: Militares, fuvest: Fuvest, enem: Enem };

export default async function Pagina({ params }) {
  const { carta } = await params;
  const Inicio = inicios[carta];
  return <Inicio carta={cartas[carta]} />;
}
