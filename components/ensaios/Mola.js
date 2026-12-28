"use client";
import { useEffect, useState } from "react";
import { igual, numero } from "@/data/ensaiar";
import { mola } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Resposta, f1 } from "./pecas";

const n = numero, J = 6; // segundos no gráfico

export function Mola() {
  const [v, setV] = useState({ m: 1, k: 20, A: 0.3 });
  const [t, setT] = useState(0);
  const [solta, setSolta] = useState(false);
  const r = mola(v), e = r.em(t);
  useEffect(() => {
    if (!solta) return;
    let q, inicio;
    const andar = (agora) => { inicio ??= agora; const x = (agora - inicio) / 1000; if (x >= J) { setT(J); return setSolta(false); } setT(x); q = requestAnimationFrame(andar); };
    q = requestAnimationFrame(andar);
    return () => cancelAnimationFrame(q);
  }, [solta]);
  const mudar = (k) => (x) => { setSolta(false); setT(0); setV({ ...v, [k]: x }); };
  const bx = 560 + e.x * 600, voltas = 12, ini = 30, fim = bx - 55;
  const zig = `M${ini},-50${Array.from({ length: voltas }, (_, i) => `L${f1(ini + ((i + 0.5) / voltas) * (fim - ini))},${i % 2 ? -76 : -24}`).join("")}L${f1(fim)},-50`;
  const gx = (s) => (s / J) * 1000, gy = (x) => 260 - x * 230;
  const parte = r.E ? e.Ec / r.E : 0;
  return (
    <div className="graf ens">
      <div className="graf-quadro">
        <svg viewBox="-20 -130 1040 740" role="img" aria-label={`Bloco preso a uma mola, em x = ${n(e.x)} m no instante ${n(t)} s. Período de ${n(r.T)} s`}>
          <path className="ens-parede" d="M0,-120V0H1000" /><path className="ens-ceviana" d={zig} />
          <path className="ens-arco" strokeDasharray="8 8" d="M560,-120V30" /><text x="560" y="58" textAnchor="middle">x = 0</text>
          <rect className="ens-b" x={f1(bx - 55)} y="-100" width="110" height="97" />
          <path className="opt-eixo" d="M0,260H1000" /><path className="ens-linha-a ens-fino" d={Array.from({ length: 601 }, (_, i) => `${i ? "L" : "M"}${f1((i / 600) * 1000)},${f1(gy(r.em((i / 600) * J).x))}`).join("")} />
          <circle className="ens-b" cx={f1(gx(t))} cy={f1(gy(e.x))} r="15" />
          <text x="0" y="132">x</text><text x="1000" y="420" textAnchor="end">{J} s</text><text x="0" y="420">0</text>
          <rect className="ens-b" x="0" y="470" width={f1(1000 * parte)} height="46" /><rect className="ens-a" x={f1(1000 * parte)} y="470" width={f1(1000 * (1 - parte))} height="46" />
          <text className="ens-nome-b" x="0" y="566">cinética</text><text className="ens-nome-a" x="1000" y="566" textAnchor="end">potencial</text>
        </svg>
        <p className="sim-nota">Em cima, o bloco. No meio, a posição em 6 segundos. Embaixo, a divisão da energia.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre="Período">T {igual(r.T)} s</Resposta>
        <div className="graf-coefs">
          <Regua rotulo={<><i>m</i> = {n(v.m)} kg</>} nome="Massa" texto={`${n(v.m)} kg`} valor={v.m} de={0.5} ate={5} ima={0.5} mudar={mudar("m")} />
          <Regua rotulo={<><i>k</i> = {n(v.k)} N/m</>} nome="Constante da mola" texto={`${n(v.k)} N/m`} valor={v.k} de={5} ate={100} ima={5} mudar={mudar("k")} />
          <Regua rotulo={<><i>A</i> = {n(v.A)} m</>} nome="Amplitude" texto={`${n(v.A)} m`} valor={v.A} de={0.1} ate={0.5} ima={0.1} mudar={mudar("A")} />
        </div>
        <p className="acoes"><button type="button" className="botao" onClick={() => { if (!solta) setT(0); setSolta(!solta); }}>{solta ? "Parar" : "Soltar"}</button></p>
        <Contas linhas={[
          ["Período", `T = 2π√(m ÷ k) ${igual(r.T)} s`],
          ["Frequência", `f = 1 ÷ T ${igual(1 / r.T)} Hz`],
          ["Velocidade máxima, em x = 0", `v = A · √(k ÷ m) ${igual(r.vmax)} m/s`],
          ["Energia total", `kA^{2} ÷ 2 ${igual(r.E)} J`],
        ]} />
        <p className="sim-regra">Mude só a amplitude: o período não muda. Conta sem atrito.</p>
      </div>
    </div>
  );
}
