import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ime2019 } from "@/data/ime2019";
import { provasIme, siteIme } from "@/data/provas";

export const metadata = { title: "Resolução IME 2018-2019, 1ª fase", description: "As 40 questões da 1ª fase do IME 2018-2019 resolvidas: Matemática, Física e Química." };

const { provas: [fase1], gabaritos: [gabarito] } = provasIme.find((p) => p.ano === "2018-2019");

export default function ResolucaoIme2019() {
  return (
    <ProvaInteira id="ime-2018-2019" titulo="Resolução IME 2018-2019" questoes={ime2019}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={siteIme + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={siteIme + gabarito.arquivo}>gabarito do IME</a>.
    </ProvaInteira>
  );
}
