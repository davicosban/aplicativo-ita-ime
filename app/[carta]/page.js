import { cartas } from "@/data/cartas";
import { Militares } from "@/components/paginas/Militares";
import { Fuvest } from "@/components/paginas/Fuvest";

const inicios = { militares: Militares, fuvest: Fuvest };

export default async function Pagina({ params }) {
  const { carta } = await params;
  const Inicio = inicios[carta];
  return <Inicio carta={cartas[carta]} />;
}
