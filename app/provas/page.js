import Link from "next/link";
import { provas, site, provasIme, siteIme } from "@/data/provas";

const vestibulares = [
  { id: "ita", nome: "ITA", site, anos: provas },
  { id: "ime", nome: "IME", site: siteIme, anos: provasIme },
];

export const metadata = { title: "Provas antigas" };

export default function Provas() {
  return (
    <div className="pagina">
      <h1>Provas antigas</h1>
      <p>Provas e gabaritos nos sites oficiais do ITA e do IME, em PDF.</p>
      <p className="acoes">
        <Link href="/simulado" className="botao">Fazer um simulado com relógio</Link>
      </p>
      <ul className="niveis">
        {vestibulares.map((v) => (
          <li key={v.id}><a href={`#${v.id}`}>{v.nome}</a></li>
        ))}
      </ul>
      {vestibulares.map((v) => (
        <section key={v.id} id={v.id} className="aula">
          <h2>{v.nome}</h2>
          <ul className="indice">
            {v.anos.map((a) => (
              <li key={a.ano}>
                <h3>{a.ano}</h3>
                <span className="arquivos">
                  {[...a.provas, ...a.gabaritos].map((p) => (
                    <a key={p.arquivo} href={v.site + p.arquivo}>{p.nome}</a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
