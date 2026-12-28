"use client";
import { useState } from "react";
import { numero, somas } from "@/data/ensaiar";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta } from "./pecas";

const larg = 1000, alt = 520;

export function Dados() {
  const [n, setN] = useState(2);
  const [soma, setSoma] = useState(7);
  const [saiu, setSaiu] = useState({}); // soma: quantas vezes
  const [ultimo, setUltimo] = useState(null);
  const teoria = somas(n), alvo = teoria.find((s) => s.soma === soma);
  const total = Object.values(saiu).reduce((a, b) => a + b, 0), parte = (s) => (total ? (saiu[s] ?? 0) / total : 0);
  const topo = Math.max(...teoria.map((s) => s.chance)) * 1.6, passo = larg / teoria.length;
  const y = (c) => -Math.min(1, c / topo) * alt;
  const limpar = () => { setSaiu({}); setUltimo(null); };
  const lancar = (vezes) => {
    const novo = { ...saiu };
    let faces;
    for (let i = 0; i < vezes; i++) {
      faces = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6));
      const s = faces.reduce((a, b) => a + b, 0);
      novo[s] = (novo[s] ?? 0) + 1;
    }
    setSaiu(novo);
    setUltimo(faces);
  };
  const pc = (x) => `${numero(x * 100)}%`;
  return (
    <div className="graf ens">
      <Escolha legenda="Quantos dados" opcoes={[[1, "Um"], [2, "Dois"], [3, "Três"]]} valor={n} mudar={(v) => { setN(v); setSoma({ 1: 6, 2: 7, 3: 10 }[v]); limpar(); }} />
      <div className="graf-quadro">
        <svg viewBox={`-20 ${-alt - 30} ${larg + 40} ${alt + 100}`} role="img" aria-label={`Barras: o que saiu em ${total} lançamentos. Linhas: a chance calculada. Soma ${soma}: chance de ${pc(alvo.chance)}, saiu ${pc(parte(soma))}.`}>
          {teoria.map((s, i) => (
            <g key={s.soma}>
              <rect className={s.soma === soma ? "ens-b" : "ens-a"} x={i * passo + passo * 0.12} width={passo * 0.76} y={y(parte(s.soma))} height={-y(parte(s.soma))} />
              <path className="ens-esperado" d={`M${i * passo + passo * 0.04},${y(s.chance)}h${passo * 0.92}`} />
              <text x={(i + 0.5) * passo} y="38" textAnchor="middle" className={s.soma === soma ? "ens-nome-b" : undefined}>{s.soma}</text>
            </g>
          ))}
          <path className="opt-eixo" d={`M0,0H${larg}`} />
        </svg>
        <p className="sim-nota">Barras: o que saiu. Traços: a chance calculada. Embaixo, a soma dos dados.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={total ? `Último lançamento: ${ultimo.join(" + ")}` : "Nenhum lançamento ainda"}>{total.toLocaleString("pt-BR")} {total === 1 ? "lançamento" : "lançamentos"}</Resposta>
        <p className="acoes">
          {[1, 10, 100, 1000].map((v) => <button key={v} type="button" className={`botao${v === 1 ? "" : " secundario"}`} onClick={() => lancar(v)}>{v === 1 ? "Lançar" : `+ ${v.toLocaleString("pt-BR")}`}</button>)}
          <button type="button" className="botao secundario" disabled={!total} onClick={limpar}>Limpar</button>
        </p>
        <div className="graf-coefs"><Regua rotulo={<>soma {soma}</>} nome="Soma em destaque" texto={`soma ${soma}`} valor={soma} de={teoria[0].soma} ate={teoria.at(-1).soma} ima={1} mudar={(v) => setSoma(Math.round(v))} /></div>
        <Contas linhas={[
          [`Chance de sair ${soma}`, `${alvo.casos} ÷ ${6 ** n} ≈ ${pc(alvo.chance)}`],
          ["Saiu até agora", total ? `${saiu[soma] ?? 0} ÷ ${total} ≈ ${pc(parte(soma))}` : "lance os dados"],
        ]} />
      </div>
    </div>
  );
}
