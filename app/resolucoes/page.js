import "katex/dist/katex-swap.min.css";
import Link from "next/link";
import { resolucoes } from "@/data/resolucoes";
import { resolvidas } from "@/data/resolvidas";
import { Cena } from "@/components/Cena";
import { Formula } from "@/components/Formula";
import { ListaProvas } from "@/components/ProvaResolvida";
import { assuntosQueCairam } from "@/data/questoesresolvidas";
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
        <p>Responda a prova inteira aqui e abra a resolução de cada questão. As letras são as do gabarito oficial.</p>
      </Cena>
      <div className="pagina">
        <div className="provas-inteiras">
          {["ITA", "IME"].map((v) => <section key={v} aria-labelledby={`r-${v}`}><h2 id={`r-${v}`}>{v}, 1ª fase</h2><ListaProvas vest={v} /></section>)}
        </div>
        <section className="chamada-assunto">
          <h2>Só um assunto?</h2>
          <p>As mesmas questões, separadas por assunto. Estes são os que mais caíram:</p>
          <div className="mais-caiu">
            {["matematica", "fisica", "quimica"].map((s) => assuntosQueCairam().find((m) => m.slug === s)).map((m) => (
              <div key={m.slug}>
                <h3>{m.nome}</h3>
                <ul>{m.assuntos.slice(0, 4).map((t) => <li key={t.slug}><Link href={`/resolucoes/por-assunto/${m.slug}/${t.slug}`} prefetch={false}>{t.titulo}</Link><small>{t.quantas} questões</small></li>)}</ul>
              </div>
            ))}
          </div>
          <p className="acoes"><Link href="/resolucoes/por-assunto" className="botao">Ver todos os assuntos</Link><Link href="/resolucoes/lista" className="botao secundario">Montar uma lista sorteada</Link></p>
        </section>
        <h2 className="titulo-soltas">Questões soltas</h2>
        <ul className="cadernos">
          {resolucoes.map((r) => (
            <li key={r.id} data-aberta={(r.publicada && r.gratis) || undefined}>
              <h3><small>{r.questao.replace(/\s*\d+$/, "")}</small> {r.questao.match(/\d+$/)}</h3>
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
