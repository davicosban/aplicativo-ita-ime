import Link from "next/link";
import { provas, site } from "@/data/provas";

export const metadata = { title: "Provas antigas" };

export default function Provas() {
  return (
    <div className="pagina">
      <h1>Provas antigas do ITA</h1>
      <p>Provas e gabaritos no site oficial do ITA, em PDF.</p>
      <p className="acoes">
        <Link href="/simulado" className="botao">Fazer um simulado com relógio</Link>
      </p>
      <ul className="indice">
        {provas.map((a) => (
          <li key={a.ano}>
            <h2>{a.ano}</h2>
            <span className="arquivos">
              {[...a.provas, ...a.gabaritos].map((p) => (
                <a key={p.arquivo} href={site + p.arquivo}>{p.nome}</a>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
