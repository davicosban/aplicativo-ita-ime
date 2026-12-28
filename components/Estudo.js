"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { alvos, duracao, estudosValidos, maximo, porDia, relogioValido, segunda, segundos } from "@/data/estudo";
import { nomes } from "@/data/nomes";
import Link from "next/link";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const nenhum = [];
const dias = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
const mostrar = (s) => (s >= 3600 ? [s / 3600, (s % 3600) / 60, s % 60] : [s / 60, s % 60]).map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
const mudar = (f) => gravar("estudo", f(estudosValidos(lerGuardado("estudo"))));

// duas notas curtas quando o tempo marcado acaba
const tocar = (som) => {
  if (som?.state !== "running") return;
  [660, 880].forEach((tom, i) => {
    const o = som.createOscillator(), g = som.createGain(), t = som.currentTime + i * 0.22;
    o.frequency.value = tom;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g).connect(som.destination);
    o.start(t);
    o.stop(t + 0.42);
  });
};

export function Estudo({ carta, materias }) {
  const guardados = useGuardado("estudo", nenhum);
  const lista = useMemo(() => estudosValidos(guardados).filter((e) => e.carta === carta), [guardados, carta]);
  const relogio = relogioValido(useGuardado("estudo-agora", null));
  const [agora, setAgora] = useState(0);
  const [materia, setMateria] = useState(materias[0].slug);
  const [alvo, setAlvo] = useState(50);
  const [parado, setParado] = useState(null); // minutos a conferir antes de anotar
  const [aviso, setAviso] = useState("");
  const recado = useRef(null);
  const som = useRef(null);
  const andando = relogio?.desde != null;

  useEffect(() => {
    const ver = () => setAgora(Date.now());
    ver();
    const t = setInterval(ver, 1000);
    document.addEventListener("visibilitychange", ver);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", ver);
      som.current?.close();
      som.current = null;
    };
  }, []);

  const s = relogio && agora ? segundos(relogio, Math.max(agora, relogio.desde ?? 0)) : 0;
  const cheio = !!relogio?.alvo && s >= relogio.alvo * 60;
  const chave = cheio && andando ? relogio.desde : 0;
  // avisa uma vez por contagem, só se acabou agora; ao reabrir a página bem depois, fica em silêncio
  useEffect(() => {
    if (chave && s - relogio.alvo * 60 < 5) tocar(som.current);
  }, [chave]); // eslint-disable-line react-hooks/exhaustive-deps

  // o tempo aparece na aba do navegador enquanto conta
  const titulo = andando ? mostrar(s) : "";
  useEffect(() => {
    if (!titulo) return;
    const antes = document.title;
    document.title = `${titulo} estudando`;
    return () => { document.title = antes; };
  }, [titulo]);

  const comecar = (e) => {
    e.preventDefault();
    try {
      som.current ??= new AudioContext();
      som.current.resume();
    } catch {}
    setAviso("");
    setAgora(Date.now());
    gravar("estudo-agora", { carta, materia, alvo, desde: Date.now(), antes: 0 });
  };
  const pausar = () => gravar("estudo-agora", { ...relogio, desde: null, antes: segundos(relogio, Date.now()) });
  const seguir = () => {
    setParado(null);
    som.current?.resume();
    setAgora(Date.now());
    gravar("estudo-agora", { ...relogio, desde: Date.now() });
  };
  const terminar = () => {
    if (andando) pausar();
    setParado(String(Math.min(maximo, Math.max(1, Math.round(segundos(relogio, Date.now()) / 60)))));
  };
  const largar = (texto) => {
    gravar("estudo-agora", null);
    setParado(null);
    setAviso(texto);
    recado.current?.focus();
  };
  const anotar = (e) => {
    e.preventDefault();
    const min = Number(parado);
    if (!Number.isInteger(min) || min < 1 || min > maximo) return;
    mudar((l) => [...l, { carta: relogio.carta, materia: relogio.materia, dia: Date.now(), min }]);
    setAgora(Date.now());
    largar(`Anotado: ${duracao(min)} de ${nomeDe(relogio.materia)}.`);
  };
  const apagar = (x) => {
    if (!confirm("Apagar este registro?")) return;
    mudar((l) => l.filter((e) => e.carta !== x.carta || e.dia !== x.dia));
    setAviso("Registro apagado.");
    recado.current?.focus();
  };
  const nomeDe = (slug) => materias.find((m) => m.slug === slug)?.nome ?? slug;

  if (!agora) return <p role="status" className="espera">Abrindo o relógio…</p>;

  const deOutra = relogio && relogio.carta !== carta && nomes.find((c) => c.id === relogio.carta);
  const semana = porDia(lista, segunda(agora));
  const total = semana.reduce((a, b) => a + b, 0);
  const passada = porDia(lista, segunda(agora, -1)).reduce((a, b) => a + b, 0);
  const maior = Math.max(...semana, 1);
  const hoje = (new Date(agora).getDay() + 6) % 7;
  const daSemana = lista.filter((e) => e.dia >= segunda(agora).getTime());
  const partes = materias.map((m) => ({ ...m, min: daSemana.filter((e) => e.materia === m.slug).reduce((n, e) => n + e.min, 0) })).filter((m) => m.min).sort((a, b) => b.min - a.min);

  return (
    <>
      {deOutra ? (
        <div className="total">
          <strong>O relógio está em outra carta</strong>
          <p>Há um estudo em andamento na carta {deOutra.nome}. <Link href={`${deOutra.base}/aulas/estudo`}>Abrir o relógio de lá</Link></p>
        </div>
      ) : !relogio ? (
        <form className="estudo" onSubmit={comecar}>
          <label>O que você vai estudar
            <select value={materia} onChange={(e) => setMateria(e.target.value)}>
              {materias.map((m) => <option key={m.slug} value={m.slug}>{m.nome}</option>)}
            </select>
          </label>
          <fieldset>
            <legend>Por quanto tempo</legend>
            {alvos.map((a) => (
              <label key={a}><input type="radio" name="alvo" checked={alvo === a} onChange={() => setAlvo(a)} /><span>{a ? `${a} min` : "Sem limite"}</span></label>
            ))}
          </fieldset>
          <button type="submit" className="botao">Começar</button>
        </form>
      ) : (
        <div className="estudo-ativo">
          <h2>{nomeDe(relogio.materia)}</h2>
          <p className="relogio" role="timer">{mostrar(s)}</p>
          {relogio.alvo > 0 && <i className="medidor" style={{ "--parte": Math.min(1, s / (relogio.alvo * 60)) }} />}
          <p role="status">{cheio ? `Os ${relogio.alvo} minutos passaram. Termine ou continue contando.` : !andando && parado === null ? "Em pausa." : relogio.alvo ? `De ${relogio.alvo} minutos.` : ""}</p>
          {parado !== null ? (
            <form className="conferir" onSubmit={anotar}>
              <label>Minutos de estudo
                <input type="number" inputMode="numeric" min={1} max={maximo} required autoFocus value={parado} onChange={(e) => setParado(e.target.value)} />
              </label>
              <button type="submit" className="botao">Anotar</button>
              <button type="button" className="botao secundario" onClick={seguir}>Voltar ao relógio</button>
              <button type="button" className="botao secundario" onClick={() => largar("Descartado, nada foi anotado.")}>Descartar</button>
            </form>
          ) : (
            <div className="acoes">
              <button type="button" className="botao" onClick={terminar}>Terminar</button>
              <button type="button" className="botao secundario" onClick={andando ? pausar : seguir}>{andando ? "Pausar" : "Continuar"}</button>
            </div>
          )}
        </div>
      )}
      <p ref={recado} tabIndex={-1} role="status" className="aviso">{aviso}</p>

      {!lista.length ? !relogio && (
        <div className="total">
          <strong>Nenhum estudo anotado ainda</strong>
          <p>Escolha a matéria e comece. Pode fechar a página: o relógio continua contando. Ao terminar, o tempo entra no resumo da semana.</p>
        </div>
      ) : (
        <>
          <section className="parte" aria-labelledby="t-semana">
            <h2 id="t-semana">Esta semana</h2>
            <p>{total ? <><strong>{duracao(total)}</strong> de estudo.</> : "Nada anotado nesta semana ainda."}{passada > 0 && ` Na semana passada foram ${duracao(passada)}.`}</p>
            <ol className="ritmo">
              {semana.map((min, i) => (
                <li key={dias[i]} aria-current={i === hoje ? "date" : undefined}>
                  <span className="coluna"><span className="quanto">{min ? duracao(min) : <span className="oculto">nada</span>}</span><i style={{ "--parte": min / maior }} /></span>
                  <span className="nome-dia"><abbr title={dias[i]}>{dias[i].slice(0, 3)}</abbr>{i === hoje && <span className="oculto"> (hoje)</span>}</span>
                </li>
              ))}
            </ol>
            {partes.length > 0 && (
              <ul className="andamentos">
                {partes.map((m) => (
                  <li key={m.slug}><div className="medida"><span>{m.nome}</span><span>{duracao(m.min)}</span><i className="medidor" style={{ "--parte": m.min / partes[0].min }} /></div></li>
                ))}
              </ul>
            )}
          </section>
          <section className="parte" aria-labelledby="t-registros">
            <h2 id="t-registros">Últimos registros</h2>
            <ul className="registros">
              {lista.slice(0, 12).map((e) => (
                <li key={e.dia}>
                  <strong>{nomeDe(e.materia)}</strong>
                  <span>{duracao(e.min)}</span>
                  <time dateTime={new Date(e.dia).toISOString()}>{new Date(e.dia).toLocaleString("pt-BR", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time>
                  <button type="button" className="visto apagar" aria-label={`Apagar ${duracao(e.min)} de ${nomeDe(e.materia)}`} onClick={() => apagar(e)}>Apagar</button>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </>
  );
}
