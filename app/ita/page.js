import { Treinos } from "@/components/Treinos";
import Link from "next/link";
import { Mapa } from "@/components/Mapa";
import { Pico } from "@/components/Pico";
import { cartas } from "@/data/cartas";
import { materias } from "@/data/materias";
import { aulas } from "@/data/aulas";
import { resolucoes } from "@/data/resolucoes";

export const metadata = {
  title: { absolute: "Carta ITA–IME: aulas grátis e resoluções" },
  description: "Aulas gratuitas do YouTube organizadas por matéria e resoluções de provas do ITA e do IME.",
};

export default function Inicio() {
  const nome = (slug) => materias.find((m) => m.slug === slug).nome;

  return (
    <div className="folha">
    <div className="moldura">
    <div className="carta">
      <section className="abertura" aria-labelledby="titulo">
        <Mapa />
        <div className="cartela">
          <h1 id="titulo">Aulas grátis para ITA e IME, matéria por matéria</h1>
          <p>Escolha um pico no mapa. As aulas são vídeos do YouTube, no player oficial.</p>
          <div className="acoes">
            <Link href="/aulas" className="botao">Ver as aulas grátis</Link>
            <Link href="/resolucoes" className="botao secundario">Ver as resoluções</Link>
          </div>
        </div>
      </section>

    <div className="trilha">
      <section className="parada" aria-labelledby="t-aulas">
        <div className="quadro">
        <h2 id="t-aulas">Aulas por matéria</h2>
        <p>Gratuitas, no player oficial do YouTube.</p>
        <ul className="indice">
          {materias.map((m) => (
            <li key={m.slug}>
              <Link href={`/aulas/${m.slug}`}><Pico />{m.nome}</Link>
              <span>{aulas[m.slug].length} tópicos</span>
            </li>
          ))}
          <li>
            <Link href="/aulas/auloes"><Pico />Aulões</Link>
            <span>2 horas ou mais</span>
          </li>
        </ul>
        <p>Diga o dia da prova e quantas horas você tem: o site divide as aulas pelas semanas.</p>
        <p className="acoes"><Link href="/aulas/plano" className="botao">Montar meu plano de estudos</Link><Link href="/aulas/diagnostico" className="botao secundario">Fazer o diagnóstico</Link></p>
        </div>
      </section>

      <section className="parada" aria-labelledby="t-provas">
        <div className="quadro">
        <h2 id="t-provas">Provas antigas</h2>
        <p>Provas e gabaritos oficiais do ITA e do IME. No simulado, o relógio marca o tempo da prova e o gabarito só aparece no fim.</p>
        <div className="acoes">
          <Link href="/simulado" className="botao">Fazer um simulado</Link>
          <Link href="/provas" className="botao secundario">Ver as provas</Link>
        </div>
        </div>
      </section>

      <section className="parada" aria-labelledby="t-treinos">
        <div className="quadro">
        <h2 id="t-treinos">Treinos</h2>
        <Treinos carta={cartas.ita} />
        </div>
      </section>

      <section className="parada" aria-labelledby="t-revisao">
        <div className="quadro">
        <h2 id="t-revisao">Revisão</h2>
        <p>Flashcards que voltam no dia certo para você não esquecer, e um caderno que faz o mesmo com os seus erros.</p>
        <div className="acoes">
          <Link href="/aulas/fichas" className="botao secundario">Flashcards</Link>
          <Link href="/aulas/erros" className="botao secundario">Caderno de erros</Link>
          <Link href="/aulas/formulas" className="botao secundario">Fórmulas</Link>
          <Link href="/aulas/formulas/graficos" className="botao secundario">Gráficos de funções</Link>
          <Link href="/aulas/formulas/simulacoes" className="botao secundario">Simulações de Física</Link>
        </div>
        </div>
      </section>

      <section className="parada" aria-labelledby="t-res">
        <div className="quadro">
        <h2 id="t-res">Resoluções de prova</h2>
        <p>Escritas passo a passo. Na prova inteira, você marca a alternativa e vê a sua nota.</p>
        <ul className="indice">
          <li><strong><Link href="/resolucoes/ita-2027">ITA 2027, 1ª fase: as 48 questões</Link></strong><span>publicada</span></li>
          <li><strong><Link href="/resolucoes/ita-2026">ITA 2026, 1ª fase: as 48 questões</Link></strong><span>publicada</span></li>
          <li><strong><Link href="/resolucoes/ita-2025">ITA 2025, 1ª fase: as 48 questões</Link></strong><span>publicada</span></li>
          <li><strong><Link href="/resolucoes/ime-2025-2026">IME 2025-2026, 1ª fase: as 40 questões</Link></strong><span>publicada</span></li>
          <li><strong><Link href="/resolucoes/ime-2024-2025">IME 2024-2025, 1ª fase: as 40 questões</Link></strong><span>publicada</span></li>
          {resolucoes.map((r) => (
            <li key={r.id}>
              <strong>{r.vestibular} {r.ano}, {r.fase}: {nome(r.materia)}, {r.questao}</strong>
              <span>{r.publicada ? "publicada" : "em conferência"}</span>
            </li>
          ))}
        </ul>
        <p className="acoes"><Link href="/resolucoes/ita-2027" className="botao">Responder o ITA 2027</Link><Link href="/resolucoes/por-assunto" className="botao secundario">O que caiu, por assunto</Link></p>
        </div>
      </section>
    </div>
    </div>
    </div>
    </div>
  );
}
