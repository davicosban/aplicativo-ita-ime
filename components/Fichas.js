"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { avancar, fichasValidas, filaDe, lerLista, limites, porVez, testeDe, vencidas } from "@/data/fichas";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const vazio = {};
const contar = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
// lê na hora de gravar, para não perder o que outra aba do navegador mudou
const mudar = (f) => { const atual = fichasValidas(lerGuardado("fichas")); gravar("fichas", { ...atual, ...f(atual) }); };

function useFichas() {
  const guardado = useGuardado("fichas", vazio);
  const dados = useMemo(() => fichasValidas(guardado), [guardado]);
  const [agora, setAgora] = useState(0);
  // a página pode ficar aberta de um dia para o outro
  useEffect(() => {
    const ver = () => setAgora(Date.now());
    ver();
    document.addEventListener("visibilitychange", ver);
    return () => document.removeEventListener("visibilitychange", ver);
  }, []);
  return [dados, agora];
}

export function LinkFichas({ base, prontos }) {
  const [{ minhas, vistas }, agora] = useFichas();
  const n = agora ? prontos.reduce((s, b) => s + vencidas(b.ids, b.id, vistas, agora).length, vencidas(minhas.map((f) => f.id), "minhas", vistas, agora).length) : 0;
  return <Link href={`${base}/aulas/fichas`}>{n ? `Rever ${contar(n, "flashcard", "flashcards")}` : "Flashcards"}</Link>;
}

function Linha({ base, id, nome, ids, vistas }) {
  const ja = ids.filter((i) => vistas[`${id}/${i}`]).length;
  return (
    <li>
      <Link href={`${base}/aulas/fichas/${id}`}>{nome}</Link>
      <span>{ja ? `${ja} de ${ids.length} vistos` : contar(ids.length, "flashcard", "flashcards")}</span>
    </li>
  );
}

