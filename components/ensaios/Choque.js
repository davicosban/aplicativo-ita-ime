"use client";
import { useEffect, useState } from "react";
import { igual, numero } from "@/data/ensaiar";
import { choque } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta, Vetor, f1 } from "./pecas";

const n = numero, K = 40; // K: unidades do desenho por metro
const lado = (m) => 46 * Math.cbrt(m);

export function Choque() {
  const [v, setV] = useState({ m1: 2, v1: 6, m2: 4, v2: 0, e: 1 });
  const [t, setT] = useState(null); // segundos desde o começo; null = parado
  const r = choque(v), l1 = lado(v.m1), l2 = lado(v.m2);
  const T = Math.min(2, 380 / (K * Math.max(1, Math.abs(v.v1), Math.abs(v.v2)))), fim = T + 1.6;
  const correndo = t !== null;
  useEffect(() => {
    if (!correndo) return;
    let q, inicio;
    const andar = (agora) => { inicio ??= agora; const x = (agora - inicio) / 1000; if (x > fim) return setT(null); setT(x); q = requestAnimationFrame(andar); };
    q = requestAnimationFrame(andar);
    return () => cancelAnimationFrame(q);
  }, [correndo, fim]);
  const mudar = (k) => (x) => { setT(null); setV({ ...v, [k]: x }); };
  const s = (t ?? 0) - T, antes = s < 0; // o choque é em x = 500
  const x1 = 500 - l1 / 2 + s * K * (antes ? v.v1 : r.d1), x2 = 500 + l2 / 2 + s * K * (antes ? v.v2 : r.d2);
  const esc = 170 / Math.max(1, ...[v.v1, v.v2, r.d1, r.d2].map(Math.abs)), m = (x) => `${n(x)} m/s`;
  const linha = (y, nome, a, b) => (
    <g transform={`translate(0 ${y})`}>
      <text x="0" y="-108">{nome}</text><path className="opt-eixo" d="M0,0H1000" />
      {[[a, 300, l1, "a"], [b, 740, l2, "b"]].map(([vel, x, l, cor]) => (
        <g key={cor}>
          <rect className={`ens-${cor}`} x={f1(x - l / 2)} y={f1(-l)} width={f1(l)} height={f1(l)} />
          <Vetor x={x} y={-128} dx={vel * esc} dy={0} cor={`ens-${cor}`} />
          <text className={`ens-nome-${cor}`} x={x} y="42" textAnchor="middle">{m(vel)}</text>
        </g>
      ))}
    </g>
  );
  const perda = r.antes - r.depois;
  return (
    <div className="graf ens">
      <Escolha legenda="Tipo de choque" opcoes={[[1, "Elástico"], [0.5, "Parcialmente elástico"], [0, "Inelástico"]]} valor={v.e} mudar={mudar("e")} />
      <div className="graf-quadro">
        <svg viewBox="-20 -130 1040 740" role="img" aria-label={r.bate ? `Antes: ${m(v.v1)} e ${m(v.v2)}. Depois: ${m(r.d1)} e ${m(r.d2)}` : "Os corpos não se encontram"}>
          <path className="opt-eixo" d="M0,0H1000" />
          {r.bate && <><rect className="ens-a" x={f1(x1 - l1 / 2)} y={f1(-l1)} width={f1(l1)} height={f1(l1)} /><rect className="ens-b" x={f1(x2 - l2 / 2)} y={f1(-l2)} width={f1(l2)} height={f1(l2)} /></>}
          {!r.bate && <text x="500" y="-40" textAnchor="middle">sem choque</text>}
          {linha(250, "Antes", v.v1, v.v2)}{linha(530, "Depois", r.d1, r.d2)}
        </svg>
        <p className="sim-nota">Setas na mesma escala. Velocidade negativa: para a esquerda.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={r.bate ? "Energia cinética perdida" : "O azul não alcança o laranja"}>{r.bate ? (perda < 0.005 ? "Nenhuma" : `${n(perda)} J de ${n(r.antes)} J`) : "Não há choque"}</Resposta>
        <div className="graf-coefs">
          {[["m1", <><i>m</i><sub>1</sub></>, "Massa do azul", " kg", 1, 10, 1], ["v1", <><i>v</i><sub>1</sub></>, "Velocidade do azul", " m/s", 0, 10, 1], ["m2", <><i>m</i><sub>2</sub></>, "Massa do laranja", " kg", 1, 10, 1], ["v2", <><i>v</i><sub>2</sub></>, "Velocidade do laranja", " m/s", -10, 10, 1], ["e", <i key="e">e</i>, "Coeficiente de restituição", "", 0, 1, 0.1]].map(([c, letra, nome, u, de, ate, ima]) => <Regua key={c} rotulo={<>{letra} = {n(v[c])}{u}</>} nome={nome} texto={`${n(v[c])}${u}`} valor={v[c]} de={de} ate={ate} ima={ima} mudar={mudar(c)} />)}
        </div>
        <p className="acoes"><button type="button" className="botao" disabled={!r.bate} onClick={() => setT(correndo ? null : 0)}>{correndo ? "Parar" : "Ver o choque"}</button></p>
        <Contas linhas={[
          ["Quantidade de movimento, antes e depois", `m_{1}v_{1} + m_{2}v_{2} ${igual(r.Q)} kg·m/s`],
          ["Restituição", "e = (v_{2}’ − v_{1}’) ÷ (v_{1} − v_{2})"],
          ["Velocidades depois", `v_{1}’ ${igual(r.d1)} m/s; v_{2}’ ${igual(r.d2)} m/s`],
          ["Energia cinética", `antes ≈ ${n(r.antes)} J; depois ≈ ${n(r.depois)} J`],
        ]} />
        <p className="sim-regra">A quantidade de movimento se conserva em todos os tipos. A energia cinética, só no elástico.</p>
      </div>
    </div>
  );
}
