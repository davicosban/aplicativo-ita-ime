import { Legal } from "@/components/paginas/Legal";
import { cartas } from "@/data/cartas";
import { legal } from "@/data/legal";

export const metadata = { title: legal["direitos-autorais"].titulo };

export default function Pagina() {
  return <Legal carta={cartas.ita} doc="direitos-autorais" />;
}
