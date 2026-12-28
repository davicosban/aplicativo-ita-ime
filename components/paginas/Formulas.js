import "katex/dist/katex-swap.min.css";
import "./formulas.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faixa } from "@/components/Faixa";
import { Formula } from "@/components/Formula";
import { Seta } from "@/components/Seta";
import { Coberta, Treino } from "@/components/Treino";
import { formulasDe } from "@/data/formulas";

export function Formulas({ carta }) {
  const { base } = carta;
  return (
    <>
      <Faixa carta={carta} x={1420} y={5100} titulo="Fórmulas" volta={<Link href={`${base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Separadas por assunto, com link para as aulas e versão para imprimir.</p>
      </Faixa>
      <div className="pagina">
        <div className="sumario">
          {formulasDe(carta).map((m) => (
            <section key={m.slug}>
              <h2><Link href={`${base}/aulas/formulas/${m.slug}`}>{m.nome}</Link></h2>
              <ul>{m.temas.map((t) => <li key={t.id}><Link href={`${base}/aulas/formulas/${m.slug}#${t.id}`}>{t.titulo}</Link></li>)}</ul>
            </section>
          ))}
        </div>
        <p className="acoes"><Link href={`${base}/aulas/formulas/tabela-periodica`} className="botao">Tabela periódica</Link><Link href={`${base}/aulas/formulas/unidades`} className="botao secundario">Unidades e constantes</Link><Link href={`${base}/aulas/formulas/graficos`} className="botao secundario">Gráficos de funções</Link><Link href={`${base}/aulas/formulas/simulacoes`} className="botao secundario">Simulações de Física</Link><Link href={`${base}/aulas/formulas/circulo-trigonometrico`} className="botao secundario">Círculo trigonométrico</Link><Link href={`${base}/aulas/formulas/titulacao`} className="botao secundario">Curva de titulação</Link></p>
      </div>
    </>
  );
}

export function FormulasDaMateria({ carta, slug }) {
  const { base } = carta;
  const parte = formulasDe(carta).find((m) => m.slug === slug);
  if (!parte) notFound();
  return (
    <>
      <Faixa
        carta={carta}
        materia={carta.materias.find((m) => m.slug === slug)}
        titulo={`Fórmulas de ${parte.nome}`}
        volta={<Link href={`${base}/aulas/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}
      />
      <div className="pagina formulario">
        <nav aria-label="Assuntos">
          <ul className="niveis">
            {parte.temas.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.titulo}</a></li>)}
          </ul>
        </nav>
        <p className="acoes">
          <Link href={`${base}/aulas/fichas/${slug}`} className="botao secundario">Estudar com fichas</Link>
          {slug === "matematica" && <Link href={`${base}/aulas/formulas/circulo-trigonometrico`} className="botao secundario">Círculo trigonométrico</Link>}
          {slug === "quimica" && <Link href={`${base}/aulas/formulas/tabela-periodica`} className="botao secundario">Tabela periódica</Link>}
          {slug === "quimica" && <Link href={`${base}/aulas/formulas/titulacao`} className="botao secundario">Curva de titulação</Link>}
          {slug === "matematica" && <Link href={`${base}/aulas/treino-de-contas`} className="botao secundario">Treino de contas</Link>}
          {slug === "matematica" && <Link href={`${base}/aulas/formulas/graficos`} className="botao secundario">Gráficos de funções</Link>}
          {slug === "fisica" && <Link href={`${base}/aulas/formulas/simulacoes`} className="botao secundario">Simulações de Física</Link>}
          {slug === "fisica" && <Link href={`${base}/aulas/formulas/unidades`} className="botao secundario">Unidades e constantes</Link>}
        </p>
        <Treino>
        {parte.temas.map((t) => (
          <section key={t.id} id={t.id}>
            <h2>{t.titulo}</h2>
            <p>Aulas: {t.topicos.map((x, i) => <span key={x.slug}>{i > 0 && ", "}<Link href={`${base}/aulas/${slug}/${x.slug}`}>{x.titulo}</Link></span>)}</p>
            <dl>
              {t.formulas.map((f) => (
                <div key={f.nome}>
                  <dt>{f.nome}</dt>
                  <dd><Coberta nome={f.nome}><Formula tex={f.tex} />{f.obs && <small>{f.obs}</small>}</Coberta></dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        </Treino>
      </div>
    </>
  );
}