export function Baralhos({ base, prontos }) {
  const [{ minhas, vistas }, agora] = useFichas();
  const [frente, setFrente] = useState("");
  const [verso, setVerso] = useState("");
  const [aviso, setAviso] = useState("");
  const campo = useRef(null);
  const todos = [...(minhas.length ? [{ id: "minhas", area: "Seus", nome: "Meus flashcards", ids: minhas.map((f) => f.id) }] : []), ...prontos];
  const areas = [...new Set(todos.map((b) => b.area))];
  const hoje = agora ? todos.map((b) => ({ ...b, n: vencidas(b.ids, b.id, vistas, agora).length })).filter((b) => b.n) : [];
  const juntar = (e) => {
    e.preventDefault();
    if (!frente.trim() || !verso.trim()) return setAviso("Preencha a frente e o verso.");
    if (minhas.length >= limites.minhas) return setAviso(`O limite é de ${limites.minhas} flashcards. Apague algum para criar outro.`);
    mudar((d) => ({ minhas: [...d.minhas, { id: `m${Date.now()}`, frente: frente.trim(), verso: verso.trim() }] }));
    setFrente("");
    setVerso("");
    setAviso("Flashcard criado.");
    campo.current.focus();
  };
  return (
    <>
      {hoje.length > 0 && (
        <section className="fichas-hoje" aria-labelledby="t-hoje-fichas">
          <h2 id="t-hoje-fichas">Para rever hoje</h2>
          <ul>{hoje.map((b) => <li key={b.id}><Link href={`${base}/aulas/fichas/${b.id}`}>{b.nome}<b>{b.n}</b></Link></li>)}</ul>
        </section>
      )}
      <div className="fichas-baralhos">
        {areas.map((area) => (
          <section key={area}>
            <h2>{area}</h2>
            <ul>{todos.filter((b) => b.area === area).map((b) => <Linha key={b.id} base={base} {...b} vistas={vistas} />)}</ul>
          </section>
        ))}
      </div>
      <section className="parte" aria-labelledby="t-criar">
        <h2 id="t-criar">Criar um flashcard</h2>
        <form className="fichas-criar" onSubmit={juntar}>
          <label>Frente<textarea ref={campo} rows={2} maxLength={limites.lado} value={frente} onChange={(e) => setFrente(e.target.value)} placeholder="Pergunta ou palavra" /></label>
          <label>Verso<textarea rows={2} maxLength={limites.lado} value={verso} onChange={(e) => setVerso(e.target.value)} placeholder="Resposta" /></label>
          <button type="submit" className="botao">Criar flashcard</button>
          <p role="status">{aviso}</p>
        </form>
        <ColarLista quantas={minhas.length} />
        {minhas.length > 0 && (
          <details className="fichas-minhas">
            <summary>Ver {contar(minhas.length, "flashcard criado", "flashcards criados")}</summary>
            <ul>
              {minhas.map((f) => (
                <li key={f.id}>
                  <span><strong>{f.frente}</strong><small>{f.verso}</small></span>
                  <button type="button" className="visto apagar" aria-label={`Apagar o flashcard: ${f.frente.slice(0, 60)}`} onClick={() => confirm("Apagar este flashcard?") && mudar((d) => {
                    const { [`minhas/${f.id}`]: _, ...resto } = d.vistas;
                    return { minhas: d.minhas.filter((x) => x.id !== f.id), vistas: resto };
                  })}>Apagar</button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>
    </>
  );
}

function ColarLista({ quantas }) {
  const [texto, setTexto] = useState("");
  const [aviso, setAviso] = useState("");
  const campo = useRef(null);
  const { boas, ruins } = useMemo(() => lerLista(texto), [texto]);
  const criar = (e) => {
    e.preventDefault();
    if (!boas.length) { setAviso("Cole pelo menos uma linha com frente e verso."); return campo.current.focus(); }
    if (quantas + boas.length > limites.minhas) return setAviso(`O limite é de ${limites.minhas} flashcards e você já tem ${quantas}.`);
    const agora = Date.now();
    mudar((d) => ({ minhas: [...d.minhas, ...boas.map((f, i) => ({ id: `m${agora + i}`, ...f }))] }));
    // o que não deu para ler continua no campo, para a pessoa arrumar
    setTexto(ruins.join("\n"));
    setAviso(`${contar(boas.length, "flashcard criado", "flashcards criados")}.${ruins.length ? ` ${contar(ruins.length, "linha ficou", "linhas ficaram")} no campo.` : ""}`);
    campo.current.focus();
  };
  return (
    <details className="fichas-minhas">
      <summary>Colar várias de uma vez</summary>
      <form className="fichas-colar" onSubmit={criar}>
        <label htmlFor="lista-de-fichas">Um flashcard por linha, com frente e verso separados por ponto e vírgula</label>
        <textarea ref={campo} id="lista-de-fichas" rows={6} aria-describedby="como-colar" value={texto} onChange={(e) => { setTexto(e.target.value); setAviso(""); }} placeholder={"mitocôndria; respiração celular\nribossomo; síntese de proteínas"} />
        <p id="como-colar">Listas exportadas do Quizlet, do Anki ou de uma planilha também funcionam: copie e cole aqui.</p>
        <button type="submit" className="botao secundario">{boas.length ? `Criar ${contar(boas.length, "flashcard", "flashcards")}` : "Criar flashcards"}</button>
        <p role="status">{aviso || (ruins.length > 0 && boas.length + ruins.length > 1 ? `${contar(ruins.length, "linha está", "linhas estão")} sem frente ou verso, ou com mais de ${limites.lado} letras.` : "")}</p>
      </form>
    </details>
  );
}

// dez perguntas com alternativas; o que a pessoa erra entra na revisão de amanhã
function Teste({ fichas, baralho, sair }) {
  const [vez, setVez] = useState(() => ({ perguntas: testeDe([...fichas.values()]), dadas: [] }));
  const [dada, setDada] = useState(null);
  const alvo = useRef(null);
  const n = vez.dadas.length;
  const p = vez.perguntas[n];
  const passo = `${n}|${dada}`;
  useEffect(() => { alvo.current?.focus({ preventScroll: true }); }, [passo]);
  const escolher = (id) => {
    if (dada) return;
    setDada(id);
    if (id !== p.id) mudar((d) => { const k = `${baralho.id}/${p.id}`; return { vistas: { ...d.vistas, [k]: avancar(d.vistas[k], false, Date.now()) } }; });
  };
  const seguir = () => {
    setVez({ ...vez, dadas: [...vez.dadas, dada] });
    setDada(null);
  };
  if (!p) {
    const erradas = vez.perguntas.filter((q, i) => vez.dadas[i] !== q.id);
    return (
      <div className="fichas-resumo">
        <h2 ref={alvo} tabIndex={-1}>{n - erradas.length} de {n} no teste</h2>
        {erradas.length > 0 && (
          <>
            <p>Estas voltam na revisão de amanhã:</p>
            <dl className="teste-erradas">{erradas.map((q) => <div key={q.id}><dt>{fichas.get(q.id)?.frente}</dt><dd>{fichas.get(q.id)?.verso}</dd></div>)}</dl>
          </>
        )}
        <div className="acoes">
          <button type="button" className="botao" onClick={() => setVez({ perguntas: testeDe([...fichas.values()]), dadas: [] })}>Outro teste</button>
          <button type="button" className="botao secundario" onClick={sair}>Voltar aos flashcards</button>
        </div>
      </div>
    );
  }
  const f = fichas.get(p.id);
  return (
    <div className="fichas-vez">
      <p className="fichas-quantas"><span>Pergunta {n + 1} de {vez.perguntas.length}</span><progress max={vez.perguntas.length} value={n} aria-label="Andamento" /></p>
      <h2 className="teste-pergunta" ref={dada ? null : alvo} tabIndex={-1}>{f.frente}</h2>
      <p className="teste-tipo">{baralho.pergunta}</p>
      <ul className="teste-opcoes">
        {p.opcoes.map((id, i) => {
          const certa = dada && id === p.id;
          const errada = dada === id && !certa;
          return (
            <li key={id}>
              <button type="button" onClick={() => escolher(id)} aria-disabled={Boolean(dada)} data-certa={certa || undefined} data-errada={errada || undefined}>
                <b>{"ABCD"[i]}</b><span>{fichas.get(id)?.verso}</span>{(certa || errada) && <small>{certa ? "certa" : "a sua"}</small>}
              </button>
            </li>
          );
        })}
      </ul>
      <div role="status" className="teste-aviso">{dada && <p>{dada === p.id ? "Certa." : "Não é essa."}{f.nota && ` ${f.nota.replace(/\.$/, "")}.`}</p>}</div>
      <div className="acoes">
        {dada && <button type="button" className="botao" ref={alvo} onClick={seguir}>{n + 1 < vez.perguntas.length ? "Próxima" : "Ver o resultado"}</button>}
        <button type="button" className="botao secundario" onClick={sair}>Sair do teste</button>
      </div>
    </div>
  );
}

// baralho.fichas: { id, frente, tema, nota, verso }, com o verso já desenhado quando é fórmula
export function Estudar({ base, baralho }) {
  const [{ minhas, vistas }, agora] = useFichas();
  const fichas = useMemo(() => new Map((baralho.id === "minhas" ? minhas : baralho.fichas).map((f) => [f.id, f])), [baralho, minhas]);
  const ids = [...fichas.keys()];
  const [vez, setVez] = useState(null); // { fila, erradas, feitas, total }
  const [aberta, setAberta] = useState(false);
  const [teste, setTeste] = useState(false);
  const alvo = useRef(null);
  const passo = vez ? `${vez.feitas}|${vez.fila.length}|${aberta}` : "";
  useEffect(() => {
    if (passo) alvo.current?.focus({ preventScroll: true });
  }, [passo]);

  if (!agora) return <p className="espera">Carregando os flashcards.</p>;
  if (teste) return <Teste fichas={fichas} baralho={baralho} sair={() => setTeste(false)} />;
  const hoje = vencidas(ids, baralho.id, vistas, agora).length;
  const novas = ids.filter((i) => !vistas[`${baralho.id}/${i}`]).length;
  const comecar = () => {
    const fila = filaDe(ids, baralho.id, vistas, Date.now());
    setAberta(false);
    setVez({ fila, total: fila.length, erradas: [], feitas: 0 });
  };
  const responder = (acertou) => {
    const [i, ...resto] = vez.fila;
    const k = `${baralho.id}/${i}`;
    const repetida = vez.erradas.includes(i);
    // quem errou uma vez nesta rodada volta amanhã, mesmo que acerte depois
    if (!repetida) mudar((d) => ({ vistas: { ...d.vistas, [k]: avancar(d.vistas[k], acertou, Date.now()) } }));
    setAberta(false);
    setVez({ ...vez, fila: acertou ? resto : [...resto, i], erradas: acertou || repetida ? vez.erradas : [...vez.erradas, i], feitas: vez.feitas + 1 });
  };

  const f = vez && fichas.get(vez.fila[0]);
  if (f)
    return (
      <div className="fichas-vez" onKeyDown={(e) => {
        if (aberta && (e.key === "1" || e.key === "2") && !e.repeat) responder(e.key === "2");
      }}>
        <p className="fichas-quantas"><span>{contar(vez.fila.length, "flashcard na fila", "flashcards na fila")}</span><progress max={vez.total} value={vez.total - vez.fila.length} aria-label="Andamento" /></p>
        <div className="ficha" key={`${f.id}-${vez.feitas}`}>
          <div className="ficha-frente">
            {f.tema && <p>{f.tema}</p>}
            <h2 data-longa={f.frente.length > 60 || undefined}>{f.frente}</h2>
          </div>
          {aberta ? (
            <div className="ficha-verso" ref={alvo} tabIndex={-1}>
              <div>{f.verso}</div>
              {f.nota && <p>{f.nota}</p>}
            </div>
          ) : (
            <button type="button" className="ficha-ver" ref={alvo} onClick={() => setAberta(true)}>
              <span>{baralho.pergunta}</span> Ver a resposta
            </button>
          )}
        </div>
        {aberta && (
          <div className="acoes fichas-nota">
            <button type="button" className="botao secundario" onClick={() => responder(false)}>Errei</button>
            <button type="button" className="botao" onClick={() => responder(true)}>Acertei</button>
            <small>No teclado: 1 para errei, 2 para acertei.</small>
          </div>
        )}
      </div>
    );

  if (!ids.length) return <p>Você ainda não criou flashcards. <Link href={`${base}/aulas/fichas`}>Criar o primeiro</Link></p>;
  const acertos = vez && vez.total - vez.erradas.length;
  return (
    <div className="fichas-resumo">
      {vez && <h2 ref={alvo} tabIndex={-1}>{acertos === vez.total ? "Acertou todas de primeira" : `${acertos} de ${vez.total} de primeira`}</h2>}
      <p>
        {hoje > 0 && `${contar(hoje, "flashcard", "flashcards")} para rever hoje. `}
        {novas > 0 ? `${contar(novas, "flashcard novo", "flashcards novos")} no baralho.` : !hoje && "Você já viu todos. Cada um volta no dia da próxima revisão."}
      </p>
      <div className="acoes">
        {hoje + novas > 0 && <button type="button" className="botao" onClick={comecar}>{vez ? "Continuar" : "Começar"} com {contar(Math.min(porVez, hoje + novas), "flashcard", "flashcards")}</button>}
        {!baralho.semTeste && ids.length > 3 && <button type="button" className="botao secundario" onClick={() => { setVez(null); setTeste(true); }}>Teste com alternativas</button>}
        <Link href={`${base}/aulas/fichas`} className="botao secundario">Outros baralhos</Link>
      </div>
      {!vez && <p className="fichas-como">Pense na resposta antes de ver. O que você acerta volta em 1, 3, 7, 16 e 35 dias. O que erra volta na mesma rodada e no dia seguinte.</p>}
    </div>
  );
}
