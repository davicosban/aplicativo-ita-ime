"use client";
import Link from "next/link";
import { memo, useState } from "react";
import { corrigir, lerGabarito, letras, maximo } from "@/data/cartao";

export function AbrirCartao({ aoAbrir, questoes = "" }) {
  const [n, setN] = useState(String(questoes));
  const [inicio, setInicio] = useState("1");
  return (
    <details className="nota">
      <summary>Usar o cartão-resposta</summary>
      <p>Marque as alternativas aqui e o site corrige quando você digitar o gabarito.</p>
      <form className="simulado" onSubmit={(e) => {
        e.preventDefault();
        aoAbrir({ n: Number(n), inicio: Number(inicio), r: {} });
      }}>
        <label>Quantas questões<input type="number" required inputMode="numeric" min="1" max={maximo} step="1" value={n} onChange={(e) => setN(e.target.value)} /></label>
        <label>Número da primeira<input type="number" required inputMode="numeric" min="1" max="999" step="1" value={inicio} onChange={(e) => setInicio(e.target.value)} /></label>
        <button type="submit" className="botao secundario">Abrir o cartão</button>
      </form>
    </details>
  );
}

// memo: o relógio redesenha a página a cada meio segundo, o cartão só muda no toque
export const Cartao = memo(function Cartao({ cartao, marcar }) {
  const feitas = Object.keys(cartao.r).length;
  return (
    <section className="cartao" aria-labelledby="t-cartao">
      <h3 id="t-cartao">Cartão-resposta</h3>
      <p role="status">{feitas} de {cartao.n} marcadas</p>
      <ol>
        {Array.from({ length: cartao.n }, (_, i) => {
          const q = cartao.inicio + i;
          return (
            <li key={i}><div role="group" aria-label={`Questão ${q}`}>
              <b>{q}</b>
              {letras.map((l) => <button key={l} type="button" aria-label={`${l}, questão ${q}`} aria-pressed={cartao.r[i] === l} onClick={() => marcar(i, cartao.r[i] === l ? null : l)}>{l}</button>)}
            </div></li>
          );
        })}
      </ol>
    </section>
  );
});

// oficial: o gabarito que o site já tem, quando a prova está resolvida aqui
export function Conferir({ cartao, oficial, aoCorrigir }) {
  const [texto, setTexto] = useState("");
  const { letras: lidas, estranho } = lerGabarito(texto);
  const pronto = !estranho && lidas.length === cartao.n;
  if (oficial?.length === cartao.n && cartao.inicio === 1) return (
    <div className="gabarito">
      <p>O site já tem o gabarito oficial desta prova. Questão anulada conta como acerto.</p>
      <button type="button" className="botao" onClick={() => aoCorrigir(oficial)}>Corrigir</button>
    </div>
  );
  return (
    <form className="gabarito" onSubmit={(e) => {
      e.preventDefault();
      if (pronto) aoCorrigir(lidas.join(""));
    }}>
      <label htmlFor="gabarito">Digite ou cole o gabarito oficial</label>
      <p id="dica-gabarito">Só as letras, na ordem das questões {cartao.inicio} a {cartao.inicio + cartao.n - 1}. Para uma anulada, digite X: ela conta como acerto.</p>
      <textarea id="gabarito" rows={3} autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-describedby="dica-gabarito conta-gabarito" value={texto} onChange={(e) => setTexto(e.target.value.slice(0, 4000))} />
      <p id="conta-gabarito" role="status">{estranho ? `“${estranho}” não é uma alternativa. Deixe só as letras de A a E, ou X.` : `${lidas.length} de ${cartao.n} letras`}</p>
      <button type="submit" className="botao" aria-disabled={!pronto}>Corrigir</button>
    </form>
  );
}

const estados = { certa: "certa", errada: "errada", branco: "em branco", anulada: "anulada" };

export function Correcao({ cartao, gabarito, origem, base }) {
  const { questoes } = corrigir(cartao, [...gabarito]);
  const rever = questoes.filter((q) => q.estado === "errada" || q.estado === "branco");
  return (
    <section className="correcao" aria-labelledby="t-correcao">
      <h3 id="t-correcao">Correção por questão</h3>
      <ol>
        {questoes.map((q) => (
          <li key={q.numero} data-estado={q.estado}>
            <b>{q.numero}</b>
            <span>{q.marcada ?? "–"}{(q.estado === "errada" || q.estado === "branco") && ` → ${q.certa}`}</span>
            <small>{estados[q.estado]}</small>
          </li>
        ))}
      </ol>
      {rever.length > 0 && (
        <p>Anotar no caderno de erros: {rever.map((q, i) => <span key={q.numero}>{i > 0 && ", "}<Link href={`${base}/aulas/erros?origem=${encodeURIComponent(`${origem}, questão ${q.numero}`)}`} aria-label={`Anotar a questão ${q.numero}`}>{q.numero}</Link></span>)}</p>
      )}
    </section>
  );
}
