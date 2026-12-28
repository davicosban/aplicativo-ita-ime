"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { areas } from "@/data/problemas";
import { areasMatematica } from "@/data/problemasmatematica";
import { areasQuimica } from "@/data/problemasquimica";
import { acertou, assuntos, contasValidas, escrever, lerResposta, melhor, quantas, rodada } from "@/data/contas";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const vazio = {};
const minutos = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const falar = (t) => t.replace(/log_\{(\d+)\} (\([^)]+\)|\d+)/g, "log de $2 na base $1").replace(/\^\{([^}]+)\}/g, " elevado a $1 ")
  .replace(/√/g, "raiz de ").replace(/∛/g, "raiz cúbica de ").replace(/(?<=[a-zA-Z])\//g, " por ").replace(/\//g, " sobre ").replace(/−/g, "menos ").replace(/×|·/g, "vezes").replace(/÷/g, "dividido por").replace(/\s+/g, " ");

// "3/4", "x^{2}" e "log_{2}" com cara de matemática; o leitor de tela ouve a versão por extenso
function Conta({ t }) {
  return (
    <>
      <span aria-hidden="true">
        {t.split(/(√?\d+\/√?\d+|\^\{[^}]+\}|_\{[^}]+\})/).map((parte, i) => {
          if (i % 2 === 0) return parte;
          if (parte[0] === "^") return <sup key={i}>{parte.slice(2, -1)}</sup>;
          if (parte[0] === "_") return <sub key={i}>{parte.slice(2, -1)}</sub>;
          const [n, d] = parte.split("/");
          return <span key={i} className="sobre"><span>{n}</span><span>{d}</span></span>;
        })}
      </span>
      <span className="oculto">{falar(t)}</span>
    </>
  );
}

const Marca = ({ certa }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    {certa ? <path d="m2 8.5 4 4 8-9" /> : <path d="m3.5 3.5 9 9m0-9-9 9" />}
  </svg>
);

// "preparo; equação base = conta" vira linhas, e a resposta fecha a última
function Como({ q }) {
  const partes = q.como.split("; ");
  return <ul className="conta-como">{partes.map((t, i) => <li key={t}><Conta t={i < partes.length - 1 || t.endsWith(` = ${escrever(q.r)}`) ? t : `${t} = ${escrever(q.r)} ${q.u}`} /></li>)}</ul>;
}

const treinos = {
  contas: { lista: assuntos, prefixo: "", um: "Conta", varios: "contas" },
  fisica: { lista: areas, prefixo: "f-", um: "Problema", varios: "problemas" },
  matematica: { lista: areasMatematica, prefixo: "m-", um: "Problema", varios: "problemas" },
  quimica: { lista: areasQuimica, prefixo: "q-", um: "Problema", varios: "problemas" },
};

