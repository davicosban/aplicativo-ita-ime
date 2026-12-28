"use client";
import { useState } from "react";
import { numero } from "@/data/ensaiar";
import { snell } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta, Vetor, f1 } from "./pecas";

const n = numero, L = 380;
const casos = [["ar-agua", "Ar → água", 1, 1.33], ["agua-ar", "Água → ar", 1.33, 1], ["ar-vidro", "Ar → vidro", 1, 1.5], ["vidro-ar", "Vidro → ar", 1.5, 1], ["diamante-ar", "Diamante → ar", 2.42, 1]];

export function Refracao() {
  const [v, setV] = useState({ n1: 1, n2: 1.33, i: 45 });
  const s = snell(v), mudar = (k) => (x) => setV({ ...v, [k]: x });
  const g = (a) => (a * Math.PI) / 180, si = Math.sin(g(v.i)), ci = Math.cos(g(v.i)), sr = Math.sin(g(s.r ?? 0)), cr = Math.cos(g(s.r ?? 0));
  const caso = casos.find(([, , a, b]) => a === v.n1 && b === v.n2)?.[0];
  const arco = (a, y, x) => `M0,${y * 110}A110,110 0 0 ${x * y > 0 ? 0 : 1} ${f1(x * 110 * Math.sin(g(a)))},${f1(y * 110 * Math.cos(g(a)))}`;
  const tom = (x) => ({ fillOpacity: 0.04 + (x - 1) * 0.2 });
  return (
    <div className="graf ens">
      <Escolha legenda="Meios" opcoes={casos} valor={caso} mudar={(id) => { const [, , n1, n2] = casos.find((c) => c[0] === id); setV({ ...v, n1, n2 }); }} />
      <div className="graf-quadro">
        <svg viewBox="-460 -410 920 820" role="img" aria-label={`Raio incide a ${n(v.i)} graus. ${s.total ? "Reflexão total" : `Refrata a ${n(s.r)} graus`}`}>
          <rect className="ens-meio" x="-460" y="-410" width="920" height="410" style={tom(v.n1)} /><rect className="ens-meio" x="-460" y="0" width="920" height="410" style={tom(v.n2)} />
          <path className="opt-eixo" d="M-460,0H460" /><path className="ens-arco" strokeDasharray="10 10" d="M0,-400V400" />
          <path className="ens-arco" d={arco(v.i, -1, -1)} />{!s.total && <path className="ens-arco" d={arco(s.r, 1, 1)} />}
          <Vetor x={-L * si} y={-L * ci} dx={L * 0.55 * si} dy={L * 0.55 * ci} cor="ens-b" /><path className="ens-linha-b ens-raio" d={`M${f1(-L * si * 0.5)},${f1(-L * ci * 0.5)}L0,0`} />
          <g style={{ opacity: s.total ? 1 : 0.45 }}><Vetor x={0} y={0} dx={L * si} dy={-L * ci} cor="ens-c" /></g>
          {!s.total && <Vetor x={0} y={0} dx={L * sr} dy={L * cr} cor="ens-a" />}
          <text x="-444" y="-24">n₁ = {n(v.n1)}</text><text x="-444" y="42">n₂ = {n(v.n2)}</text>
        </svg>
        <p className="sim-nota"><span className="ens-nome-b">Raio que chega</span>, <span className="ens-nome-c">raio refletido</span> e <span className="ens-nome-a">raio refratado</span>. Tracejado: a normal. Os ângulos são medidos a partir dela.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={`Incidência de ${n(v.i)}°`}>{s.total ? "Reflexão total" : `Refrata a ${n(s.r)}°`}</Resposta>
        <div className="graf-coefs">
          <Regua rotulo={<><i>i</i> = {n(v.i)}°</>} nome="Ângulo de incidência" texto={`${n(v.i)} graus`} valor={v.i} de={0} ate={89} ima={5} alvos={s.limite ? [Number(s.limite.toFixed(2))] : []} mudar={mudar("i")} />
          <Regua rotulo={<><i>n</i><sub>1</sub> = {n(v.n1)}</>} nome="Índice do meio de cima" texto={n(v.n1)} valor={v.n1} de={1} ate={2.5} ima={0.1} alvos={[1.33, 2.42]} mudar={mudar("n1")} />
          <Regua rotulo={<><i>n</i><sub>2</sub> = {n(v.n2)}</>} nome="Índice do meio de baixo" texto={n(v.n2)} valor={v.n2} de={1} ate={2.5} ima={0.1} alvos={[1.33, 2.42]} mudar={mudar("n2")} />
        </div>
        <Contas linhas={[
          ["Lei de Snell", "n_{1} · sen i = n_{2} · sen r", s.total ? `sen r ≈ ${n((v.n1 * si) / v.n2)}: passa de 1, não existe r` : `${n(v.n1)} · sen ${n(v.i)}° = ${n(v.n2)} · sen r → r ≈ ${n(s.r)}°`],
          ["Ângulo limite", s.limite ? `sen L = n_{2} ÷ n_{1} → L ≈ ${n(s.limite)}°` : "Não há: só existe indo para um índice menor"],
        ]} />
        <p>{v.i === 0 || v.n1 === v.n2 ? "O raio passa sem desviar." : s.total ? "Passou do ângulo limite: toda a luz volta. É o que prende a luz na fibra óptica." : v.n2 > v.n1 ? "Índice maior embaixo: a luz fica mais lenta e se aproxima da normal." : "Índice menor embaixo: a luz fica mais rápida e se afasta da normal."}</p>
      </div>
    </div>
  );
}
