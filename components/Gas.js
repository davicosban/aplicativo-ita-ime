"use client";
import { useId, useState } from "react";
import { gas, igual, numero, topoDe, transformacoes } from "@/data/simular";
import { Conta } from "./Conta";
import { Regua } from "./Regua";

const larg = 1000, alt = 700, T1 = 300;
const inteiro = (x) => numero(Math.round(x)).replace("-", "−");
// joules sem casas: "≈" quando arredondou
const joules = (x) => `${Math.abs(Math.round(x) - x) < 1e-6 ? "=" : "≈"} ${inteiro(x)} J`;
const par = (x) => (x < 0 ? `(${inteiro(x)})` : inteiro(x));

export function Gas() {
  const id = useId();
  const [tipo, setTipo] = useState("isobarica");
  const [v, setV] = useState({ P1: 2, V1: 2, V2: 6, P2: 5 });
  const r = gas({ ...v, tipo, T1 }), { P1, V1 } = v, V2 = r.V2, P2 = r.P2, n = numero;
  const parado = V1 === V2 && P1 === P2;
  const Vm = topoDe(Math.max(V1, V2)), Pm = topoDe(Math.max(P1, P2));
  const x = (q) => (q / Vm) * larg, y = (q) => -(q / Pm) * alt, em = (a, b) => `${x(a).toFixed(1)},${y(b).toFixed(1)}`;
  const caminho = tipo === "isocorica" ? `M${em(V1, P1)}L${em(V1, P2)}` : `M${Array.from({ length: 61 }, (_, i) => { const q = V1 + ((V2 - V1) * i) / 60; return em(q, r.p(q)); }).join("L")}`;
  const area = tipo === "isocorica" ? "" : `${caminho}L${x(V2).toFixed(1)},0L${x(V1).toFixed(1)},0Z`;
  const cresce = V2 > V1;
  const mudou = {
    isobarica: ["Volume e temperatura", `V_{1} ÷ T_{1} = V_{2} ÷ T_{2}: ${n(V1)} ÷ ${T1} = ${n(V2)} ÷ T_{2}`, `T_{2} ${igual(r.T2)} K`],
    isotermica: ["Pressão e volume", `P_{1} · V_{1} = P_{2} · V_{2}: ${n(P1)} · ${n(V1)} = P_{2} · ${n(V2)}`, `P_{2} ${igual(P2)} · 10⁵ Pa`],
    isocorica: ["Pressão e temperatura", `P_{1} ÷ T_{1} = P_{2} ÷ T_{2}: ${n(P1)} ÷ ${T1} = ${n(P2)} ÷ T_{2}`, `T_{2} ${igual(r.T2)} K`],
    adiabatica: ["Pressão e volume", "P_{1} · V_{1}^{γ} = P_{2} · V_{2}^{γ}, com γ = 5 ÷ 3", `P_{2} ≈ ${n(P2)} · 10⁵ Pa e T_{2} ≈ ${n(r.T2)} K`],
  }[tipo];
  const trabalho = {
    isobarica: [`W = P · ΔV = ${n(P1)} · 10⁵ · (${n(V2)} − ${n(V1)}) · 10^{−3} ${joules(r.W)}`],
    isotermica: ["W = n · R · T · ln(V_{2} ÷ V_{1}), com n · R · T = P_{1} · V_{1}", `W = ${n(100 * P1 * V1)} · ln(${n(V2)} ÷ ${n(V1)}) ${joules(r.W)}`],
    isocorica: ["O volume não muda, então W = 0"],
    adiabatica: [`Q = 0, então W = −ΔU ${joules(r.W)}`],
  }[tipo];
  const energia = tipo === "isotermica" ? ["A temperatura não muda, então ΔU = 0"] : ["ΔU = 3 · n · R · ΔT ÷ 2 = 3 · (P_{2} · V_{2} − P_{1} · V_{1}) ÷ 2", `ΔU ${joules(r.dU)}`];
  const resumo = parado ? "Nada mudou" : { isobarica: cresce ? "Recebe calor e expande" : "Perde calor e encolhe", isotermica: cresce ? "Todo o calor vira trabalho" : "Todo o trabalho sai como calor", isocorica: P2 > P1 ? "Todo o calor esquenta o gás" : "O gás esfria e perde calor", adiabatica: cresce ? "Expande e esfria" : "É comprimido e esquenta" }[tipo];
  const controles = [["P1", "Pressão inicial", " · 10⁵ Pa", 1, 5], ["V1", "Volume inicial", " L", 1, 6], tipo === "isocorica" ? ["P2", "Pressão final", " · 10⁵ Pa", 1, 10] : ["V2", "Volume final", " L", 1, 10]];
  return (
    <div className="graf gas">
      <fieldset className="graf-tipos">
        <legend>Transformação</legend>
        {transformacoes.map((t) => <label key={t.id}><input type="radio" name={`${id}-t`} value={t.id} checked={t.id === tipo} onChange={() => setTipo(t.id)} /><span>{t.nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg viewBox={`-90 ${-alt - 60} ${larg + 150} ${alt + 130}`} role="img" aria-label={`Diagrama de pressão por volume: de ${n(P1)} vezes 10 à quinta pascals e ${n(V1)} litros até ${n(P2)} vezes 10 à quinta pascals e ${n(V2)} litros`}>
          <path className="graf-malha" d={[1, 2, 3, 4].map((k) => `M${(k * larg) / 4},0V${-alt}M0,${(-k * alt) / 4}H${larg}`).join("")} />
          <path className="graf-eixos" d={`M0,${-alt}V0H${larg}`} />
          <g className="graf-numeros sim-numeros">
            {[0, 1, 2, 3, 4].map((k) => <text key={k} x={(k * larg) / 4} y="14" dominantBaseline="hanging" textAnchor="middle">{n((k * Vm) / 4)}</text>)}
            {[1, 2, 3, 4].map((k) => <text key={k} x="-12" y={(-k * alt) / 4} dominantBaseline="central" textAnchor="end">{n((k * Pm) / 4)}</text>)}
          </g>
          <g>
            <path className="tit-faixa" d={area} />
            <path className="graf-curva" d={caminho} />
            <circle className="graf-marca" cx={x(V1)} cy={y(P1)} r="13" />
            <circle className="sim-bola" cx={x(V2)} cy={y(P2)} r="15" />
          </g>
        </svg>
        <p className="sim-nota">Na vertical, P em 10⁵ Pa. Na horizontal, V em litros. Círculo vazio: início. Círculo cheio: fim. A área pintada é o módulo do trabalho.</p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><small>{transformacoes.find((t) => t.id === tipo).fixo}</small><output>{resumo}</output></p>
        <div className="graf-coefs">
          {controles.map(([k, nome, u, de, ate]) => <Regua key={k} rotulo={<><i>{k[0]}</i><sub>{k[1]}</sub> = {n(v[k])}{k[0] === "V" && u}</>} nome={nome} texto={`${n(v[k])}${u}`} valor={v[k]} de={de} ate={ate} ima={0.5} alvos={k === "V2" ? [V1] : k === "P2" ? [P1] : []} mudar={(q) => setV({ ...v, [k]: q })} />)}
        </div>
        <dl className="graf-ler sim-contas">
          {[mudou, ["Trabalho feito pelo gás", ...trabalho], ["Energia interna", ...energia], ["Primeira lei", `Q = ΔU + W = ${inteiro(r.dU)} + ${par(r.W)} ${joules(r.Q)}`]].map(([nome, ...l]) => <div key={nome}><dt>{nome}</dt>{l.map((t) => <dd key={t}><Conta t={t} /></dd>)}</div>)}
        </dl>
      </div>
    </div>
  );
}