export function Contas({ tipo = "contas" }) {
  const { lista, prefixo, um, varios } = treinos[tipo];
  const guardado = useGuardado("contas", vazio);
  const marcas = useMemo(() => contasValidas(guardado), [guardado]);
  const [id, setId] = useState("tudo");
  const [vez, setVez] = useState(null); // { id, perguntas, respostas, inicio, fim, recorde }
  const [texto, setTexto] = useState("");
  const [aviso, setAviso] = useState("");
  const [agora, setAgora] = useState(0);
  const campo = useRef(null);
  const titulo = useRef(null);
  const quadro = useRef(null);

  // o endereço pode trazer o assunto: #cinematica
  useEffect(() => {
    const h = location.hash.slice(1);
    if (lista.some((a) => a.id === h)) setId(h);
  }, [lista]);

  const correndo = vez && !vez.fim;
  useEffect(() => {
    if (!correndo) return;
    const t = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(t);
  }, [correndo]);

  const n = vez?.respostas.length ?? 0;
  const errada = vez?.errada; // resposta errada à vista: espera a pessoa seguir
  const passo = vez ? `${n}-${Boolean(errada)}-${Boolean(vez.fim)}` : "";
  useEffect(() => {
    if (passo) (campo.current ?? titulo.current)?.focus({ preventScroll: true });
  }, [passo]);
  useEffect(() => { // ao começar, a conta inteira fica à vista, abaixo do menu
    quadro.current?.scrollIntoView({ block: "nearest" });
  }, [vez?.inicio]);

  const comecar = (qual) => {
    const inicio = Date.now();
    setId(qual);
    setAgora(inicio);
    setTexto("");
    setAviso("");
    setVez({ id: qual, perguntas: rodada(qual, lista), respostas: [], inicio });
  };
  const seguir = (v) => {
    setTexto("");
    if (v.respostas.length < quantas) return setVez({ ...v, errada: null });
    const marca = { acertos: v.respostas.filter((r) => r.certa).length, tempo: Math.max(1, Math.round((Date.now() - v.inicio) / 1000)) };
    const antes = contasValidas(lerGuardado("contas"));
    const recorde = marca.acertos > 0 && melhor(antes[prefixo + v.id], marca) === marca;
    if (recorde) gravar("contas", { ...antes, [prefixo + v.id]: marca });
    setVez({ ...v, errada: null, fim: marca, recorde: recorde && (antes[prefixo + v.id] ? "melhor" : "primeira") });
  };
  const responder = (dada) => {
    const q = vez.perguntas[n];
    if (!q.opcoes && lerResposta(dada) === null) {
      setAviso("Escreva um número, como 12, −3, 0,75 ou 3/4.");
      return campo.current?.focus();
    }
    const certa = acertou(q, dada);
    const v = { ...vez, respostas: [...vez.respostas, { dada, certa }] };
    setAviso(certa ? "Certa." : "");
    if (certa) seguir(v);
    else setVez({ ...v, errada: { q, dada } });
  };

  if (!vez)
    return (
      <form className="contas-inicio" onSubmit={(e) => { e.preventDefault(); comecar(id); }}>
        <fieldset className="contas-assuntos">
          <legend>O que treinar</legend>
          {[{ id: "tudo", nome: "Tudo misturado" }, ...lista].map((a) => (
            <label key={a.id}>
              <input type="radio" name="assunto" value={a.id} checked={id === a.id} onChange={() => setId(a.id)} />
              <span>{a.nome}</span>
              {marcas[prefixo + a.id] && <small>{marcas[prefixo + a.id].acertos} de {quantas} em {minutos(marcas[prefixo + a.id].tempo)}</small>}
            </label>
          ))}
        </fieldset>
        <button type="submit" className="botao">Começar {quantas} {varios}</button>
      </form>
    );

  if (vez.fim) {
    const erradas = vez.respostas.map((r, i) => ({ ...r, q: vez.perguntas[i] })).filter((r) => !r.certa);
    return (
      <div className="contas-fim">
        <h2 ref={titulo} tabIndex={-1}>{vez.fim.acertos} de {quantas} em {minutos(vez.fim.tempo)}</h2>
        <p>{vez.recorde ? (vez.recorde === "melhor" ? "É a sua melhor marca neste assunto." : "Primeira marca anotada neste assunto.") : marcas[prefixo + vez.id] ? `Sua melhor marca: ${marcas[prefixo + vez.id].acertos} de ${quantas} em ${minutos(marcas[prefixo + vez.id].tempo)}.` : "Refaça as que errou e tente de novo."}</p>
        {erradas.length > 0 && (
          <>
            <h3>Para rever</h3>
            <ul className="contas-erradas">
              {erradas.map((r) => <li key={r.q.p}><span><Conta t={r.q.p} /></span><b><Conta t={escrever(r.q.r)} /> {r.q.u && <Conta t={r.q.u} />}</b>{r.q.como && <Como q={r.q} />}<small>Você respondeu <Conta t={r.dada.replace(/-/g, "−")} /></small></li>)}
            </ul>
          </>
        )}
        <div className="acoes">
          <button type="button" className="botao" onClick={() => comecar(vez.id)}>Mais {quantas}</button>
          <button type="button" className="botao secundario" onClick={() => setVez(null)}>Trocar de assunto</button>
        </div>
      </div>
    );
  }

  const q = errada ? errada.q : vez.perguntas[n];
  const [conta, pergunta] = q.como ? [q.p] : q.p.split(/\. (?=Quanto|Qual)/);
  return (
    <div className="contas-vez" ref={quadro}>
      <div className="contas-andamento">
        <p>{um} {errada ? n : n + 1} de {quantas}</p>
        <p role="timer">{minutos(Math.max(0, Math.floor((agora - vez.inicio) / 1000)))}</p>
        <ol aria-hidden="true">
          {vez.perguntas.map((x, i) => <li key={x.p} data-certa={vez.respostas[i]?.certa}>{vez.respostas[i] && <Marca certa={vez.respostas[i].certa} />}</li>)}
        </ol>
      </div>
      <p className="conta" data-frase={q.como ? "" : undefined} id="conta-da-vez" ref={titulo} tabIndex={-1}><Conta t={conta} /></p>
      {errada ? (
        <div className="conta-errada">
          <p role="status">Você respondeu <Conta t={errada.dada.replace(/-/g, "−")} />. O certo é <strong><Conta t={escrever(q.r)} />{q.u && <> <Conta t={q.u} /></>}</strong></p>
          {q.como && <Como q={q} />}
          <button type="button" className="botao" ref={campo} onClick={() => seguir(vez)}>{n < quantas ? "Próxima" : "Ver o resultado"}</button>
        </div>
      ) : q.opcoes ? (
        <div className="conta-opcoes" role="group" aria-labelledby="conta-da-vez">
          {q.opcoes.map((o) => <button key={o} type="button" onClick={() => responder(o)}><Conta t={o} /></button>)}
        </div>
      ) : (
        <form className="conta-resposta" onSubmit={(e) => { e.preventDefault(); responder(texto); }}>
          <label htmlFor="resposta-da-conta">{pergunta ?? "Resposta"}{q.u && <>, em <Conta t={q.u} /></>}</label>
          <input id="resposta-da-conta" ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} aria-describedby="conta-da-vez" autoComplete="off" autoCapitalize="off" spellCheck="false" maxLength={20} enterKeyHint="go" inputMode={q.r[1] === 1 && q.r[0] >= 0 ? "decimal" : "text"} />
          <button type="submit" className="botao">Responder</button>
        </form>
      )}
      <p className="conta-aviso" role="status">{aviso}</p>
      <p><button type="button" className="visto" onClick={() => setVez(null)}>Sair</button></p>
    </div>
  );
}
