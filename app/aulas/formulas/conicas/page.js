import { Conicas } from "@/components/paginas/Conicas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Cônicas", description: "Elipse, hipérbole e parábola interativas: equação reduzida, focos, excentricidade e a propriedade das distâncias." };

export default function Pagina() {
  return <Conicas carta={cartas.ita} />;
}
