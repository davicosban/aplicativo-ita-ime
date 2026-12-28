import Link from "next/link";
import "../resolvida.css";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Cena } from "@/components/Cena";
import { AssuntosFracos, LinkQuestao, Sortear } from "@/components/ProvaResolvida";
import { materias } from "@/data/materias";
import { assuntosDasProvas, questoesResolvidas, resolvidasDoTopico } from "@/data/questoesresolvidas";
import { topicos } from "@/data/topicos";

const total = questoesResolvidas.reduce((n, p) => n + p.questoes.reduce((m, g) => m + g.questoes.length, 0), 0);
// "ITA de 2023 a 2027": as provas vêm da mais nova para a mais antiga e sem falhar ano
const faixas = ["ITA", "IME"].map((v) => questoesResolvidas.filter((p) => p.nome.startsWith(v)).map((p) => p.nome.slice(4))).map((anos, i) => `${["ITA", "IME"][i]} de ${anos.at(-1)} a ${anos[0]}`).join(" e ");

export const metadata = { title: "O que caiu, por assunto", description: `As ${total} questões resolvidas do ITA e do IME separadas por assunto, com as aulas de cada um.` };

const grupos = materias.map((m) => ({
  ...m,
  assuntos: topicos(m.slug)
    .map((t) => ({ slug: t.slug, titulo: t.titulo, provas: resolvidasDoTopico(m.slug, t.slug) }))
    .map((t) => ({ ...t, quantas: t.provas.reduce((n, p) => n + p.lista.length, 0) }))
    .filter((t) => t.quantas)
    .sort((a, b) => b.quantas - a.quantas),
})).filter((m) => m.assuntos.length);

export default function PorAssunto() {
  return (
    <>
      <Cena tipo="horas" destaque={String(total)} titulo="O que caiu, por assunto">
        <p>As questões que o site já resolveu, do assunto que mais apareceu ao que menos apareceu.</p>
      </Cena>
      <div className="pagina prova-resolvida">
        <AbasResolucoes aqui="/resolucoes/por-assunto" />
        <p className="aviso-prova">Contamos só a 1ª fase: {faixas}. Um assunto que não apareceu nelas ainda pode cair. Toque no número para ir à questão.</p>
        <AssuntosFracos {...assuntosDasProvas()} />
        <nav className="ir-materia" aria-label="Ir para a matéria">
          {grupos.map((m) => <a key={m.slug} href={`#${m.slug}`}>{m.nome}</a>)}
        </nav>
        {grupos.map((m) => (
          <section key={m.slug} id={m.slug}>
            <h2>{m.nome}</h2>
            <Sortear materia={m.slug} nome={m.nome} />
            <ol className="por-assunto">
              {m.assuntos.map((t) => (
                <li key={t.slug}>
                  <h3><Link href={`/aulas/${m.slug}/${t.slug}`}>{t.titulo}</Link> <small>{t.quantas === 1 ? "1 questão" : `${t.quantas} questões`}</small></h3>
                  <ul>
                    {t.provas.map((p) => (
                      <li key={p.id}><span>{p.nome.replace(/\d+-/, "")}</span><div className="numeros-soltos">{p.lista.map((q) => <LinkQuestao key={q.n} prova={p.id} n={q.n} rotulo={`Questão ${q.n} do ${p.nome}: ${q.assunto}`} />)}</div></li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
