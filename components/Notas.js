"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { limiteDaNota, notasValidas } from "@/data/notas";
import { baixar } from "./baixar";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const nada = {};
const useNotas = () => {
  const guardadas = useGuardado("notas", nada);
  return useMemo(() => notasValidas(guardadas), [guardadas]);
};
// lê na hora de gravar, para não perder o que outra aba do navegador anotou
const escrever = (chave, texto) => {
  const { [chave]: _, ...resto } = notasValidas(lerGuardado("notas"));
  gravar("notas", texto.trim() ? { ...resto, [chave]: { texto, dia: Date.now() } } : resto);
};

export function Nota({ chave, titulo, base }) {
  const texto = useNotas()[chave]?.texto ?? "";
  const [rascunho, setRascunho] = useState(null); // o que está sendo digitado, com os espaços do fim
  return (
    <details className="nota">
      <summary>Minhas anotações{texto && <span> {texto.replace(/\s+/g, " ").slice(0, 80)}</span>}</summary>
      <label className="oculto" htmlFor="nota">Anotações de {titulo}</label>
      <textarea
        id="nota"
        rows={7}
        maxLength={limiteDaNota}
        placeholder="O que não pode esquecer deste tópico?"
        value={rascunho ?? texto}
        onChange={(e) => {
          setRascunho(e.target.value);
          escrever(chave, e.target.value);
        }}
        onBlur={() => setRascunho(null)}
      />
      <p>Salva sozinha, só neste aparelho. <Link href={`${base}/aulas/anotacoes`}>Ver todas as anotações</Link></p>
    </details>
  );
}

export function Notas({ carta, base, materias }) {
  const notas = useNotas();
  const partes = materias
    .map((m) => ({ ...m, topicos: m.topicos.map((t) => ({ ...t, nota: notas[`${carta}/${m.slug}/${t.slug}`] })).filter((t) => t.nota) }))
    .filter((m) => m.topicos.length);

  if (!partes.length) return (
    <>
      <p>Você ainda não anotou nada nesta carta. Abra um tópico e toque em “Minhas anotações”: o que você escrever lá aparece aqui, separado por matéria.</p>
      <p className="acoes"><Link href={`${base}/aulas`} className="botao">Escolher um tópico</Link></p>
    </>
  );

  const salvar = () => baixar(
    `anotacoes-${carta}.txt`,
    partes.map((m) => `${m.nome.toUpperCase()}\n\n${m.topicos.map((t) => `${t.titulo}\n${t.nota.texto.trim()}`).join("\n\n")}`).join("\n\n\n"),
    "text/plain;charset=utf-8",
  );
  return (
    <>
      <p className="acoes">
        <button type="button" className="botao secundario" onClick={salvar}>Salvar em texto</button>
        <button type="button" className="botao secundario" onClick={() => print()}>Imprimir</button>
      </p>
      {partes.map((m) => (
        <section key={m.slug} className="parte">
          <h2>{m.nome}</h2>
          {m.topicos.map((t) => (
            <article key={t.slug} className="nota-lida">
              <h3><Link href={`${base}/aulas/${m.slug}/${t.slug}`}>{t.titulo}</Link></h3>
              <p>{t.nota.texto.trim()}</p>
            </article>
          ))}
        </section>
      ))}
    </>
  );
}
