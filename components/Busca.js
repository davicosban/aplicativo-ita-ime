"use client";
import Link from "next/link";
import { useState } from "react";

const liso = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const agrupar = (indice) => {
  const m = new Map();
  for (const t of indice) m.set(t.materia, [...(m.get(t.materia) ?? []), t]);
  return [...m];
};

export function Busca({ indice }) {
  const [texto, setTexto] = useState("");
  const palavras = liso(texto).split(/\s+/).filter(Boolean);
  const tem = (t) => palavras.every((p) => liso(t).includes(p));
  const vazia = texto.trim().length < 2;
  const achados = vazia ? [] : indice
    .map((t) => ({ ...t, doTopico: tem(`${t.titulo} ${t.materia}`), batem: t.aulas.filter((a) => tem(`${t.titulo} ${a}`)) }))
    .filter((t) => t.doTopico || t.batem.length)
    .sort((a, b) => b.doTopico - a.doTopico);

  return (
    <>
      <label className="campo">
        Tópico, aula ou canal
        <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="gravitação" autoFocus />
      </label>
      <p role="status">
        {vazia ? "" : achados.length ? `${achados.length} ${achados.length > 1 ? "tópicos" : "tópico"}` : "Nada encontrado. Tente outra palavra."}
      </p>
      {/* antes de digitar, a página já serve de sumário */}
      {vazia && (
        <div className="sumario">
          {agrupar(indice).map(([materia, topicos]) => (
            <section key={materia}>
              <h2>{materia}</h2>
              <ul>{topicos.map((t) => <li key={t.href}><Link href={t.href}>{t.titulo}</Link></li>)}</ul>
            </section>
          ))}
        </div>
      )}
      {!vazia && <ul className="indice">
        {achados.map((t) => (
          <li key={t.href}>
            <Link href={t.href}>{t.titulo}</Link>
            <span>{t.materia}</span>
            {!t.doTopico && <ul className="achados">{t.batem.slice(0, 3).map((a, i) => <li key={i}>{a}</li>)}</ul>}
          </li>
        ))}
      </ul>}
    </>
  );
}
