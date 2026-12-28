"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { placar, provasResolvidas, respostasValidas } from "@/data/provasresolvidas";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const vazio = {};
const letras = ["A", "B", "C", "D", "E"];
export function useRespostas() {
  const guardadas = useGuardado("provas", vazio);
  return useMemo(() => respostasValidas(guardadas), [guardadas]);
}
// lê na hora de gravar, para não perder o que outra aba marcou
const marcar = (prova, n, letra) => {
  const tudo = respostasValidas(lerGuardado("provas"));
  const r = { ...tudo[prova] };
  if (letra) r[n] = letra;
  else delete r[n];
  gravar("provas", { ...tudo, [prova]: r });
};

// As alternativas chegam prontas do servidor (têm fórmulas); aqui só se escolhe e confere.
export function Alternativas({ prova, n, letra, longas, caderno, children }) {
  const dada = useRespostas()[prova]?.[n];
  const [escolha, setEscolha] = useState(null);
  const recado = useRef(null);
  const classe = `alternativas${longas ? " longas" : ""}`;
  if (!letra) return <ol className={classe}>{children.map((c, i) => <li key={i}><b>({letras[i]})</b>{c}</li>)}</ol>;
  const certo = dada === letra;
  // o botão tocado some: o foco vai para o recado
  return (
    <div className="responder" data-r={dada ? (certo ? "certa" : "errada") : undefined}>
      <ol className={classe}>
        {children.map((c, i) => {
          const l = letras[i];
          return (
            <li key={l}>
              <button type="button" aria-pressed={(dada ?? escolha) === l} disabled={!!dada} data-certa={(dada && l === letra) || undefined} data-errada={(dada === l && !certo) || undefined} onClick={() => setEscolha(escolha === l ? null : l)}>
                <b>({l})</b>{c}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="conferir" role="status" tabIndex={-1} ref={recado}>
        {dada && <p><strong>{certo ? "Você acertou." : `Você marcou ${dada}. A certa é ${letra}.`}</strong></p>}
      </div>
      {(dada || escolha) && <p className="acoes">
        {!dada && <button type="button" className="botao" onClick={() => { marcar(prova, n, escolha); recado.current.focus(); }}>Conferir a {escolha}</button>}
        {dada && !certo && <Link href={caderno} className="visto">Anotar no caderno de erros</Link>}
        {dada && <button type="button" className="visto" onClick={() => { marcar(prova, n); setEscolha(null); recado.current.focus(); }}>Refazer</button>}
      </p>}
    </div>
  );
}

// O índice das questões, que também é o placar.
export function Numeros({ prova }) {
  const p = provasResolvidas.find((x) => x.id === prova);
  const r = useRespostas()[prova] ?? vazio;
  const [soErradas, setSoErradas] = useState(false);
  const geral = placar(p, r);
  const erradas = geral.feitas - geral.acertos;
  const filtrando = soErradas && erradas > 0;
  return (
    <div className="placar" data-so-erradas={filtrando || undefined}>
      <p role="status">{geral.feitas ? <><strong>{geral.acertos === 1 ? "1 acerto" : `${geral.acertos} acertos`}</strong> em {geral.feitas === 1 ? "1 questão respondida" : `${geral.feitas} questões respondidas`}.</> : "Toque numa alternativa para conferir e ver a sua nota aqui. As respostas ficam só neste aparelho."}</p>
      <nav className="numeros" aria-label="Questões">
        {p.partes.map(([slug, nome, de, ate]) => {
          const { feitas, acertos } = placar(p, r, de, ate);
          return (
            <div key={slug}>
              <p><a className="nome" href={`#${slug}`}>{nome}</a>{feitas > 0 && <span>{acertos} de {feitas}</span>}</p>
              <ul>{Array.from({ length: ate - de + 1 }, (_, i) => {
                const n = de + i, certa = p.gabarito[n - 1], dada = certa !== "*" && r[n], estado = dada && (dada === certa ? "certa" : "errada");
                return <li key={n}><a href={`#q${n}`} data-r={estado || undefined} aria-label={`Questão ${n}${estado ? `, ${estado}` : ""}`}>{n}</a></li>;
              })}</ul>
            </div>
          );
        })}
      </nav>
      {geral.feitas > 0 && <p className="acoes">
        {erradas > 0 && <button type="button" className="botao secundario" aria-pressed={filtrando} onClick={() => setSoErradas(!filtrando)}>{filtrando ? "Mostrar todas" : `Ver só as que errei (${erradas})`}</button>}
        <button type="button" className="botao secundario" onClick={() => { if (confirm("Apagar as suas respostas desta prova?")) { gravar("provas", { ...respostasValidas(lerGuardado("provas")), [prova]: {} }); setSoErradas(false); } }}>Recomeçar</button>
      </p>}
    </div>
  );
}

// no Meu progresso: só as provas em que a pessoa respondeu algo
export function ProvasFeitas({ vazio: nada }) {
  const tudo = useRespostas();
  const feitas = provasResolvidas.filter((p) => tudo[p.id]);
  if (!feitas.length) return nada;
  return (
    <dl className="marcas">
      {feitas.map((p) => (
        <div key={p.id}>
          <dt><Link href={`/resolucoes/${p.id}`}>{p.nome}</Link></dt>
          <dd><ul>{p.partes.map(([slug, nome, de, ate]) => ({ slug, nome, total: ate - de + 1, ...placar(p, tudo[p.id], de, ate) })).filter((x) => x.feitas).map((x) => <li key={x.slug}><span>{x.nome}</span><b>{x.acertos} de {x.feitas}</b></li>)}</ul></dd>
        </div>
      ))}
    </dl>
  );
}
