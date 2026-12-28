import { Treinos } from "@/components/Treinos";
import Link from "next/link";
import { enem } from "@/data/exames";
import { Estacao } from "@/components/Estacao";
import { Linhas } from "@/components/Rota";
import { linhas, linhaDe } from "@/components/linhas";
import { Troca } from "@/components/Troca";
import { Materias } from "@/components/Materias";
import { cidade } from "@/components/relevos";

export function Enem({ carta }) {
  const nome = (slug) => carta.materias.find((m) => m.slug === slug).nome;
  return (
    <>
      <section className="centro" aria-labelledby="titulo">
        <div className="planta" aria-hidden="true" style={cidade}><Linhas /></div>
        <div className="sinal">
          <h1 id="titulo">Aulas grátis para o Enem</h1>
          <p>Uma linha para cada dia de prova. Cada estação é uma matéria: escolha onde descer.</p>
          <div className="acoes">
            <Link href="/enem/aulas" className="botao">Ver as aulas grátis</Link>
            <Link href="/enem/provas" className="botao secundario">Ver as provas</Link>
          </div>
        </div>
        <div className="paradas">
          {linhas.map((l) => {
            const m = carta.materias.find((x) => x.slug === l.paradas[0]);
            return <span key={l.id} className="dia" data-linha={l.id} style={{ "--x": m.x, "--y": m.y - 78 }} aria-hidden="true">{l.nome}</span>;
          })}
          <Materias>
            {carta.materias.map((m) => (
              <li key={m.slug} style={{ "--x": m.x, "--y": m.y, "--i": linhaDe(m.slug).paradas.indexOf(m.slug) }}>
                <Link href={`/enem/aulas/${m.slug}`}><Troca nome={`enem-${m.slug}`}><Estacao materia={m.slug} /></Troca>{m.nome}</Link>
              </li>
            ))}
          </Materias>
        </div>
      </section>

      <section className="dias" aria-labelledby="t-dias">
        <h2 id="t-dias">O que cai em cada domingo</h2>
        {enem.dias.map((d) => (
          <div key={d.id} className="percurso-do-dia" data-linha={d.id}>
            <h3><span className="dia" data-linha={d.id}>{d.nome}</span>{d.horas} de prova</h3>
            <p>{d.partes.slice(0, -1).join(", ")} e {d.partes.at(-1)}.</p>
            <ul>
              {linhas.find((l) => l.id === d.id).paradas.map((s) => <li key={s}><Link href={`/enem/aulas/${s}`}>{nome(s)}</Link></li>)}
            </ul>
          </div>
        ))}
        <p className="fonte">Como foi em 2026. Confira sempre o edital do ano no <a href={enem.acervo}>site do Inep</a>.</p>
      </section>

      <section className="dupla">
        <div>
          <h2>Plano de estudos</h2>
          <p>Diga o dia da prova e quantas horas você tem. O site divide as aulas pelas semanas.</p>
          <p className="acoes"><Link href="/enem/aulas/plano" className="botao secundario">Montar o plano</Link><Link href="/enem/aulas/diagnostico" className="botao secundario">Fazer o diagnóstico</Link></p>
        </div>
        <div>
          <h2>Redação</h2>
          <p>Os temas do Enem desde 2010. Escreva, dê a sua nota nas cinco competências e acompanhe a evolução.</p>
          <p className="acoes"><Link href="/enem/aulas/treino-de-redacao" className="botao secundario">Treinar redação</Link></p>
        </div>
        <div>
          <h2>Provas antigas</h2>
          <p>O Inep publica os cadernos e os gabaritos oficiais de cada edição.</p>
          <p className="acoes"><Link href="/enem/provas" className="botao secundario">Ver as provas</Link><Link href="/enem/simulado" className="botao secundario">Fazer um simulado</Link></p>
        </div>
        <div>
          <h2>Aulões</h2>
          <p>Aulas de 2 horas ou mais, para revisar a matéria quase toda de uma vez.</p>
          <p className="acoes"><Link href="/enem/aulas/auloes" className="botao secundario">Ver os aulões</Link></p>
        </div>
        <div>
          <h2>Revisão</h2>
          <p>Flashcards que voltam no dia certo para você não esquecer, e um caderno que faz o mesmo com os seus erros.</p>
          <p className="acoes"><Link href="/enem/aulas/fichas" className="botao secundario">Flashcards</Link><Link href="/enem/aulas/erros" className="botao secundario">Caderno de erros</Link></p>
        </div>
        <div>
          <h2>Treinos</h2>
          <Treinos carta={carta} />
        </div>
        <div>
          <h2>Consulta rápida</h2>
          <p>As fórmulas por assunto, a História em ordem e desenhos que mudam quando você mexe nos valores.</p>
          <p className="acoes"><Link href="/enem/aulas/formulas" className="botao secundario">Fórmulas</Link><Link href="/enem/aulas/formulas/tabela-periodica" className="botao secundario">Tabela periódica</Link><Link href="/enem/aulas/linha-do-tempo" className="botao secundario">Linha do tempo</Link><Link href="/enem/aulas/formulas/graficos" className="botao secundario">Gráficos de funções</Link><Link href="/enem/aulas/formulas/simulacoes" className="botao secundario">Simulações de Física</Link></p>
        </div>
        <div>
          <h2>Relógio de estudo</h2>
          <p>Marque o tempo de cada matéria e veja quanto estudou na semana.</p>
          <p className="acoes"><Link href="/enem/aulas/estudo" className="botao secundario">Abrir o relógio</Link></p>
        </div>
      </section>
    </>
  );
}
