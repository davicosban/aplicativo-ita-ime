import { Titulacao } from "@/components/paginas/Titulacao";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Curva de titulação", description: "Titulação de ácido forte ou fraco com base forte: pH a cada gota, ponto de equivalência e indicador." };

export default async function Pagina({ params }) {
  return <Titulacao carta={cartas[(await params).carta ?? "ita"]} />;
}
