"use client";
import { useEffect, useId, useRef, useState } from "react";
import { circuito, igual, numero } from "@/data/simular";
import { Conta } from "./Conta";
import { Regua } from "./Regua";

const Resistor = ({ x, y, em }) => (
  <g transform={`translate(${x} ${y})${em ? " rotate(90)" : ""}`}>
    <rect className="sim-fundo" x="-48" y="-18" width="96" height="36" />
    <path className="sim-fio" d="M-48,0h9l7,-15l13,30l13,-30l13,30l13,-30l13,30l7,-15h7" />
  </g>
);
// quanto maior a corrente, mais depressa os pontos andam
// a velocidade muda na animação em andamento: trocar a duração faria os pontos pularem enquanto se arrasta
function Corrente({ d, i }) {
  const fio = useRef(null);
  useEffect(() => { fio.current.getAnimations().forEach((a) => a.updatePlaybackRate(Math.min(4, Math.max(1 / 6, i / 2.4)))); });
  return <path ref={fio} className="sim-corrente" d={d} />;
}

export function Circuito() {
  const id = useId();
  const [parado, setParado] = useState(false);
  const [serie, setSerie] = useState(true);
  const [v, setV] = useState({ U: 12, R1: 4, R2: 2 });
  const c = circuito({ ...v, serie }), n = numero;
  const { U, R1, R2 } = v;
  const contas = serie
    ? [
      ["Resistência equivalente", `R_{eq} = R_{1} + R_{2} = ${n(R1)} + ${n(R2)} ${igual(c.Req)} Ω`],
      ["Corrente, a mesma nos dois", `i = U ÷ R_{eq} = ${n(U)} ÷ ${n(c.Req)} ${igual(c.i)} A`],
      ["Tensão em cada um", `U_{1} = R_{1} · i = ${n(R1)} · ${n(c.i)} ${igual(c.U1)} V; U_{2} = R_{2} · i = ${n(R2)} · ${n(c.i)} ${igual(c.U2)} V`],
      ["Potência total", `P = U · i = ${n(U)} · ${n(c.i)} ${igual(c.P)} W`],
    ]
    : [
      ["Resistência equivalente", `R_{eq} = R_{1} · R_{2} ÷ (R_{1} + R_{2}) = ${n(R1)} · ${n(R2)} ÷ ${n(R1 + R2)} ${igual(c.Req)} Ω`],
      ["Corrente em cada um", `i_{1} = U ÷ R_{1} = ${n(U)} ÷ ${n(R1)} ${igual(c.i1)} A; i_{2} = U ÷ R_{2} = ${n(U)} ÷ ${n(R2)} ${igual(c.i2)} A`],
      ["Corrente total", `i = i_{1} + i_{2} = ${n(c.i1)} + ${n(c.i2)} ${igual(c.i)} A`],
      ["Potência total", `P = U · i = ${n(U)} · ${n(c.i)} ${igual(c.P)} W`],
    ];
  const maior = Math.abs(c.P1 - c.P2) < 1e-9 ? "Potências iguais" : `O de ${c.P1 > c.P2 ? n(R1) : n(R2)} Ω dissipa mais`;
  const laco = "M90,150V50H";
  return (
    <div className="graf">
      <fieldset className="graf-tipos">
        <legend>Associação</legend>
        {[[true, "Em série"], [false, "Em paralelo"]].map(([s, nome]) => <label key={nome}><input type="radio" name={`${id}-as`} value={s ? "serie" : "paralelo"} checked={serie === s} onChange={() => setSerie(s)} /><span>{nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg data-parado={parado || undefined} className="sim-circuito" viewBox="0 0 640 340" role="img" aria-label={`Circuito com bateria de ${n(U)} volts e resistores de ${n(R1)} e ${n(R2)} ohms ${serie ? "em série" : "em paralelo"}`}>
          {serie ? (
            <>
              <path className="sim-fio" d={`${laco}570V290H90V190`} />
              <Corrente d={`${laco}570V290H90V190`} i={c.i} />
              <Resistor x={230} y={50} /><Resistor x={430} y={50} />
              <text x="230" y="100" textAnchor="middle">{n(R1)} Ω</text><text x="430" y="100" textAnchor="middle">{n(R2)} Ω</text>
              <text className="sim-valor" x="230" y="132" textAnchor="middle">{n(c.U1)} V</text><text className="sim-valor" x="430" y="132" textAnchor="middle">{n(c.U2)} V</text>
              <text className="sim-valor" x="330" y="275" textAnchor="middle">i = {n(c.i)} A</text>
            </>
          ) : (
            <>
              <path className="sim-fio" d={`${laco}500V290H90V190M310,50V290`} />
              <Corrente d="M90,150V50H310" i={c.i} /><Corrente d="M310,290H90V190" i={c.i} />
              <Corrente d="M310,50V290" i={c.i1} /><Corrente d="M310,50H500V290H310" i={c.i2} />
              <Resistor x={310} y={170} em /><Resistor x={500} y={170} em />
              <text x="340" y="162">{n(R1)} Ω</text><text x="530" y="162">{n(R2)} Ω</text>
              <text className="sim-valor" x="340" y="194">{n(c.i1)} A</text><text className="sim-valor" x="530" y="194">{n(c.i2)} A</text>
              <text className="sim-valor" x="200" y="82" textAnchor="middle">{n(c.i)} A</text>
            </>
          )}
          <path className="sim-fio" d="M62,155H118M76,185H104" />
          <text x="128" y="178">{n(U)} V</text>
        </svg>
        <p className="sim-nota">Os pontos seguem o sentido convencional, do polo positivo (traço maior) para o negativo.</p>
        <p className="sim-pausa"><button type="button" className="botao secundario" aria-pressed={parado} onClick={() => setParado(!parado)}>Parar o movimento</button></p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><output>{maior}</output></p>
        <div className="graf-coefs">
          {[["U", "Tensão da bateria", " V", 1, 24], ["R1", "Primeiro resistor", " Ω", 1, 12], ["R2", "Segundo resistor", " Ω", 1, 12]].map(([k, nome, u, de, ate]) => (
            <Regua key={k} rotulo={<><i>{k[0]}</i>{k[1] && <sub>{k[1]}</sub>} = {n(v[k])}{u}</>} nome={nome} texto={`${n(v[k])}${u}`} valor={v[k]} de={de} ate={ate} ima={1} alvos={k === "R1" ? [R2] : k === "R2" ? [R1] : []} mudar={(x) => setV({ ...v, [k]: x })} />
          ))}
        </div>
        <dl className="graf-ler sim-contas">{contas.map(([nome, t]) => <div key={nome}><dt>{nome}</dt>{t.split("; ").map((l) => <dd key={l}><Conta t={l} /></dd>)}</div>)}</dl>
      </div>
    </div>
  );
}
