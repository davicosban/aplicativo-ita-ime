import { Simular } from "@/components/paginas/Simular";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Simulações de Física", description: "Lançamento oblíquo, lentes e espelhos: mude os valores e veja o desenho e a conta mudarem juntos." };

export default function Pagina() {
  return <Simular carta={cartas.ita} />;
}
