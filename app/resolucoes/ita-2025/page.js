import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ita2025 } from "@/data/ita2025";
import { provas, site } from "@/data/provas";

export const metadata = { title: "Resolução ITA 2025, 1ª fase", description: "As 48 questões da 1ª fase do ITA 2025 resolvidas: Matemática, Física, Química e Inglês." };

const { provas: [fase1], gabaritos: [gabarito] } = provas.find((p) => p.ano === 2025);

export default function ResolucaoIta2025() {
  return (
    <ProvaInteira id="ita-2025" titulo="Resolução ITA 2025" questoes={ita2025}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={site + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={site + gabarito.arquivo}>gabarito do ITA</a>.
    </ProvaInteira>
  );
}
