import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ime2025 } from "@/data/ime2025";
import { provasIme, siteIme } from "@/data/provas";

export const metadata = { title: "Resolução IME 2024-2025, 1ª fase", description: "As 40 questões da 1ª fase do IME 2024-2025 resolvidas: Matemática, Física e Química." };

const { provas: [fase1], gabaritos: [gabarito] } = provasIme.find((p) => p.ano === "2024-2025");

export default function ResolucaoIme2025() {
  return (
    <ProvaInteira id="ime-2024-2025" titulo="Resolução IME 2024-2025" questoes={ime2025}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={siteIme + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={siteIme + gabarito.arquivo}>gabarito final do IME</a>.
    </ProvaInteira>
  );
}
