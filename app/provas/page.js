import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { provas, site, provasIme, siteIme } from "@/data/provas";

const vestibulares = [
  { id: "ita", nome: "ITA", site, anos: provas },
  { id: "ime", nome: "IME", site: siteIme, anos: provasIme },
];

export const metadata = { title: "Provas antigas" };

export default function Provas() {
  return (
    <>
      <Faixa x={1390} y={1180} titulo="Provas antigas">
        <p>Provas e gabaritos em PDF, direto dos sites oficiais do ITA e do IME.</p>
      </Faixa>
      <div className="pagina">
        <div className="barra">
          <ul className="niveis">
            {vestibulares.map((v) => (
              <li key={v.id}><a href={`#${v.id}`}>{v.nome}</a></li>
            ))}
          </ul>
          <Link href="/simulado" className="botao">Fazer um simulado com relógio</Link>
        </div>
        {vestibulares.map((v) => (
          <section key={v.id} id={v.id} className="aula">
            <h2>{v.nome}</h2>
            <ul className="edicoes">
              {v.anos.map((a) => (
                <li key={a.ano}>
                  <h3>{a.ano}</h3>
                  {[["Provas", a.provas], ["Gabaritos", a.gabaritos]].map(([rotulo, lista]) => (
                    <ul key={rotulo} aria-label={`${rotulo} de ${a.ano}`}>
                      {lista.map((p) => (
                        <li key={p.arquivo}><a href={v.site + p.arquivo}>{p.nome}</a></li>
                      ))}
                    </ul>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
