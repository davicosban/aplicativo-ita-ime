import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ita2021 } from "@/data/ita2021";
import { provas, site } from "@/data/provas";

export const metadata = { title: "Resolução ITA 2021, 1ª fase", description: "As 70 questões da 1ª fase do ITA 2021 resolvidas: Física, Português, Inglês, Matemática e Química." };

const { provas: [fase1], gabaritos: [gabarito] } = provas.find((p) => p.ano === 2021);

export default function ResolucaoIta2021() {
  return (
    <ProvaInteira id="ita-2021" titulo="Resolução ITA 2021" questoes={ita2021}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={site + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={site + gabarito.arquivo}>gabarito do ITA</a>.
    </ProvaInteira>
  );
}
