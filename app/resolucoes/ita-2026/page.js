import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ita2026 } from "@/data/ita2026";
import { provas, site } from "@/data/provas";

export const metadata = { title: "Resolução ITA 2026, 1ª fase", description: "As 48 questões da 1ª fase do ITA 2026 resolvidas: Matemática, Física, Química e Inglês." };

const { provas: [fase1], gabaritos: [gabarito] } = provas.find((p) => p.ano === 2026);

export default function ResolucaoIta2026() {
  return (
    <ProvaInteira id="ita-2026" titulo="Resolução ITA 2026" questoes={ita2026}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={site + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={site + gabarito.arquivo}>gabarito do ITA</a>.
    </ProvaInteira>
  );
}
