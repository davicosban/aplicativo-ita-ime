import { Simular } from "@/components/paginas/Simular";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Simulações de Física", description: "Lançamento oblíquo, lentes e espelhos: mude os valores e veja o desenho e a conta mudarem juntos." };

export default async function Pagina({ params }) {
  return <Simular carta={cartas[(await params).carta ?? "ita"]} />;
}
