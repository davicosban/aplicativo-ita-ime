"use client";
import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";

const liso = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const agrupar = (indice) => {
  const m = new Map();
  for (const t of indice) m.set(t.materia, [...(m.get(t.materia) ?? []), t]);
  return [...m];
};

// uma letra trocada, sobrando, faltando ou fora de ordem
function parecidas(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  let j = 0;
  while (j < Math.min(a.length, b.length) - i && a.at(-1 - j) === b.at(-1 - j)) j++;
  const x = a.slice(i, a.length - j), y = b.slice(i, b.length - j);
  return (x.length <= 1 && y.length <= 1) || (x.length === 2 && y.length === 2 && x[0] === y[1] && x[1] === y[0]);
}

function procurar(indice, palavras, serve) {
  const tem = (t) => palavras.every((p) => serve(t, p));
  return indice
    .map((t) => ({ ...t, doTopico: tem(t.busca), batem: t.aulas.filter((a) => tem(`${t.busca} ${a.busca}`)) }))
    .filter((t) => t.doTopico || t.batem.length)
    .sort((a, b) => b.doTopico - a.doTopico);
}
// siglas e outro jeito de escrever: valem a palavra inteira ou o nome por extenso
const siglas = { otica: "optica", pa: "progressao aritmetica", pg: "progressao geometrica", mhs: "harmonico", mcu: "circular", mru: "cinematica", mruv: "cinematica" };
const exato = (t, p) => (Object.hasOwn(siglas, p) ? t.includes(siglas[p]) || t.split(/[^a-z0-9]+/).includes(p) : t.includes(p));
const quase = (t, p) => t.includes(p) || (p.length > 4 && t.split(/[^a-z0-9]+/).some((q) => q.length > 3 && parecidas(p, q)));

export function Busca({ indice }) {
  const [texto, setTexto] = useState("");
  const [tudo, setTudo] = useState(false);
  // o texto fica no endereço: voltar de uma aula reabre a mesma busca
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("q");
    if (q) setTexto(q.slice(0, 80));
  }, []);
  const mudar = (novo) => {
    setTexto(novo);
    setTudo(false);
    history.replaceState(history.state, "", novo.trim() ? `?q=${encodeURIComponent(novo.trim())}` : location.pathname);
  };

  const pronto = useMemo(() => indice.map((t) => ({ ...t, busca: liso(`${t.titulo} ${t.materia} ${t.topico ?? ""}`), aulas: t.aulas.map(([id, nome]) => ({ id, nome, busca: liso(nome) })) })), [indice]);
  const procurado = useDeferredValue(texto);
  const vazia = procurado.trim().length < 2;
  const { achados, aproximado } = useMemo(() => {
    const todas = liso(procurado).split(/\s+/).filter(Boolean);
    // "questão 21 do ITA 2027": o "do" não precisa estar no título
    const palavras = todas.length > 1 ? todas.filter((p) => !/^(d?[aeo]s?|em|n[ao]s?)$/.test(p)) : todas;
    if (vazia) return { achados: [] };
    const certos = procurar(pronto, palavras, exato);
    return certos.length ? { achados: certos } : { achados: procurar(pronto, palavras, quase), aproximado: true };
  }, [pronto, procurado, vazia]);

  // topico: só as questões de prova têm; vão no fim, em letra menor, porque são centenas
  const paginas = achados.filter((t) => !t.topico), questoes = achados.filter((t) => t.topico);
  const visiveis = tudo ? questoes : questoes.slice(0, 8);

  return (
    <>
      <label className="campo">
        {indice.some((t) => t.topico) ? "Tópico, aula, canal ou questão de prova" : "Tópico, aula ou canal"}
        <input type="search" value={texto} onChange={(e) => mudar(e.target.value)} placeholder="gravitação" maxLength={80} autoFocus />
      </label>
      <p role="status">
        {vazia ? "" : achados.length ? `${aproximado ? `Nada com “${procurado.trim()}”. O mais parecido: ` : ""}${achados.length} ${achados.length > 1 ? "resultados" : "resultado"}` : "Nada encontrado. Tente outra palavra."}
      </p>
      {/* antes de digitar, a página já serve de sumário */}
      {vazia && (
        <div className="sumario">
          {agrupar(indice.filter((t) => !t.extra)).map(([materia, topicos]) => (
            <section key={materia}>
              <h2>{materia}</h2>
              <ul>{topicos.map((t) => <li key={t.href}><Link href={t.href}>{t.titulo}</Link></li>)}</ul>
            </section>
          ))}
        </div>
      )}
      {paginas.length > 0 && <ul className="indice">
        {paginas.map((t) => (
          <li key={t.href}>
            <Link href={t.href}>{t.titulo}</Link>
            <span>{t.materia}</span>
            {!t.doTopico && (
              <ul className="achados">
                {t.batem.slice(0, 3).map((a) => <li key={a.id}><Link href={`${t.href.split("#")[0]}#v-${a.id}`}>{a.nome}</Link></li>)}
                {t.batem.length > 3 && <li><Link href={t.href}>e mais {t.batem.length - 3}</Link></li>}
              </ul>
            )}
          </li>
        ))}
      </ul>}
      {questoes.length > 0 && (
        <section className="questoes-achadas" aria-labelledby="t-questoes">
          <h2 id="t-questoes">Questões de prova resolvidas</h2>
          <ul>{visiveis.map((t) => <li key={t.href}><Link href={t.href} prefetch={false}>{t.titulo}</Link> <span>{t.materia}, {t.topico}</span></li>)}</ul>
          {questoes.length > visiveis.length && <p className="acoes"><button type="button" className="botao secundario" onClick={() => setTudo(true)}>Mostrar as {questoes.length}</button></p>}
        </section>
      )}
    </>
  );
}
