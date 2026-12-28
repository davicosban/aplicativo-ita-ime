"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { aprendido, diasAte, errosValidos, limite, novoErro, paraRever, revisto } from "@/data/erros";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const nenhum = [];
export function useErros(carta) {
  const guardados = useGuardado("erros", nenhum);
  return useMemo(() => errosValidos(guardados).filter((e) => e.carta === carta), [guardados, carta]);
}
// lê na hora de gravar, para não perder o que outra aba do navegador anotou
const mudar = (f) => gravar("erros", f(errosValidos(lerGuardado("erros"))));
const mesmo = (a, b) => a.carta === b.carta && a.dia === b.dia;
const contar = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export function LinkErros({ carta, base, className = "botao secundario" }) {
  const erros = useErros(carta);
  const [agora, setAgora] = useState(0);
  useEffect(() => setAgora(Date.now()), []);
  const n = agora ? erros.filter((e) => paraRever(e, agora)).length : 0;
  return <Link href={`${base}/aulas/erros`} className={className}>{n ? `Rever ${contar(n, "erro", "erros")}` : "Caderno de erros"}</Link>;
}

export function Erros({ carta, base, materias }) {
  const erros = useErros(carta);
  const [agora, setAgora] = useState(0);
  const [aviso, setAviso] = useState("");
  const [materia, setMateria] = useState(materias[0].slug);
  const [topico, setTopico] = useState("");
  const [texto, setTexto] = useState("");
  const [origem, setOrigem] = useState("");
  const campo = useRef(null);
  const recado = useRef(null);
  // vindo da correção do simulado ou de uma prova resolvida, os campos chegam preenchidos
  useEffect(() => {
    const busca = new URLSearchParams(location.search), de = busca.get("origem");
    if (!de) return;
    const m = materias.find((x) => x.slug === busca.get("materia"));
    if (m) { setMateria(m.slug); setTopico(busca.get("topico") ?? ""); }
    setOrigem(de.slice(0, limite.origem));
  }, [materias]);
  // a página pode ficar aberta de um dia para o outro
  useEffect(() => {
    const ver = () => setAgora(Date.now());
    ver();
    document.addEventListener("visibilitychange", ver);
    return () => document.removeEventListener("visibilitychange", ver);
  }, []);

  const topicos = materias.find((m) => m.slug === materia).topicos;
  const escolhido = topicos.find((t) => t.slug === topico) ?? topicos[0];

  const anotar = (e) => {
    e.preventDefault();
    if (!texto.trim()) return campo.current.focus();
    mudar((l) => [...l, novoErro({ carta, materia, topico: escolhido.slug, texto: texto.trim(), origem: origem.trim() }, Date.now())]);
    setAgora(Date.now());
    setTexto("");
    setAviso("Anotado. A primeira revisão é amanhã.");
    campo.current.focus();
  };
  // o item muda de lugar: o foco vai para o recado, que diz o que aconteceu
  const responder = (erro, acertou) => {
    const novo = revisto(erro, acertou, Date.now());
    mudar((l) => l.map((e) => (mesmo(e, erro) ? novo : e)));
    setAviso(!acertou ? "Tudo bem, ele volta amanhã." : aprendido(novo) ? "Três revisões certas: este saiu da fila." : `Boa. Ele volta em ${contar(diasAte(novo, Date.now()), "dia", "dias")}.`);
    recado.current.focus();
  };
  const apagar = (erro) => {
    if (!confirm("Apagar esta anotação?")) return;
    mudar((l) => l.filter((e) => !mesmo(e, erro)));
    setAviso("Anotação apagada.");
    recado.current.focus();
  };

  const grupos = [
    { titulo: "Para rever hoje", itens: erros.filter((e) => paraRever(e, agora)), hoje: true },
    { titulo: "Nos próximos dias", itens: erros.filter((e) => !aprendido(e) && !paraRever(e, agora)) },
    { titulo: "Fora da fila", itens: erros.filter(aprendido) },
  ].filter((g) => g.itens.length);

  if (!agora) return <p role="status" className="espera">Abrindo o caderno…</p>;
  return (
    <>
      <form className="anotacao" onSubmit={anotar}>
        <label>Matéria
          <select value={materia} onChange={(e) => { setMateria(e.target.value); setTopico(""); }}>
            {materias.map((m) => <option key={m.slug} value={m.slug}>{m.nome}</option>)}
          </select>
        </label>
        <label>Tópico
          <select value={escolhido.slug} onChange={(e) => setTopico(e.target.value)}>
            {topicos.map((t) => <option key={t.slug} value={t.slug}>{t.titulo}</option>)}
          </select>
        </label>
        <label className="inteira">O que você errou, e o certo
          <textarea ref={campo} autoFocus={!!origem} rows={4} required maxLength={limite.texto} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Esqueci que o empuxo usa o volume submerso, não o volume todo." />
        </label>
        <label className="inteira">De onde veio (opcional)
          <input type="text" maxLength={limite.origem} value={origem} onChange={(e) => setOrigem(e.target.value)} placeholder="Questão 14 do simulado" />
        </label>
        <button type="submit" className="botao">Anotar</button>
      </form>
      <p ref={recado} tabIndex={-1} role="status" className="aviso">{aviso}</p>

      {!erros.length && (
        <div className="total">
          <strong>O caderno está vazio</strong>
          <p>Cada erro anotado volta para você rever em 1, 7 e 30 dias. Se errar de novo, a contagem recomeça.</p>
        </div>
      )}
      {grupos.map((g) => (
        <section key={g.titulo} className="parte">
          <h2>{g.titulo} <small>({g.itens.length})</small></h2>
          <ul className="erros">
            {g.itens.map((e) => {
              const m = materias.find((x) => x.slug === e.materia);
              const t = m?.topicos.find((x) => x.slug === e.topico);
              const dias = diasAte(e, agora);
              return (
                <li key={e.dia}>
                  <p className="texto">{e.texto}</p>
                  <p className="de">
                    {t ? <Link href={`${base}/aulas/${m.slug}/${t.slug}`}>{t.titulo}</Link> : m?.nome}
                    {e.origem && <span>{e.origem}</span>}
                    {!g.hoje && !aprendido(e) && <span>{dias === 1 ? "volta amanhã" : `volta em ${dias} dias`}</span>}
                  </p>
                  <div className="respostas">
                    {g.hoje && <button type="button" className="visto" onClick={() => responder(e, true)}>Acertei agora</button>}
                    {(g.hoje || aprendido(e)) && <button type="button" className="visto" onClick={() => responder(e, false)}>Errei de novo</button>}
                    <button type="button" className="visto apagar" aria-label={`Apagar: ${e.texto.slice(0, 60)}`} onClick={() => apagar(e)}>Apagar</button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
