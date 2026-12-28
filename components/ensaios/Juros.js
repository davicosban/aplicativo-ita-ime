"use client";
import { useState } from "react";
import { numero } from "@/data/ensaiar";
import { juros } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Resposta, f1 } from "./pecas";

const W = 1000, H = 560;
const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const curto = (v) => (v >= 1e6 ? `${numero(v / 1e6)} mi` : v >= 1e4 ? `${numero(v / 1e3)} mil` : v.toLocaleString("pt-BR"));

export function Juros() {
  const [v, setV] = useState({ c: 1000, i: 5, n: 24 });
  const r = juros(v), mudar = (k) => (x) => setV({ ...v, [k]: x });
  const bruto = r.compostos / 4, dez = 10 ** Math.floor(Math.log10(bruto)), passo = [1, 2, 2.5, 5, 10].find((p) => p * dez >= bruto) * dez, topo = Math.max(passo, Math.ceil(r.compostos / passo) * passo);
  const X = (n) => (n / v.n) * W, Y = (m) => (-m / topo) * H;
  const curva = (tipo) => Array.from({ length: 61 }, (_, k) => `${k ? "L" : "M"}${f1((k / 60) * W)},${f1(Y(juros({ ...v, n: (k / 60) * v.n })[tipo]))}`).join("");
  return (
    <div className="graf ens">
      <div className="graf-quadro">
        <svg viewBox={`-185 ${-H - 40} ${W + 225} ${H + 105}`} role="img" aria-label={`Depois de ${v.n} meses: ${reais(r.simples)} em juros simples e ${reais(r.compostos)} em juros compostos`}>
          {Array.from({ length: Math.round(topo / passo) + 1 }, (_, k) => <g key={k}><path className="graf-malha" d={`M0,${f1(Y(k * passo))}H${W}`} /><text x="-14" y={f1(Y(k * passo))} textAnchor="end" dominantBaseline="central">{curto(k * passo)}</text></g>)}
          <path className="graf-eixos" d={`M0,${-H}V0H${W}`} />
          <text x="0" y="46" textAnchor="middle">0</text><text x={W} y="46" textAnchor="end">{v.n} {v.n === 1 ? "mês" : "meses"}</text>
          <path className="ens-linha-a" d={curva("simples")} /><path className="ens-linha-b" d={curva("compostos")} />
          <circle className="ens-a" cx={X(v.n)} cy={f1(Y(r.simples))} r="13" /><circle className="ens-b" cx={X(v.n)} cy={f1(Y(r.compostos))} r="13" />
        </svg>
        <p className="sim-nota"><span className="ens-nome-a">Azul: juros simples.</span> <span className="ens-nome-b">Laranja: juros compostos.</span> Na vertical, o total em reais.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre="Diferença entre os dois">{reais(r.compostos - r.simples)}</Resposta>
        <div className="graf-coefs ens-largo">
          <Regua rotulo={`Começo: ${reais(v.c)}`} nome="Valor inicial" texto={reais(v.c)} valor={v.c} de={100} ate={5000} ima={100} mudar={(x) => mudar("c")(Math.round(x))} />
          <Regua rotulo={`Taxa: ${numero(v.i)}% ao mês`} nome="Taxa mensal" texto={`${numero(v.i)}%`} valor={v.i} de={0} ate={15} ima={1} mudar={mudar("i")} />
          <Regua rotulo={`Tempo: ${v.n} ${v.n === 1 ? "mês" : "meses"}`} nome="Tempo em meses" texto={`${v.n} meses`} valor={v.n} de={1} ate={48} ima={1} mudar={(x) => mudar("n")(Math.round(x))} />
        </div>
        <Contas linhas={[
          ["Juros simples", "M = C · (1 + i · n)", reais(r.simples)],
          ["Juros compostos", "M = C · (1 + i)^{n}", reais(r.compostos)],
          ["Tempo para dobrar nos compostos", r.dobra ? `log 2 ÷ log(1 + i) ≈ ${numero(r.dobra)} meses` : "com taxa zero, nunca dobra"],
        ]} />
        <p className="sim-regra">Nos simples, os juros são sempre sobre o valor inicial. Nos compostos, são sobre o total do mês anterior.</p>
      </div>
    </div>
  );
}
