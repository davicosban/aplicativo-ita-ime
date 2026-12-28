import "./unidades.css";
import Link from "next/link";
import { Conversor } from "@/components/Conversor";
import { Imprimir } from "@/components/Imprimir";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";
import { constantes, prefixos } from "@/data/unidades";

const Potencia = ({ n }) => <>10<sup>{String(n).replace("-", "−")}</sup></>;
const Simbolo = ({ s }) => { const [a, i] = s.split("_"); return <><i>{a}</i>{i && <sub>{i}</sub>}</>; };
const Prova = ({ t }) => { const [a, e] = t.split("^"); return <>{a}{e && <sup>{e}</sup>}</>; };

export function Unidades({ carta }) {
  return (
    <>
      <Faixa carta={carta} materia={carta.materias.find((m) => m.slug === "fisica")} titulo="Unidades e constantes" volta={<Link href={`${carta.base}/aulas/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Converta unidades e confira as constantes de Física e Química.</p>
      </Faixa>
      <div className="pagina">
        <section className="parte" aria-labelledby="t-conversor">
          <h2 id="t-conversor">Conversor</h2>
          <Conversor />
        </section>
        <section className="parte" aria-labelledby="t-constantes">
          <h2 id="t-constantes">Constantes</h2>
          <p>Na prova, use o valor que o enunciado der. A última coluna traz o arredondamento mais comum.</p>
          <table className="constantes">
            <thead><tr><th scope="col">Constante</th><th scope="col">Símbolo</th><th scope="col">Valor</th><th scope="col">Em prova</th></tr></thead>
            <tbody>
              {constantes.map(([nome, s, n, e, u, prova]) => (
                <tr key={nome}>
                  <th scope="row">{nome}</th>
                  <td><Simbolo s={s} /></td>
                  <td>{n}{e !== 0 && <> · <Potencia n={e} /></>} {u}</td>
                  <td>{prova ? <Prova t={prova} /> : <span className="oculto">sem arredondamento comum</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fonte">Valores arredondados do <a href="https://physics.nist.gov/cuu/Constants/" target="_blank" rel="noopener">CODATA 2022</a>.</p>
        </section>
        <section className="parte" aria-labelledby="t-prefixos">
          <h2 id="t-prefixos">Prefixos</h2>
          <dl className="prefixos">
            {prefixos.map(([nome, s, n]) => <div key={nome}><dt>{nome} <b>{s}</b></dt><dd><Potencia n={n} /></dd></div>)}
          </dl>
        </section>
        <p className="acoes"><Link href={`${carta.base}/aulas/formulas/fisica`} className="botao secundario">Fórmulas de Física</Link><Link href={`${carta.base}/aulas/formulas/tabela-periodica`} className="botao secundario">Tabela periódica</Link> <Imprimir /></p>
      </div>
    </>
  );
}
