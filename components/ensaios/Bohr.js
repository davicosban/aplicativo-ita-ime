"use client";
import { useState } from "react";
import { numero } from "@/data/ensaiar";
import { nivel, salto } from "@/data/exatas";
import { Contas, Escolha, Resposta, f1 } from "./pecas";

const camadas = [1, 2, 3, 4, 5, 6].map((k) => [k, String(k)]), raio = (k) => 50 + k * 58, n = numero;

export function Bohr() {
  const [de, setDe] = useState(3);
  const [para, setPara] = useState(2);
  const s = salto(de, para), [a, b] = [raio(de), raio(para)];
  // a onda sai para a direita na emissão e chega na absorção
  const onda = `M${Array.from({ length: 61 }, (_, i) => `${f1(430 + i * 3)},${f1(-Math.sin((i / 60) * Math.PI * 8) * 24)}`).join("L")}`;
  const cor = s?.cor?.[1], nm = s && (s.nm < 1000 ? Math.round(s.nm) : Math.round(s.nm / 10) * 10).toLocaleString("pt-BR");
  return (
    <div className="graf ens">
      <Escolha legenda="O elétron sai da camada" opcoes={camadas} valor={de} mudar={setDe} />
      <Escolha legenda="E vai para a camada" opcoes={camadas} valor={para} mudar={setPara} />
      <div className="graf-quadro">
        <svg viewBox="-415 -415 1065 830" role="img" aria-label={s ? `Salto da camada ${de} para a ${para}: ${s.emite ? "emite" : "absorve"} ${s.faixa}, ${nm} nanômetros` : "O elétron não muda de camada"}>
          {camadas.map(([k]) => <circle key={k} className="ens-arco ens-vazio" data-viva={k === de || k === para || undefined} r={raio(k)} />)}
          <circle className="ens-b" r="26" /><text className="ens-sinal" textAnchor="middle" dominantBaseline="central">+</text>
          {camadas.map(([k]) => <text key={k} x={f1(raio(k) * Math.cos(2.3))} y={f1(raio(k) * Math.sin(2.3))} textAnchor="middle" dominantBaseline="central">{k}</text>)}
          {s && <><circle className="ens-gasto" cx={f1(a * 0.8)} cy={f1(-a * 0.6)} r="17" /><path className="ens-linha-a" strokeDasharray="14 10" d={`M${f1(a * 0.8)},${f1(-a * 0.6)}L${f1(b * 0.8)},${f1(-b * 0.6)}`} /></>}
          <circle className="ens-a" cx={f1(b * 0.8)} cy={f1(-b * 0.6)} r="19" />
          {s && <><path className="ens-onda" style={cor && { stroke: cor }} d={onda} /><path className="ens-campo-ponta" style={cor && { fill: cor }} d={s.emite ? "M642,0l-32,-20v40Z" : "M402,0l32,-20v40Z"} /></>}
        </svg>
        <p className="sim-nota">{s ? `${s.emite ? "Sai um fóton: o elétron perde energia." : "Entra um fóton: o elétron ganha energia."}${s.cor ? "" : " Cinza: o olho não vê."}` : "Escolha duas camadas diferentes."} As distâncias não estão em escala.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={s ? `${s.emite ? "Emite" : "Absorve"} ${s.nm < 1000 ? nm : `${n(s.nm / 1000)} mil`} nm` : "Sem salto"}>{s ? s.faixa[0].toUpperCase() + s.faixa.slice(1) : "Nenhuma luz"}</Resposta>
        <Contas linhas={[
          ["Energia de cada camada", "E_{n} = −13,6 ÷ n^{2} eV", `E_{${de}} ≈ ${n(nivel(de))} eV; E_{${para}} ≈ ${n(nivel(para))} eV`],
          ...(s ? [["Energia do fóton", `|ΔE| ≈ ${n(s.E)} eV`], ["Comprimento de onda", `λ = hc ÷ ΔE ≈ 1240 ÷ ${n(s.E)} ≈ ${nm} nm`], ["Série", `${s.serie}: saltos que envolvem a camada ${Math.min(de, para)}`]] : []),
        ]} />
        <p className="sim-regra">Vale para o hidrogênio. Quanto maior o salto de energia, menor o comprimento de onda. Só a série de Balmer tem luz visível.</p>
      </div>
    </div>
  );
}
