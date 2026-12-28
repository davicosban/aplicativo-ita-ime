"use client";
import { useState } from "react";
import { equilibrio, numero } from "@/data/ensaiar";
import { Regua } from "../Regua";
import { Contas, Resposta } from "./pecas";

// 30 moléculas de N2O4 em uma grade torta de 10 por 3, fora de ordem para se separarem espalhadas
const lugares = Array.from({ length: 30 }, (_, i) => { const k = (i * 7) % 30; return [((k % 10) + 0.5 + 0.35 * Math.sin(k * 5)) / 10, (Math.floor(k / 10) + 0.5 + 0.28 * Math.cos(k * 3)) / 3]; });
const W = 460, H = 520;

export function Equilibrio() {
  const [v, setV] = useState({ t: 25, P: 1 });
  const [antes, setAntes] = useState(null); // [o que mudou, para onde]
  const r = equilibrio(v), n = numero;
  const quebradas = Math.round(r.alfa * lugares.length);
  // altura do êmbolo em escala logarítmica: o volume real varia mais de 15 vezes
  const h = 150 + ((Math.log(r.volume) - Math.log(330)) / (Math.log(7200) - Math.log(330))) * (H - 170);
  const mudar = (k) => (x) => {
    if (x !== v[k]) setAntes([k, x > v[k]]);
    setV({ ...v, [k]: x });
  };
  const efeito = !antes ? "Mude a temperatura ou a pressão"
    : antes[0] === "t" ? (antes[1] ? "Aqueceu: forma NO₂ e absorve calor" : "Esfriou: forma N₂O₄ e libera calor")
      : antes[1] ? "Apertou: forma N₂O₄, com menos mols" : "Aliviou: forma NO₂, com mais mols";
  return (
    <div className="graf ens equil">
      <div className="graf-quadro">
        <svg viewBox={`${-W / 2 - 170} ${-H - 70} ${W + 340} ${H + 100}`} role="img" aria-label={`Cilindro com ${lugares.length - quebradas} moléculas de N₂O₄ inteiras e ${quebradas} separadas em duas de NO₂`}>
          <rect className="ens-gas" x={-W / 2} y={-h} width={W} height={h} style={{ fillOpacity: Math.min(0.5, 0.06 + r.no2 * 0.45) }} />
          {lugares.map(([x, y], i) => {
            const cx = (x - 0.5) * (W - 20), cy = -8 - y * (h - 30);
            return i < quebradas
              ? <g key={i} className="ens-b"><circle cx={cx - 13} cy={cy - 6} r="9" /><circle cx={cx + 13} cy={cy + 7} r="9" /></g>
              : <g key={i} className="ens-a"><circle cx={cx - 8} cy={cy} r="9" /><circle cx={cx + 8} cy={cy} r="9" /></g>;
          })}
          <path className="ens-parede" d={`M${-W / 2},${-H - 40}V0H${W / 2}V${-H - 40}`} />
          <path className="ens-embolo" d={`M${-W / 2 + 8},${-h - 9}H${W / 2 - 8}M0,${-h - 9}V${-H - 60}`} />
        </svg>
        <p className="sim-nota"><span className="ens-nome-a">Pares grudados: N₂O₄, incolor.</span> <span className="ens-nome-b">Separadas: NO₂, castanho.</span> A altura do êmbolo não está em escala.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre="N₂O₄ ⇌ 2 NO₂, ΔH = +57,2 kJ/mol">{efeito}</Resposta>
        <div className="graf-coefs">
          <Regua rotulo={<><i>t</i> = {n(v.t)} °C</>} nome="Temperatura" texto={`${n(v.t)} graus Celsius`} valor={v.t} de={25} ate={100} ima={5} mudar={mudar("t")} />
          <Regua rotulo={<><i>P</i> = {n(v.P)} atm</>} nome="Pressão total" texto={`${n(v.P)} atm`} valor={v.P} de={0.1} ate={1} ima={0.1} mudar={mudar("P")} />
        </div>
        <Contas linhas={[
          ["Quanto do N₂O₄ se separou", `α = √(K_{p} ÷ (K_{p} + 4P)) ≈ ${n(r.alfa * 100)}%`],
          ["Pressões parciais", `NO₂ ≈ ${n(r.no2)} atm; N₂O₄ ≈ ${n(r.n2o4)} atm`],
          ["Constante", `K_{p} = P(NO₂)^{2} ÷ P(N₂O₄) ≈ ${n(r.Kp)}`, antes?.[0] === "P" ? "Só a pressão mudou: K_{p} é a mesma" : "K_{p} só muda com a temperatura"],
        ]} />
      </div>
    </div>
  );
}
