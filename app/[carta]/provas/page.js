import { cartas } from "@/data/cartas";
import { enem, fuvest, militares } from "@/data/exames";
import Link from "next/link";
import { Faixa } from "@/components/Faixa";

export const metadata = { title: "Provas antigas" };

export default async function Pagina({ params }) {
  const carta = cartas[(await params).carta];
  const porAno = { fuvest, enem }[carta.id];
  const linhas = porAno
    ? [...porAno.anos.map((a) => ({ nome: `${carta.nome} ${a.ano}`, nota: "Provas e gabaritos", href: a.href })), { nome: "Acervo completo", nota: "Edições anteriores", href: porAno.acervo }]
    : militares.map((e) => ({ nome: e.nome, nota: e.inteiro, href: e.provas }));
  return (
    <>
      <Faixa carta={carta} titulo="Provas antigas">
        <p>{{ fuvest: "Direto do acervo da Fuvest.", enem: "Direto do site do Inep." }[carta.id] ?? "Direto do site de cada escola."}</p>
      </Faixa>
      <div className="pagina">
        <p><Link href={`${carta.base}/simulado`} className="botao">Fazer um simulado com relógio</Link></p>
        <ul className="indice">
          {linhas.map((l) => (
            <li key={l.href} className="linha">
              <a href={l.href}>{l.nome}</a>
              <p>{l.nota}</p>
              <span>{new URL(l.href).hostname.replace("www.", "")}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
