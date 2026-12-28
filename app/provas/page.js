import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Feitas } from "@/components/Feitas";
import { simulados } from "@/data/simulados";
import { provaResolvida } from "@/data/provasresolvidas";
import { provas, site, provasIme, siteIme } from "@/data/provas";

const vestibulares = [
  { id: "ita", nome: "ITA", site, anos: provas },
  { id: "ime", nome: "IME", site: siteIme, anos: provasIme },
];

export const metadata = { title: "Provas antigas" };

export default function Provas() {
  return (
    <>
      <Cena tipo="anos" destaque={[...new Set([...provas, ...provasIme].map((a) => a.ano))].sort((a, b) => b - a).slice(0, 10)} titulo="Provas antigas">
        <p>Provas e gabaritos em PDF, direto dos sites oficiais do ITA e do IME.</p>
      </Cena>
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
                  <p className="cronometrar">
                    {simulados.ita[v.nome].anos.some((s) => s.ano === a.ano) && <Link href={`/simulado#${v.nome}/${a.ano}`} aria-label={`Fazer com relógio: ${v.nome} ${a.ano}`}>Fazer com relógio</Link>}
                    {provaResolvida(v.nome, a.ano) && <Link href={`/resolucoes/${provaResolvida(v.nome, a.ano).id}`} aria-label={`Ver a resolução: ${v.nome} ${a.ano}, 1ª fase`}>Ver a resolução</Link>}
                  </p>
                  <Feitas carta="ita" vest={v.nome} ano={a.ano} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
