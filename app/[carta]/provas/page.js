import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Feitas } from "@/components/Feitas";
import { cartas } from "@/data/cartas";
import { enem, fuvest, militares } from "@/data/exames";
import { simulados } from "@/data/simulados";

export const metadata = { title: "Provas antigas" };

const site = (href) => new URL(href).hostname.replace("www.", "");

// os PDFs que o simulado já conhece, mais a página oficial de cada edição
function edicoes(anos, paginas = []) {
  return [...new Set([...anos, ...paginas].map((a) => a.ano))].sort((a, b) => b - a).map((ano) => {
    const { provas = [], gabaritos = [] } = anos.find((a) => a.ano === ano) ?? {};
    const pagina = paginas.find((p) => p.ano === ano);
    return {
      ano,
      provas: [...provas.filter((p) => p.arquivo), ...(pagina ? [{ nome: `Tudo de ${ano}`, arquivo: pagina.href }] : [])],
      gabaritos,
    };
  });
}

export default async function Pagina({ params }) {
  const carta = cartas[(await params).carta];
  const porAno = { fuvest, enem }[carta.id];
  const secoes = porAno
    ? [{ id: carta.id, nome: carta.nome, acervo: porAno.acervo, rotulo: "Edições anteriores", anos: edicoes(simulados[carta.id][carta.nome].anos, porAno.anos) }]
    : militares.map((e) => ({ id: e.id, nome: e.nome, nota: e.inteiro, acervo: e.provas, rotulo: `Página de provas da ${e.nome}`, anos: edicoes(simulados.militares[e.nome].anos).filter((a) => a.provas.length || a.gabaritos.length) }));
  return (
    <>
      <Cena tipo="anos" destaque={[...new Set(secoes.flatMap((s) => s.anos.map((a) => a.ano)))].sort((a, b) => b - a).slice(0, 10)} titulo="Provas antigas">
        <p>{{ fuvest: "Direto do acervo da Fuvest.", enem: "Direto do site do Inep." }[carta.id] ?? "Direto do site de cada escola."}</p>
      </Cena>
      <div className="pagina">
        <div className="barra">
          {secoes.length > 1 && <ul className="niveis">{secoes.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.nome}</a></li>)}</ul>}
          <Link href={`${carta.base}/simulado`} className="botao">Fazer um simulado com relógio</Link>
        </div>
        {secoes.map((s) => (
          <section key={s.id} id={s.id} className="aula">
            <h2>{s.nome}</h2>
            {s.nota && <p>{s.nota}</p>}
            {s.anos.length > 0 && (
              <ul className="edicoes">
                {s.anos.map((a) => (
                  <li key={a.ano}>
                    <h3>{a.ano}</h3>
                    {[["Provas", a.provas], ["Gabaritos", a.gabaritos]].map(([rotulo, lista]) => lista.length ? (
                      <ul key={rotulo} aria-label={`${rotulo} de ${a.ano}`}>
                        {lista.map((p) => <li key={p.arquivo}><a href={p.arquivo}>{p.nome}</a></li>)}
                      </ul>
                    ) : rotulo === "Provas" && <p key={rotulo}><a href={s.acervo}>Prova na página oficial</a></p>)}
                    {simulados[carta.id][s.nome]?.anos.some((x) => x.ano === a.ano) && <Link className="cronometrar" href={`${carta.base}/simulado#${encodeURIComponent(s.nome)}/${a.ano}`} aria-label={`Fazer com relógio: ${s.nome} ${a.ano}`}>Fazer com relógio</Link>}
                    <Feitas carta={carta.id} vest={s.nome} ano={a.ano} />
                  </li>
                ))}
              </ul>
            )}
            <p className="oficial"><a href={s.acervo}>{s.rotulo}</a> <small>{site(s.acervo)}</small></p>
          </section>
        ))}
      </div>
    </>
  );
}
