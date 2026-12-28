import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ime2026 } from "@/data/ime2026";
import { provasIme, siteIme } from "@/data/provas";

export const metadata = { title: "Resolução IME 2025-2026, 1ª fase", description: "As 40 questões da 1ª fase do IME 2025-2026 resolvidas: Matemática, Física e Química." };

const { provas: [fase1], gabaritos: [gabarito] } = provasIme.find((p) => p.ano === "2025-2026");

export default function ResolucaoIme2026() {
  return (
    <ProvaInteira id="ime-2025-2026" titulo="Resolução IME 2025-2026" questoes={ime2026}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={siteIme + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={siteIme + gabarito.arquivo}>gabarito final do IME</a>.
    </ProvaInteira>
  );
}
