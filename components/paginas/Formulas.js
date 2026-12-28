import "katex/dist/katex-swap.min.css";
import "./formulas.css";
import Link from "next/link";
import { Atalhos } from "@/components/Atalhos";
import { notFound } from "next/navigation";
import { Cena } from "@/components/Cena";
import { Formula } from "@/components/Formula";
import { Seta } from "@/components/Seta";
import { Coberta, Treino } from "@/components/Treino";
import { temConicas } from "@/data/conicas";
import { formulasDe } from "@/data/formulas";

const capas = {
  todas: "e^{i\\pi} + 1 = 0",
  matematica: "x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}",
  fisica: "v^2 = v_0^2 + 2a\\,\\Delta s",
  quimica: "pV = nRT",
};

const extrasDe = (carta) => [
  ["Tabelas", [["Tabela periódica", "tabela-periodica"], ["Unidades e constantes", "unidades"]]],
  ["Simulações", [["Gráficos de funções", "graficos"], ["Círculo trigonométrico", "circulo-trigonometrico"], ...(temConicas(carta) ? [["Cônicas", "conicas"]] : []), ["Lançamento oblíquo", "simulacoes#lancamento"], ["Circuito com resistores", "simulacoes#circuito"], ["Transformações gasosas", "simulacoes#gases"], ["Ondas em cordas e tubos", "simulacoes#ondas"], ["Lentes e espelhos", "simulacoes#optica"], ["Curva de titulação", "titulacao"]]],
];

export function Formulas({ carta }) {
  const { base } = carta;
  return (
    <>
      <Cena tipo="papel" destaque={<Formula tex={capas.todas} />} titulo="Fórmulas" volta={<Link href={`${base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Separadas por assunto, com link para as aulas e versão para imprimir.</p>
      </Cena>
      <div className="pagina">
        <div className="sumario">
          {formulasDe(carta).map((m) => (
            <section key={m.slug}>
              <h2><Link href={`${base}/aulas/formulas/${m.slug}`}>{m.nome}</Link></h2>
              <ul>{m.temas.map((t) => <li key={t.id}><Link href={`${base}/aulas/formulas/${m.slug}#${t.id}`}>{t.titulo}</Link></li>)}</ul>
            </section>
          ))}
          {extrasDe(carta).map(([nome, links]) => (
            <section key={nome}>
              <h2>{nome}</h2>
              <ul>{links.map(([titulo, rota]) => <li key={rota}><Link href={`${base}/aulas/formulas/${rota}`}>{titulo}</Link></li>)}</ul>
            </section>
          ))}
        </div>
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
      <Cena
        tipo="papel"
        destaque={<Formula tex={capas[slug] ?? capas.todas} />}
        titulo={`Fórmulas de ${parte.nome}`}
        volta={<Link href={`${base}/aulas/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}
      />
      <div className="pagina formulario">
        <nav aria-label="Assuntos">
          <ul className="niveis">
            {parte.temas.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.titulo}</a></li>)}
          </ul>
        </nav>
        <Atalhos base={base} grupos={[
          ["Treinar", [["Flashcards das fórmulas", `/fichas/${slug}`], slug === "matematica" && ["Contas sem calculadora", "/treino-de-contas"], [`Problemas de ${parte.nome}`, `/treino-de-${slug}`]]],
          ["Consultar", [slug === "quimica" && ["Tabela periódica", "/formulas/tabela-periodica"], slug === "fisica" && ["Unidades e constantes", "/formulas/unidades"]]],
          ["Simular", [
            slug === "matematica" && ["Gráficos de funções", "/formulas/graficos"],
            slug === "matematica" && ["Círculo trigonométrico", "/formulas/circulo-trigonometrico"],
            slug === "matematica" && temConicas(carta) && ["Cônicas", "/formulas/conicas"],
            slug === "quimica" && ["Curva de titulação", "/formulas/titulacao"],
            slug === "fisica" && ["Simulações de Física", "/formulas/simulacoes"],
          ]],
        ]} />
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
