import { Treinos } from "@/components/Treinos";
import Link from "next/link";
import { autoras, fuvest } from "@/data/exames";
import { Constelacao } from "@/components/Constelacao";
import { Troca } from "@/components/Troca";
import { Materias } from "@/components/Materias";
import { ceu } from "@/components/relevos";

export function Fuvest({ carta }) {
  return (
    <>
      <section className="planisferio" aria-labelledby="titulo" style={ceu}>
        <div className="chamada">
          <h1 id="titulo">Aulas grátis para a Fuvest</h1>
          <p>Cada constelação é uma matéria. Escolha uma e veja as aulas, da base à prova.</p>
          <div className="acoes">
            <Link href="/fuvest/aulas" className="botao">Ver as aulas grátis</Link>
            <Link href="/fuvest/provas" className="botao secundario">Ver as provas</Link>
          </div>
        </div>
        <div className="disco">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="99.5" />
            <circle className="graus" cx="100" cy="100" r="97.5" pathLength="360" />
            <circle cx="100" cy="100" r="95.5" />
          </svg>
          <Materias>
            {carta.materias.map((m, i) => (
              <li key={m.slug} style={{ left: `${m.x}%`, top: `${m.y}%`, "--i": i }}>
                <Link href={`/fuvest/aulas/${m.slug}`}><Troca nome={`fuvest-${m.slug}`}><Constelacao figura={m.slug} /></Troca>{m.nome}</Link>
              </li>
            ))}
          </Materias>
        </div>
      </section>

      <section className="obras" aria-labelledby="t-obras">
        <h2 id="t-obras">As nove obras obrigatórias</h2>
        <p>Resumo e análise de cada livro da <a href={fuvest.obras}>lista de 2028</a>.</p>
        <ol>
          {carta.topicos("literatura").map((t) => (
            <li key={t.slug}>
              <Link href={`/fuvest/aulas/literatura/${t.slug}`}>{t.titulo}</Link>
              <span>{autoras[t.titulo]}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="dupla">
        <div>
          <h2>Plano de estudos</h2>
          <p>Diga o dia da prova e quantas horas você tem. O site divide as aulas pelas semanas.</p>
          <p className="acoes"><Link href="/fuvest/aulas/plano" className="botao secundario">Montar o plano</Link><Link href="/fuvest/aulas/diagnostico" className="botao secundario">Fazer o diagnóstico</Link><Link href="/fuvest/aulas/estudo" className="botao secundario">Relógio de estudo</Link></p>
        </div>
        <div>
          <h2>Provas antigas</h2>
          <p>O acervo da Fuvest tem as provas e os gabaritos oficiais.</p>
          <p className="acoes"><Link href="/fuvest/provas" className="botao secundario">Ver as provas</Link><Link href="/fuvest/simulado" className="botao secundario">Fazer um simulado</Link></p>
        </div>
        <div>
          <h2>Aulões</h2>
          <p>Aulas de 2 horas ou mais, para revisar a matéria quase toda de uma vez.</p>
          <p className="acoes"><Link href="/fuvest/aulas/auloes" className="botao secundario">Ver os aulões</Link></p>
        </div>
        <div>
          <h2>Revisão</h2>
          <p>Flashcards que voltam no dia certo para você não esquecer, e um caderno que faz o mesmo com os seus erros.</p>
          <p className="acoes"><Link href="/fuvest/aulas/fichas" className="botao secundario">Flashcards</Link><Link href="/fuvest/aulas/erros" className="botao secundario">Caderno de erros</Link></p>
        </div>
        <div>
          <h2>Treinos</h2>
          <Treinos carta={carta} />
        </div>
        <div>
          <h2>Consulta rápida</h2>
          <p>As fórmulas por assunto, a História em ordem e desenhos que mudam quando você mexe nos valores.</p>
          <p className="acoes"><Link href="/fuvest/aulas/formulas" className="botao secundario">Fórmulas</Link><Link href="/fuvest/aulas/formulas/tabela-periodica" className="botao secundario">Tabela periódica</Link><Link href="/fuvest/aulas/linha-do-tempo" className="botao secundario">Linha do tempo</Link><Link href="/fuvest/aulas/formulas/graficos" className="botao secundario">Gráficos de funções</Link><Link href="/fuvest/aulas/formulas/simulacoes" className="botao secundario">Simulações de Física</Link></p>
        </div>
      </section>
    </>
  );
}
