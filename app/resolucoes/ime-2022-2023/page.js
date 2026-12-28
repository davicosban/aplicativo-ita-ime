import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { ProvaInteira } from "@/components/paginas/ProvaInteira";
import { ime2023 } from "@/data/ime2023";
import { provasIme, siteIme } from "@/data/provas";

export const metadata = { title: "Resolução IME 2022-2023, 1ª fase", description: "As 40 questões da 1ª fase do IME 2022-2023 resolvidas: Matemática, Física e Química." };

const { provas: [fase1], gabaritos: [gabarito] } = provasIme.find((p) => p.ano === "2022-2023");

export default function ResolucaoIme2023() {
  return (
    <ProvaInteira id="ime-2022-2023" titulo="Resolução IME 2022-2023" questoes={ime2023}>
      Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={siteIme + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={siteIme + gabarito.arquivo}>gabarito definitivo do IME</a>.
    </ProvaInteira>
  );
}
