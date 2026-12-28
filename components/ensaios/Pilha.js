"use client";
import { useState } from "react";
import { numero } from "@/data/ensaiar";
import { metais, pilha } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta } from "./pecas";

const volts = (x) => `${x.toFixed(2).replace(".", ",").replace("-", "−")} V`;
const cima = { "^{+}": "⁺", "^{2+}": "²⁺", "^{3+}": "³⁺" };

export function Pilha() {
  const [v, setV] = useState({ e: "zn", d: "cu", ce: 1, cd: 1 });
  const metal = (id) => metais.find((m) => m.id === id), E = metal(v.e), D = metal(v.d);
  const r = pilha({ metal: E, c: v.ce }, { metal: D, c: v.cd }), mudar = (k) => (x) => setV({ ...v, [k]: x });
  const ion = (m) => m.ion.replace(/\^\{[^}]+\}/, (x) => cima[x]);
  const papel = (i) => (r.ddp ? (r.anodo === i ? "ânodo (−)" : "cátodo (+)") : "");
  const s = r.anodo === 0 ? 1 : -1, padrao = v.ce === 1 && v.cd === 1;
  return (
    <div className="graf ens ens-firme">
      <Escolha legenda="Eletrodo da esquerda" opcoes={metais.map((m) => [m.id, m.nome])} valor={v.e} mudar={mudar("e")} />
      <Escolha legenda="Eletrodo da direita" opcoes={metais.map((m) => [m.id, m.nome])} valor={v.d} mudar={mudar("d")} />
      <div className="graf-quadro">
        <svg viewBox="-500 -340 1000 760" role="img" aria-label={r.ddp ? `Pilha de ${E.nome} e ${D.nome}. Os elétrons vão para a ${s > 0 ? "direita" : "esquerda"}` : "Sem diferença de potencial"}>
          <path className="ens-fio" d="M-300,-60V-230H-110M110,-230H300V-60" />
          <rect className="ens-bloco" x="-110" y="-280" width="220" height="100" /><text x="0" y="-228" textAnchor="middle" dominantBaseline="central">{volts(r.ddp)}</text>
          {r.ddp > 0 && [-205, 205].map((x) => <g key={x}><path className="ens-campo-ponta ens-b" d={`M${x + s * 24},-230l${-s * 42},-22v44Z`} /><text className="ens-nome-b" x={x} y="-272" textAnchor="middle">e⁻</text></g>)}
          {[[-300, E, 0], [300, D, 1]].map(([x, m, i]) => (
            <g key={x}>
              <rect className="ens-solucao" x={x - 165} y="60" width="330" height="230" />
              <path className="ens-parede" d={`M${x - 168},-20V292H${x + 168}V-20`} />
              <rect className={r.ddp ? (r.anodo === i ? "ens-a" : "ens-c") : "ens-neutra"} x={x - 38} y="-90" width="76" height="320" />
              <text className="ens-sinal" x={x} y="-20" textAnchor="middle">{m.s}</text>
              <text x={x + (i ? 100 : -100)} y="180" textAnchor="middle">{ion(m)}</text>
              <text className={r.anodo === i ? "ens-nome-a" : "ens-nome-c"} x={x} y="348" textAnchor="middle">{papel(i)}</text>
            </g>
          ))}
          <path className="ens-ponte" d="M-185,150V0H185V150" /><text x="0" y="-26" textAnchor="middle">ponte salina</text>
        </svg>
        <p className="sim-nota">{r.ddp ? "Os elétrons vão do ânodo ao cátodo pelo fio. O ânodo se gasta, e o cátodo ganha massa." : "Os dois lados são iguais: a pilha não funciona."}</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={padrao ? "Diferença de potencial padrão" : "Diferença de potencial"}>{volts(r.ddp)}</Resposta>
        <div className="graf-coefs ens-largo">
          <Regua rotulo={<>[{ion(E)}] = {numero(v.ce)} mol/L</>} nome="Concentração à esquerda" texto={`${numero(v.ce)} mol por litro`} valor={v.ce} de={0.01} ate={2} alvos={[0.1, 0.5, 1]} log mudar={mudar("ce")} />
          <Regua rotulo={<>[{ion(D)}] = {numero(v.cd)} mol/L</>} nome="Concentração à direita" texto={`${numero(v.cd)} mol por litro`} valor={v.cd} de={0.01} ate={2} alvos={[0.1, 0.5, 1]} log mudar={mudar("cd")} />
        </div>
        <Contas linhas={[
          ["Potenciais padrão de redução", `${E.s}: ${volts(E.E)}; ${D.s}: ${volts(D.E)}`],
          ...(r.ddp ? [["No ânodo, oxidação", r.oxida], ["No cátodo, redução", r.reduz], ["Reação global", r.global ?? "O íon passa do lado mais concentrado para o menos concentrado"]] : []),
          ["ddp", E.id === D.id ? "ΔE° = 0" : `ΔE° = E°(maior) − E°(menor) = ${volts(Math.abs(E.E - D.E))}`, ...(padrao ? [] : [`Com as concentrações, por Nernst: ΔE ≈ ${volts(r.ddp)}`])],
        ]} />
        <p className="sim-regra">Quem tem o menor potencial de redução perde elétrons. A 25 °C, o padrão é 1 mol/L nos dois lados.</p>
      </div>
    </div>
  );
}
