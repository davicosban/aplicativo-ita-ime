"use client";
import { useState } from "react";
import { numero } from "@/data/ensaiar";
import { isotopos } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta, f1 } from "./pecas";

const N = 400, n = numero;

export function MeiaVida() {
  const [id, setId] = useState("c14");
  const [x, setX] = useState(1); // meias-vidas passadas
  const s = isotopos.find((i) => i.id === id), resto = 0.5 ** x, vivos = Math.round(N * resto);
  const X = (k) => 480 + (k / 6) * 520, Y = (f) => 400 - f * 400;
  return (
    <div className="graf ens">
      <Escolha legenda="Isótopo" opcoes={isotopos.map((i) => [i.id, i.nome])} valor={id} mudar={setId} />
      <div className="graf-quadro">
        <svg viewBox="-15 -30 1050 500" role="img" aria-label={`Restam ${vivos} de ${N} átomos depois de ${n(x)} meias-vidas`}>
          {Array.from({ length: N }, (_, i) => <circle key={i} className={(i * 167) % N < vivos ? "ens-b" : "ens-gasto"} cx={(i % 20) * 18 + 9} cy={Math.floor(i / 20) * 20 + 10} r="7" />)}
          <path className="graf-malha" d={[1, 2, 3, 4, 5, 6].map((k) => `M${f1(X(k))},0V400`).join("")} /><path className="graf-eixos" d="M480,0V400H1000" />
          <path className="ens-linha-b" d={Array.from({ length: 61 }, (_, i) => `${i ? "L" : "M"}${f1(X(i / 10))},${f1(Y(0.5 ** (i / 10)))}`).join("")} />
          <path className="ens-arco" strokeDasharray="8 8" d={`M480,${f1(Y(resto))}H${f1(X(x))}V400`} /><circle className="ens-a" cx={f1(X(x))} cy={f1(Y(resto))} r="15" />
          {[0, 2, 4, 6].map((k) => <text key={k} x={f1(X(k))} y="446" textAnchor="middle">{k}</text>)}
          {[[1, "100%"], [0.5, "50%"]].map(([f, t]) => <text key={t} x="472" y={Y(f) + (f === 1 ? 12 : 0)} textAnchor="end" dominantBaseline="central" className="ens-escala">{t}</text>)}
        </svg>
        <p className="sim-nota">À esquerda, 400 átomos; os apagados já decaíram. À direita, quanto resta depois de cada meia-vida.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={`Depois de ${n(x * s.meia)} ${s.unidade}`}>Restam {n(resto * 100)}%</Resposta>
        <div className="graf-coefs ens-largo"><Regua rotulo={`${n(x)} ${x === 1 ? "meia-vida" : "meias-vidas"}`} nome="Meias-vidas passadas" texto={`${n(x)} meias-vidas`} valor={x} de={0} ate={6} ima={1} mudar={setX} /></div>
        <Contas linhas={[
          ["Meia-vida", `${n(s.meia)} ${s.unidade}`],
          ["Conta", `N = N_{0} ÷ 2^{${n(x)}} ≈ ${n(resto * 100)}% de N_{0}`],
          ["O que acontece no núcleo", s.decai],
          ["Para que se conhece", s.uso],
        ]} />
        <p className="sim-regra">Não dá para saber qual átomo vai decair, só quantos, em média. Calor, pressão e reações químicas não mudam a meia-vida.</p>
      </div>
    </div>
  );
}
