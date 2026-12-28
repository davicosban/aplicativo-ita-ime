import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ita2019 } from "@/data/ita2019";
import { provas, site } from "@/data/provas";

export const metadata = { title: "Resolução ITA 2019, 1ª fase", description: "As 60 questões da 1ª fase do ITA 2019 resolvidas: Física, Português, Inglês, Matemática e Química." };

const { provas: [fase1], gabaritos: [gabarito] } = provas.find((p) => p.ano === 2019);

export default function ResolucaoIta2019() {
  return (
    <ProvaInteira id="ita-2019" titulo="Resolução ITA 2019" questoes={ita2019}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={site + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={site + gabarito.arquivo}>gabarito do ITA</a>.
    </ProvaInteira>
  );
}
