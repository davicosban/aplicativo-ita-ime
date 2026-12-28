"use client";
import { useMemo, useState } from "react";
import { igual, numero } from "@/data/ensaiar";
import { cargas, linhasDeCampo } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta, f1 } from "./pecas";

const n = numero, S = 210, B = [500, 370];
const casos = [["opostas", "Opostas", 3, -3], ["iguais", "Iguais", 3, 3], ["maior", "Uma maior", 4, -1], ["so", "Uma só", 4, 0]];

export function Campo() {
  const [v, setV] = useState({ q1: 3, q2: -3, d: 1 });
  const r = cargas(v), mudar = (k) => (x) => setV({ ...v, [k]: x });
  const linhas = useMemo(() => linhasDeCampo(v.q1, v.q2, S, B), [v.q1, v.q2]);
  const caso = casos.find(([, , a, b]) => a === v.q1 && b === v.q2)?.[0];
  const nx = r.nulo === null ? null : -S + (r.nulo / v.d) * 2 * S, cabe = nx !== null && Math.abs(nx) < B[0] - 20;
  // uma seta no meio do trecho visível de cada linha
  const seta = (l) => {
    const vis = l.filter(([x, y]) => Math.abs(x) < B[0] - 30 && Math.abs(y) < B[1] - 30), i = Math.floor(vis.length * 0.5), [a, b] = [vis[i - 1], vis[i]];
    if (vis.length < 6) return null;
    const m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = ((b[0] - a[0]) / m) * 11, uy = ((b[1] - a[1]) / m) * 11;
    return `M${f1(b[0] + ux)},${f1(b[1] + uy)}L${f1(b[0] - ux - uy)},${f1(b[1] - uy + ux)}L${f1(b[0] - ux + uy)},${f1(b[1] - uy - ux)}Z`;
  };
  const sinal = (q) => (q > 0 ? "+" : q < 0 ? "−" : "0");
  return (
    <div className="graf ens ens-firme">
      <Escolha legenda="Cargas" opcoes={casos} valor={caso} mudar={(id) => { const [, , q1, q2] = casos.find((c) => c[0] === id); setV({ ...v, q1, q2 }); }} />
      <div className="graf-quadro">
        <svg viewBox={`${-B[0]} ${-B[1]} ${2 * B[0]} ${2 * B[1]}`} role="img" aria-label={`Linhas de campo de duas cargas, de ${n(v.q1)} e ${n(v.q2)} microcoulombs`}>
          {linhas.map((l, i) => <path key={i} className="ens-campo" d={`M${l.map((p) => p.map(f1).join(",")).join("L")}`} />)}
          {linhas.map((l, i) => { const s = seta(l); return s && <path key={i} className="ens-campo-ponta" d={s} />; })}
          {[[-S, v.q1], [S, v.q2]].map(([x, q]) => <g key={x}><circle className={q > 0 ? "ens-b" : q < 0 ? "ens-a" : "ens-neutra"} cx={x} r="34" /><text className="ens-sinal" x={x} textAnchor="middle" dominantBaseline="central">{sinal(q)}</text></g>)}
          {cabe && <path className="ens-nulo" d={`M${f1(nx - 16)},-16l32,32m0,-32l-32,32`} />}
        </svg>
        <p className="sim-nota"><span className="ens-nome-b">Laranja: positiva.</span> <span className="ens-nome-a">Azul: negativa.</span> {nx === null ? "Quanto mais juntas as linhas, mais forte o campo." : cabe ? "O X marca onde o campo é zero." : "O ponto de campo zero ficou fora do quadro."}</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={v.q1 && v.q2 ? (v.q1 * v.q2 > 0 ? "As cargas se repelem com" : "As cargas se atraem com") : "Com uma carga só"}>{v.q1 && v.q2 ? `${n(r.F)} N` : "não há força"}</Resposta>
        <div className="graf-coefs">
          {["q1", "q2"].map((k, i) => <Regua key={k} rotulo={<><i>q</i><sub>{i + 1}</sub> = {n(v[k])} μC</>} nome={`Carga ${i + 1}`} texto={`${n(v[k])} microcoulombs`} valor={v[k]} de={-5} ate={5} ima={1} mudar={mudar(k)} />)}
          <Regua rotulo={<><i>d</i> = {n(v.d)} m</>} nome="Distância" texto={`${n(v.d)} metros`} valor={v.d} de={0.1} ate={2} ima={0.1} mudar={mudar("d")} />
        </div>
        <Contas linhas={[
          ["Lei de Coulomb", "F = k · |q_{1} · q_{2}| ÷ d^{2}", `k = 9 · 10^{9} N·m^{2}/C^{2}; F ${igual(r.F)} N`],
          ["Onde o campo é zero", r.nulo === null ? "Em nenhum ponto" : `A ${n(Math.abs(r.nulo))} m de q_{1}, ${r.nulo > 0 && r.nulo < v.d ? "entre as duas" : r.nulo < 0 ? "à esquerda dela" : "depois de q_{2}"}`],
        ]} />
        <p className="sim-regra">As linhas saem da carga positiva e chegam na negativa, sem se cruzar. O desenho mantém as cargas no lugar: a distância muda a força, não a forma das linhas.</p>
      </div>
    </div>
  );
}
