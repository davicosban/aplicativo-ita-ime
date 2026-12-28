import Link from "next/link";
import "../resolvida.css";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Cena } from "@/components/Cena";
import { AssuntosFracos, LinkQuestao, Sortear } from "@/components/ProvaResolvida";
import { assuntosDasProvas, assuntosQueCairam, questoesResolvidas } from "@/data/questoesresolvidas";

const total = questoesResolvidas.reduce((n, p) => n + p.questoes.reduce((m, g) => m + g.questoes.length, 0), 0);
// "ITA de 2023 a 2027": as provas vêm da mais nova para a mais antiga e sem falhar ano
const faixas = ["ITA", "IME"].map((v) => questoesResolvidas.filter((p) => p.nome.startsWith(v)).map((p) => p.nome.slice(4))).map((anos, i) => `${["ITA", "IME"][i]} de ${anos.at(-1)} a ${anos[0]}`).join(" e ");

export const metadata = { title: "O que caiu, por assunto", description: `As ${total} questões resolvidas do ITA e do IME separadas por assunto, com as aulas de cada um.` };

const grupos = assuntosQueCairam();

export default function PorAssunto() {
  return (
    <>
      <Cena tipo="horas" destaque={String(total)} titulo="O que caiu, por assunto">
        <p>As questões que o site já resolveu, do assunto que mais apareceu ao que menos apareceu.</p>
      </Cena>
      <div className="pagina prova-resolvida">
        <AbasResolucoes aqui="/resolucoes/por-assunto" />
        <p className="aviso-prova">Contamos só a 1ª fase: {faixas}. Um assunto que não apareceu nelas ainda pode cair. Toque no assunto para responder todas as questões dele, ou no número para ir a uma só.</p>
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
                  <h3><Link href={`/resolucoes/por-assunto/${m.slug}/${t.slug}`} prefetch={false}>{t.titulo}</Link> <small>{t.quantas === 1 ? "1 questão" : `${t.quantas} questões`}</small></h3>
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
