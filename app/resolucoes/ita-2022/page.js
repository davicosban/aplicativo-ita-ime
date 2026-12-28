import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ita2022 } from "@/data/ita2022";
import { provas, site } from "@/data/provas";

export const metadata = { title: "Resolução ITA 2022, 1ª fase", description: "As 70 questões da 1ª fase do ITA 2022 resolvidas: Física, Português, Inglês, Matemática e Química." };

const { provas: [fase1], gabaritos: [gabarito] } = provas.find((p) => p.ano === 2022);

export default function ResolucaoIta2022() {
  return (
    <ProvaInteira id="ita-2022" titulo="Resolução ITA 2022" questoes={ita2022}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={site + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={site + gabarito.arquivo}>gabarito do ITA</a>.
    </ProvaInteira>
  );
}
