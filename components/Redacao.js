"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { competencias, limiteDoTexto, palavras, paragrafos, pontos, redacoesValidas, somar, temaDe, temas } from "@/data/redacao";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const vazio = {};
const semNota = Array(5).fill("");
const mudar = (f) => {
  const atual = redacoesValidas(lerGuardado("redacoes"));
  return gravar("redacoes", { ...atual, ...f(atual) });
};
const contar = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const data = (dia) => new Date(dia).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

export function Redacao({ base }) {
  const guardado = useGuardado("redacoes", vazio);
  const { tema, texto, feitas } = useMemo(() => redacoesValidas(guardado), [guardado]);
  const [pronto, setPronto] = useState(false);
  const [notas, setNotas] = useState(semNota);
  const [aviso, setAviso] = useState("");
  const recado = useRef(null);
  const campo = useRef(null);
  useEffect(() => setPronto(true), []);

  const sortear = () => {
    const outros = temas.filter(([ano]) => ano !== tema && !feitas.some((r) => r.tema === ano));
    const lista = outros.length ? outros : temas.filter(([ano]) => ano !== tema);
    mudar(() => ({ tema: lista[Math.floor(Math.random() * lista.length)][0] }));
  };
  const guardar = (e) => {
    e.preventDefault();
    if (!texto.trim()) { setAviso("Escreva a redação antes de dar a nota."); return campo.current.focus(); }
    const dadas = notas.map(Number);
    mudar((g) => ({ texto: "", feitas: [...g.feitas, { dia: Date.now(), tema, texto: texto.trim(), notas: dadas }] }));
    setNotas(semNota);
    setAviso(`Redação guardada com ${somar(dadas)} pontos.`);
    recado.current.focus();
  };
  const apagar = (r) => {
    if (!confirm("Apagar esta redação?")) return;
    mudar((g) => ({ feitas: g.feitas.filter((x) => x.dia !== r.dia) }));
    setAviso("Redação apagada.");
    recado.current.focus();
  };

  if (!pronto) return <p role="status" className="espera">Abrindo a folha…</p>;
  const n = palavras(texto);
  const dadas = notas.filter((x) => x !== "");
  return (
    <>
      {/* só aparece no papel (redacao.css) */}
      <div className="folha-pautada" aria-hidden="true">
        <p>{temaDe(tema)}</p>
        <ol>{Array.from({ length: 30 }, (_, i) => <li key={i}>{i + 1}</li>)}</ol>
      </div>
      <form className="redigir" onSubmit={guardar}>
        <h2 className="tema-da-vez" aria-live="polite">{temaDe(tema)}</h2>
        <div className="escolha-do-tema">
          <label>Tema do Enem
            <select value={tema} onChange={(e) => { const ano = +e.target.value; mudar(() => ({ tema: ano })); }}>
              {temas.map(([ano, t]) => <option key={ano} value={ano}>{ano}: {t}</option>)}
            </select>
          </label>
          <button type="button" className="botao secundario" onClick={sortear}>Sortear um tema</button>
          <button type="button" className="botao secundario" onClick={() => print()}>Imprimir folha de 30 linhas</button>
        </div>
        <label htmlFor="redacao">Sua redação</label>
        <textarea ref={campo} id="redacao" rows={18} spellCheck={false} maxLength={limiteDoTexto} aria-describedby="medida-da-redacao" value={texto} onChange={(e) => { const t = e.target.value; mudar(() => ({ texto: t })); }} />
        <p id="medida-da-redacao" className="medida-da-redacao"><span>{contar(n, "palavra", "palavras")}</span> <span>{contar(paragrafos(texto), "parágrafo", "parágrafos")}</span> <span>O rascunho fica salvo neste aparelho, sem corretor, como na prova.</span></p>

        <fieldset className="competencias">
          <legend>Dê a sua nota</legend>
          <p>Espere um pouco, releia como se fosse de outra pessoa e pontue cada competência de 0 a 200. É uma autoavaliação: a nota do Enem é de dois avaliadores.</p>
          <ol>
            {competencias.map((c, i) => (
              <li key={c.nome}>
                <label htmlFor={`competencia-${i}`}>{c.nome}</label>
                <p id={`olhar-${i}`}>{c.olhar}{c.aula && <> <Link href={`${base}/aulas/redacao/${c.aula[1]}`}>Aulas de {c.aula[0].toLowerCase()}</Link></>}</p>
                <select id={`competencia-${i}`} required aria-describedby={`olhar-${i}`} value={notas[i]} onChange={(e) => setNotas(notas.map((x, j) => (j === i ? e.target.value : x)))}>
                  <option value="">Nota</option>
                  {pontos.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </li>
            ))}
          </ol>
          <p className="total" role="status">{dadas.length === 5 ? <><strong>{somar(dadas.map(Number))}</strong> de 1.000</> : dadas.length ? `Faltam ${contar(5 - dadas.length, "competência", "competências")}.` : ""}</p>
          <button type="submit" className="botao">Guardar com a nota</button>
        </fieldset>
      </form>
      <p ref={recado} tabIndex={-1} role="status" className="aviso">{aviso}</p>

      {!!feitas.length && (
        <section className="parte">
          <h2>Suas redações <small>({feitas.length})</small></h2>
          <ul className="escritas">
            {[...feitas].reverse().map((r) => (
              <li key={r.dia}>
                <details>
                  <summary><strong>{somar(r.notas)}</strong><span>{temaDe(r.tema)} <small>Enem {r.tema}, escrita em {data(r.dia)}</small></span></summary>
                  <dl>{competencias.map((c, i) => <div key={c.nome}><dt>{c.nome}</dt><dd>{r.notas[i]}</dd></div>)}</dl>
                  <p className="texto-escrito">{r.texto}</p>
                  <button type="button" className="visto" onClick={() => apagar(r)}>Apagar</button>
                </details>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
