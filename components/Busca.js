"use client";
import Link from "next/link";
import { useState } from "react";

const liso = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function Busca({ indice }) {
  const [texto, setTexto] = useState("");
  const palavras = liso(texto).split(/\s+/).filter(Boolean);
  const tem = (t) => palavras.every((p) => liso(t).includes(p));
  const achados = texto.trim().length < 2 ? [] : indice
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
        {texto.trim().length < 2 ? "" : achados.length ? `${achados.length} ${achados.length > 1 ? "tópicos" : "tópico"}` : "Nada encontrado. Tente outra palavra."}
      </p>
      <ul className="indice">
        {achados.map((t) => (
          <li key={t.href}>
            <Link href={t.href}>{t.titulo}</Link>
            <span>{t.materia}</span>
            {!t.doTopico && <ul className="achados">{t.batem.slice(0, 3).map((a, i) => <li key={i}>{a}</li>)}</ul>}
          </li>
        ))}
      </ul>
    </>
  );
}
