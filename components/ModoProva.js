"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { fazendoValido, restam } from "@/data/fazendo";
import { placar, provasResolvidas, respostasValidas } from "@/data/provasresolvidas";
import { gravar, lerGuardado, useGuardado } from "./guardado";
import { tempo, useResultados } from "./Resultados";

// Fazer a prova inteira com o relógio: as respostas ficam num rascunho e só são corrigidas quando a pessoa encerra.
const relogio = (s) => [s / 3600, (s % 3600) / 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
const ler = () => fazendoValido(lerGuardado("fazendo"));
const nomeCurto = (id) => provasResolvidas.find((p) => p.id === id).nome.split(",")[0];

export function useFazendo(prova) {
  const guardado = useGuardado("fazendo", null);
  const f = useMemo(() => fazendoValido(guardado), [guardado]);
  return f && (!prova || f.id === prova) ? f : null;
}

export const rascunhar = (n, letra) => {
  const f = ler();
  if (!f || f.resta != null) return;
  const r = { ...f.r };
  if (r[n] === letra) delete r[n];
  else r[n] = letra;
  gravar("fazendo", { ...f, r });
};

function encerrar(id, nomeProva) {
  const f = ler();
  if (f?.id !== id) return;
  const p = provasResolvidas.find((x) => x.id === id);
  const antes = lerGuardado("resultados");
  // questão anulada conta como certa para todos, como no simulado
  const acertos = placar(p, f.r).acertos + p.gabarito.split("*").length - 1;
  gravar("provas", { ...respostasValidas(lerGuardado("provas")), [id]: f.r });
  gravar("resultados", [{ carta: "ita", vest: p.vest, ano: p.ano, prova: nomeProva, dia: Date.now(), gasto: f.total - restam(f, Date.now()), acertos, total: p.gabarito.length }, ...(Array.isArray(antes) ? antes : [])]);
  gravar("fazendo", null);
}

const irPara = (id) => { const e = document.getElementById(id); e?.scrollIntoView(); e?.focus({ preventScroll: true }); };

// no placar: o botão de começar, e a nota da última vez
export function ComecarProva({ prova, horas, nome, feitas }) {
  const p = provasResolvidas.find((x) => x.id === prova);
  const outra = useFazendo();
  const ultima = useResultados().find((r) => r.carta === "ita" && r.vest === p.vest && r.ano === p.ano && r.prova === nome);
  const comecar = () => {
    if (outra && !confirm(`Você está no meio do ${nomeCurto(outra.id)}. Começar esta prova apaga o que marcou lá. Começar?`)) return;
    const total = Math.round(horas * 3600);
    gravar("fazendo", { id: prova, total, fim: Date.now() + total * 1000, r: {} });
    requestAnimationFrame(() => irPara(p.partes[0][0]));
  };
  return (
    <div className="comecar-prova">
      <button type="button" className="botao" onClick={comecar}>Fazer como prova</button>
      <p>{tempo(horas * 3600).replace(" 00 min", "")} no relógio, e a correção só no fim. Dá para pausar.{feitas > 0 && " Ao encerrar, as respostas novas ficam no lugar das que você já deu."}</p>
      {ultima && <p><strong>Última vez: {ultima.acertos} de {ultima.total}, em {tempo(ultima.gasto)}.</strong>{p.gabarito.includes("*") && " As anuladas contam como certas."}</p>}
    </div>
  );
}

// a barra presa embaixo enquanto a prova corre
export function BarraProva({ prova, nome }) {
  const f = useFazendo(prova);
  const [agora, setAgora] = useState(() => Date.now());
  const [acabou, setAcabou] = useState(false);
  const aviso = useRef(null);
  const correndo = !!f && f.resta == null;
  useEffect(() => {
    if (!correndo) return;
    setAgora(Date.now());
    const t = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(t);
  }, [correndo]);
  const resta = f ? restam(f, agora) : 0;
  const esgotado = correndo && resta === 0;
  useEffect(() => {
    if (!esgotado) return;
    encerrar(prova, nome);
    setAcabou(true);
  }, [esgotado, prova, nome]);
  useEffect(() => { if (acabou) aviso.current?.focus(); }, [acabou]);
  if (!f) return acabou ? (
    <div className="barra-prova" role="alertdialog" aria-label="O tempo acabou" tabIndex={-1} ref={aviso}>
      <p><strong>O tempo acabou.</strong> O que você marcou já foi corrigido.</p>
      <button type="button" className="botao" onClick={() => { setAcabou(false); irPara("placar"); }}>Ver a nota</button>
    </div>
  ) : null;
  const p = provasResolvidas.find((x) => x.id === prova);
  const total = p.gabarito.replaceAll("*", "").length, marcadas = placar(p, f.r).feitas, faltam = total - marcadas;
  const { fim: _, resta: __, ...parada } = f;
  const fechar = () => {
    if (!confirm(faltam ? `Encerrar e corrigir? ${faltam === 1 ? "Falta 1 questão" : `Faltam ${faltam} questões`} em branco.` : "Encerrar e corrigir a prova?")) return;
    encerrar(prova, nome);
    requestAnimationFrame(() => irPara("placar"));
  };
  return (
    <div className="barra-prova" role="region" aria-label="Prova em andamento">
      <p><b role="timer" data-pouco={resta < 600 || undefined}>{relogio(resta)}</b> <span>{f.resta != null ? "Pausada" : `${marcadas} de ${total} marcadas`}</span></p>
      <div>
        <button type="button" className="botao secundario" onClick={() => gravar("fazendo", f.resta != null ? { ...parada, fim: Date.now() + f.resta * 1000 } : { ...parada, resta: restam(f, Date.now()) })}>{f.resta != null ? "Continuar" : "Pausar"}</button>
        <button type="button" className="botao" onClick={fechar}>Encerrar</button>
      </div>
    </div>
  );
}

export function Desistir() {
  return <button type="button" className="botao secundario" onClick={() => { if (confirm("Desistir desta prova? O que você marcou nela será apagado, sem nota.")) { gravar("fazendo", null); requestAnimationFrame(() => irPara("placar")); } }}>Desistir da prova</button>;
}
