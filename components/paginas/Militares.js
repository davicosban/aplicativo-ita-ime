import { Treinos } from "@/components/Treinos";
import Link from "next/link";
import { militares } from "@/data/exames";
import { Farol } from "@/components/Farol";
import { Rota, ordem } from "@/components/Rota";
import { Troca } from "@/components/Troca";
import { Materias } from "@/components/Materias";
import { mar } from "@/components/relevos";

export function Militares({ carta }) {
  return (
    <>
      <section className="porto" aria-labelledby="titulo">
        <div className="agua" aria-hidden="true" style={mar}><Rota carta="militares" /></div>
        <div className="terra">
          <h1 id="titulo">Aulas grátis para as provas militares</h1>
          <p>AFA, EFOMM, Escola Naval e EsPCEx. Escolha um farol: cada um é uma matéria.</p>
          <div className="acoes">
            <Link href="/militares/aulas" className="botao">Ver as aulas grátis</Link>
            <Link href="/militares/provas" className="botao secundario">Ver as provas</Link>
          </div>
        </div>
        <Materias className="farois">
          {carta.materias.map((m) => (
            <li key={m.slug} style={{ "--x": m.x, "--y": m.y, "--i": ordem.militares.indexOf(m.slug) }}>
              <Link href={`/militares/aulas/${m.slug}`}><Troca nome={`militares-${m.slug}`}><Farol /></Troca>{m.nome}</Link>
            </li>
          ))}
        </Materias>
      </section>

      <div className="diario">
        <section aria-labelledby="t-cai">
          <h2 id="t-cai">O que cai em cada prova</h2>
          <div>
            <table className="tabela">
              <thead>
                <tr>
                  <th scope="col">Matéria</th>
                  {militares.map((e) => <th key={e.id} scope="col">{e.nome}</th>)}
                </tr>
              </thead>
              <tbody>
                {carta.materias.map((m) => (
                  <tr key={m.slug}>
                    <th scope="row"><Link href={`/militares/aulas/${m.slug}`}>{m.nome}</Link></th>
                    {militares.map((e) => (
                      <td key={e.id}>
                        {e.materias.includes(m.slug)
                          ? <span className="cai"><span className="oculto">cai</span></span>
                          : <span className="sem"><span className="oculto">não cai</span></span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="fonte">As quatro também têm redação. Confira sempre no edital do ano.</p>
          </div>
        </section>

        <section aria-labelledby="t-plano">
          <h2 id="t-plano">Plano de estudos</h2>
          <div>
            <p>Diga o dia da prova e quantas horas você tem. O site divide as aulas pelas semanas.</p>
            <p className="acoes"><Link href="/militares/aulas/plano" className="botao">Montar o plano</Link><Link href="/militares/aulas/diagnostico" className="botao secundario">Fazer o diagnóstico</Link></p>
          </div>
        </section>

        <section aria-labelledby="t-provas">
          <h2 id="t-provas">Provas antigas</h2>
          <dl className="portos">
            {militares.map((e) => (
              <div key={e.id}>
                <dt><a href={e.provas}>{e.nome}</a></dt>
                <dd>{e.inteiro}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="t-auloes">
          <h2 id="t-auloes">Aulões</h2>
          <div>
            <p>Aulas de 2 horas ou mais, para revisar a matéria quase toda de uma vez.</p>
            <p className="acoes"><Link href="/militares/aulas/auloes" className="botao secundario">Ver os aulões</Link></p>
          </div>
        </section>

        <section aria-labelledby="t-revisao">
          <h2 id="t-revisao">Revisão</h2>
          <div>
            <p>Flashcards que voltam no dia certo para você não esquecer, e um caderno que faz o mesmo com os seus erros.</p>
            <p className="acoes"><Link href="/militares/aulas/fichas" className="botao secundario">Flashcards</Link><Link href="/militares/aulas/erros" className="botao secundario">Caderno de erros</Link></p>
          </div>
        </section>

        <section aria-labelledby="t-treinos">
          <h2 id="t-treinos">Treinos</h2>
          <div><Treinos carta={carta} /></div>
        </section>

        <section aria-labelledby="t-consulta">
          <h2 id="t-consulta">Consulta rápida</h2>
          <div>
            <p>As fórmulas por assunto, a História em ordem e desenhos que mudam quando você mexe nos valores.</p>
            <p className="acoes"><Link href="/militares/aulas/formulas" className="botao secundario">Fórmulas</Link><Link href="/militares/aulas/formulas/tabela-periodica" className="botao secundario">Tabela periódica</Link><Link href="/militares/aulas/linha-do-tempo" className="botao secundario">Linha do tempo</Link><Link href="/militares/aulas/formulas/graficos" className="botao secundario">Gráficos de funções</Link><Link href="/militares/aulas/formulas/simulacoes" className="botao secundario">Simulações de Física</Link></p>
          </div>
        </section>
      </div>
    </>
  );
}
