"use client";
import { useState } from "react";
import { numero, selecao } from "@/data/ensaiar";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta } from "./pecas";

const larg = 1000, alt = 600, G = 60;
const casos = [
  ["nenhuma", "Sem seleção", { p: 0.3, AA: 1, Aa: 1, aa: 1 }],
  ["recessivo", "Contra aa", { p: 0.3, AA: 1, Aa: 1, aa: 0.5 }],
  ["dominante", "Contra o alelo A", { p: 0.9, AA: 0.7, Aa: 0.7, aa: 1 }],
  ["hetero", "Vantagem do Aa", { p: 0.1, AA: 0.8, Aa: 1, aa: 0.4 }],
];

export function Selecao() {
  const [v, setV] = useState(casos[1][2]);
  const caso = casos.find(([, , c]) => ["AA", "Aa", "aa"].every((k) => c[k] === v[k]))?.[0];
  const lista = selecao(v, G), fim = lista.at(-1), pc = (x) => `${numero(x * 100)}%`, q = 1 - v.p;
  const linha = (f) => lista.map((p, i) => `${i ? "L" : "M"}${((i / G) * larg).toFixed(1)},${(-f(p) * alt).toFixed(1)}`).join("");
  const mudou = fim - v.p;
  return (
    <div className="graf ens">
      <Escolha legenda="Situação" opcoes={casos} valor={caso} mudar={(id) => setV(casos.find((c) => c[0] === id)[2])} />
      <div className="graf-quadro">
        <svg viewBox={`-145 ${-alt - 40} ${larg + 285} ${alt + 130}`} role="img" aria-label={`Frequência do alelo A: começa em ${pc(v.p)} e chega a ${pc(fim)} em ${G} gerações`}>
          <path className="graf-malha" d={[0.25, 0.5, 0.75, 1].map((k) => `M0,${-k * alt}H${larg}`).join("")} />
          <path className="graf-eixos" d={`M0,${-alt}V0H${larg}`} />
          {[0, 50, 100].map((k) => <text key={k} x="-16" y={(-k / 100) * alt} dominantBaseline="central" textAnchor="end">{k}%</text>)}
          {[0, 20, 40, 60].map((k) => <text key={k} x={(k / G) * larg} y="44" textAnchor="middle">{k}</text>)}
          <path className="ens-linha-b" d={linha((p) => 1 - p)} /><path className="ens-linha-a" d={linha((p) => p)} />
          <text className="ens-nome-a" x={larg + 20} y={-Math.max(0.05, Math.min(0.95, Math.abs(fim - 0.5) < 0.06 ? fim + (fim >= 0.5 ? 0.06 : -0.06) : fim)) * alt} dominantBaseline="central">A</text>
          <text className="ens-nome-b" x={larg + 20} y={-Math.max(0.05, Math.min(0.95, Math.abs(fim - 0.5) < 0.06 ? 1 - fim - (fim >= 0.5 ? 0.06 : -0.06) : 1 - fim)) * alt} dominantBaseline="central">a</text>
        </svg>
        <p className="sim-nota">Na vertical, a frequência de cada alelo. Na horizontal, as gerações.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={`Alelo A em ${G} gerações`}>{pc(v.p)} → {pc(fim)}</Resposta>
        <div className="graf-coefs">
          <Regua rotulo={<><i>p</i> = {numero(v.p)}</>} nome="Frequência inicial do alelo A" texto={pc(v.p)} valor={v.p} de={0.01} ate={0.99} ima={0.1} mudar={(x) => setV({ ...v, p: x })} />
          {["AA", "Aa", "aa"].map((k) => <Regua key={k} rotulo={<>{k}: {pc(v[k])}</>} nome={`Chance de ${k} deixar descendentes`} texto={pc(v[k])} valor={v[k]} de={0.1} ate={1} ima={0.1} mudar={(x) => setV({ ...v, [k]: x })} />)}
        </div>
        <p>{Math.abs(mudou) < 0.0005 ? "As frequências não mudam: é o equilíbrio de Hardy-Weinberg." : v.Aa > v.AA && v.Aa > v.aa ? "O heterozigoto leva vantagem, e os dois alelos continuam na população. É o caso da anemia falciforme onde há malária." : v.AA >= v.Aa && v.aa < v.Aa ? "O alelo a diminui, mas não some logo: ele se esconde nos heterozigotos Aa." : mudou < 0 ? "O alelo A diminui a cada geração." : "O alelo A aumenta a cada geração."}</p>
        <Contas linhas={[
          ["Alelos no começo", `p = ${numero(v.p)}; q = 1 − p = ${numero(q)}`],
          ["Genótipos no começo", `AA: p^{2} ≈ ${pc(v.p * v.p)}`, `Aa: 2pq ≈ ${pc(2 * v.p * q)}`, `aa: q^{2} ≈ ${pc(q * q)}`],
        ]} />
        <p className="sim-regra">Vale para população grande, com cruzamentos ao acaso, sem mutação nem migração. As porcentagens de AA, Aa e aa comparam a chance de cada um deixar descendentes.</p>
      </div>
    </div>
  );
}
