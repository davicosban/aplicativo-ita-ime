import "../resolvida.css";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Cena } from "@/components/Cena";
import { Erradas, TotalErradas } from "@/components/ProvaResolvida";
import { materias } from "@/data/materias";
import { questoesResolvidas } from "@/data/questoesresolvidas";

export const metadata = { title: "Questões que errei", description: "As questões de prova do ITA e do IME que você errou, juntas por matéria, para refazer sem ver a resposta." };

// só o nome do assunto de cada questão, na ordem da prova
const provas = questoesResolvidas.map(({ id, nome, questoes }) => ({ id, nome, assuntos: questoes.flatMap((g) => g.questoes.map((q) => q.assunto)) }));

export default function QuestoesErradas() {
  return (
    <>
      <Cena tipo="horas" destaque={<TotalErradas />} titulo="Questões que errei">
        <p>Tudo o que você errou nas provas resolvidas. Refaça: quando acertar, a questão sai daqui.</p>
      </Cena>
      <div className="pagina prova-resolvida">
        <AbasResolucoes aqui="/resolucoes/erradas" />
        <Erradas provas={provas} materias={materias.map((m) => [m.slug, m.nome])} />
      </div>
    </>
  );
}
