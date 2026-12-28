import "katex/dist/katex-swap.min.css";
import Link from "next/link";
import { resolucoes } from "@/data/resolucoes";
import { resolvidas } from "@/data/resolvidas";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Cena } from "@/components/Cena";
import { Formula } from "@/components/Formula";
import { materias } from "@/data/materias";

export const metadata = { title: "Resoluções" };

const nome = (slug) => materias.find((m) => m.slug === slug).nome;

// a ordem de toda resolução: equação base, dados, resposta
const passos = ["v^2 = v_0^2 + 2a\\,\\Delta s", "0 = 20^2 - 2\\cdot 5\\,\\Delta s", "\\Delta s = 40\\ \\text{m}"];

// caminhos de public/ precisam do prefixo do GitHub Pages
const arquivo = (u) => (u.startsWith("/") ? process.env.NEXT_PUBLIC_BASE + u : u);

export default function Resolucoes() {
  return (
    <>
      <Cena tipo="passos" destaque={passos.map((tex) => <Formula key={tex} tex={tex} />)} titulo="Resoluções de prova">
        <p>Cada resolução é conferida antes de ser publicada.</p>
      </Cena>
      <div className="pagina">
        <AbasResolucoes aqui="/resolucoes" />
        <ul className="cadernos">
          {resolucoes.map((r) => (
            <li key={r.id} data-aberta={(r.publicada && r.gratis) || undefined}>
              <h2><small>{r.questao.replace(/\s*\d+$/, "")}</small> {r.questao.match(/\d+$/)}</h2>
              <p><strong>{nome(r.materia)}</strong>{r.vestibular} {r.ano}, {r.fase}</p>
              {r.publicada && r.gratis ? (
                <p className="arquivos">
                  {resolvidas[r.id] && <Link href={`/resolucoes/${r.id}`}>Ler a resolução</Link>}
                  {r.pdf && <a href={arquivo(r.pdf)}>Abrir PDF</a>}
                  {r.video && <a href={arquivo(r.video)}>Ver vídeo</a>}
                </p>
              ) : (
                <p className="situacao">{r.publicada ? "paga, em breve" : "em conferência"}</p>
              )}
            </li>
          ))}
        </ul>
        <p className="acoes"><Link href="/provas" className="botao secundario">Ver as provas antigas</Link></p>
      </div>
    </>
  );
}
