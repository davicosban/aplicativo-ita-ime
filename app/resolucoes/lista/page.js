import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Cena } from "@/components/Cena";
import { MontarLista } from "@/components/Lista";
import { materias } from "@/data/materias";
import { assuntosDasProvas, questoesResolvidas } from "@/data/questoesresolvidas";

export const metadata = { title: "Montar uma lista de questões", description: "Escolha as matérias, o assunto e o tamanho, e receba uma lista sorteada de questões do ITA e do IME, com a resolução de cada uma." };

const assuntos = Object.fromEntries(questoesResolvidas.map((p) => [p.id, p.questoes.flatMap((g) => g.questoes.map((q) => q.assunto))]));

export default function Lista() {
  return (
    <>
      <Cena tipo="horas" destaque="?" titulo="Montar uma lista">
        <p>Escolha o que quer treinar. As questões são sorteadas das provas do ITA e do IME, uma por página.</p>
      </Cena>
      <div className="pagina prova-resolvida">
        <AbasResolucoes aqui="/resolucoes/lista" />
        <MontarLista assuntos={assuntos} {...assuntosDasProvas()} materias={materias.map((m) => [m.slug, m.nome])} />
      </div>
    </>
  );
}
