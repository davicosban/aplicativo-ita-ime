"use client";
import { useId, useState } from "react";
import { circuito, numero } from "@/data/simular";
import { Conta } from "./Conta";

const Resistor = ({ x, y, em }) => (
  <g transform={`translate(${x} ${y})${em ? " rotate(90)" : ""}`}>
    <rect className="sim-fundo" x="-48" y="-18" width="96" height="36" />
    <path className="sim-fio" d="M-48,0h9l7,-15l13,30l13,-30l13,30l13,-30l13,30l7,-15h7" />
  </g>
);
// quanto maior a corrente, mais depressa os pontos andam
const Corrente = ({ d, i }) => <path className="sim-corrente" d={d} style={{ animationDuration: `${Math.min(6, Math.max(0.25, 2.4 / i)).toFixed(2)}s` }} />;

export function Circuito() {
  const id = useId();
  const [parado, setParado] = useState(false);
  const [serie, setSerie] = useState(true);
  const [v, setV] = useState({ U: 12, R1: 4, R2: 2 });
  const c = circuito({ ...v, serie }), n = numero;
  const { U, R1, R2 } = v;
  const contas = serie
    ? [
      ["Resistência equivalente", `R_{eq} = R_{1} + R_{2} = ${R1} + ${R2} = ${n(c.Req)} Ω`],
      ["Corrente, a mesma nos dois", `i = U ÷ R_{eq} = ${U} ÷ ${n(c.Req)} = ${n(c.i)} A`],
      ["Tensão em cada um", `U_{1} = R_{1} · i = ${R1} · ${n(c.i)} = ${n(c.U1)} V; U_{2} = R_{2} · i = ${R2} · ${n(c.i)} = ${n(c.U2)} V`],
      ["Potência total", `P = U · i = ${U} · ${n(c.i)} = ${n(c.P)} W`],
    ]
    : [
      ["Resistência equivalente", `R_{eq} = R_{1} · R_{2} ÷ (R_{1} + R_{2}) = ${R1} · ${R2} ÷ ${R1 + R2} = ${n(c.Req)} Ω`],
      ["Corrente em cada um", `i_{1} = U ÷ R_{1} = ${U} ÷ ${R1} = ${n(c.i1)} A; i_{2} = U ÷ R_{2} = ${U} ÷ ${R2} = ${n(c.i2)} A`],
      ["Corrente total", `i = i_{1} + i_{2} = ${n(c.i1)} + ${n(c.i2)} = ${n(c.i)} A`],
      ["Potência total", `P = U · i = ${U} · ${n(c.i)} = ${n(c.P)} W`],
    ];
  const maior = c.P1 === c.P2 ? "Os dois dissipam a mesma potência" : `O de ${c.P1 > c.P2 ? R1 : R2} Ω dissipa mais`;
  const laco = "M90,150V50H";
  return (
    <div className="graf">
      <fieldset className="graf-tipos">
        <legend>Associação</legend>
        {[[true, "Em série"], [false, "Em paralelo"]].map(([s, nome]) => <label key={nome}><input type="radio" name={`${id}-as`} value={s ? "serie" : "paralelo"} checked={serie === s} onChange={() => setSerie(s)} /><span>{nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg data-parado={parado || undefined} className="sim-circuito" viewBox="0 0 640 340" role="img" aria-label={`Circuito com bateria de ${U} volts e resistores de ${R1} e ${R2} ohms ${serie ? "em série" : "em paralelo"}`}>
          {serie ? (
            <>
              <path className="sim-fio" d={`${laco}570V290H90V190`} />
              <Corrente d={`${laco}570V290H90V190`} i={c.i} />
              <Resistor x={230} y={50} /><Resistor x={430} y={50} />
              <text x="230" y="100" textAnchor="middle">{R1} Ω</text><text x="430" y="100" textAnchor="middle">{R2} Ω</text>
              <text className="sim-valor" x="230" y="132" textAnchor="middle">{n(c.U1)} V</text><text className="sim-valor" x="430" y="132" textAnchor="middle">{n(c.U2)} V</text>
              <text className="sim-valor" x="330" y="275" textAnchor="middle">i = {n(c.i)} A</text>
            </>
          ) : (
            <>
              <path className="sim-fio" d={`${laco}500V290H90V190M310,50V290`} />
              <Corrente d="M90,150V50H310" i={c.i} /><Corrente d="M310,290H90V190" i={c.i} />
              <Corrente d="M310,50V290" i={c.i1} /><Corrente d="M310,50H500V290H310" i={c.i2} />
              <Resistor x={310} y={170} em /><Resistor x={500} y={170} em />
              <text x="340" y="162">{R1} Ω</text><text x="530" y="162">{R2} Ω</text>
              <text className="sim-valor" x="340" y="194">{n(c.i1)} A</text><text className="sim-valor" x="530" y="194">{n(c.i2)} A</text>
              <text className="sim-valor" x="200" y="82" textAnchor="middle">{n(c.i)} A</text>
            </>
          )}
          <path className="sim-fio" d="M62,155H118M76,185H104" />
          <text x="128" y="178">{U} V</text>
        </svg>
        <p className="sim-nota">Os pontos seguem o sentido convencional, do polo positivo (traço maior) para o negativo.</p>
        <p className="sim-pausa"><button type="button" className="botao secundario" aria-pressed={parado} onClick={() => setParado(!parado)}>Parar o movimento</button></p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><output>{maior}</output></p>
        <div className="graf-coefs">
          {[["U", "Tensão da bateria", " V", 1, 24], ["R1", "Primeiro resistor", " Ω", 1, 12], ["R2", "Segundo resistor", " Ω", 1, 12]].map(([k, nome, u, de, ate]) => (
            <label key={k}>
              <span><i>{k[0]}</i>{k[1] && <sub>{k[1]}</sub>} = {v[k]}{u}</span>
              <input type="range" min={de} max={ate} step="1" value={v[k]} aria-label={nome} aria-valuetext={`${v[k]}${u}`} onChange={(e) => setV({ ...v, [k]: Number(e.target.value) })} />
            </label>
          ))}
        </div>
        <dl className="graf-ler sim-contas">{contas.map(([nome, t]) => <div key={nome}><dt>{nome}</dt>{t.split("; ").map((l) => <dd key={l}><Conta t={l} /></dd>)}</div>)}</dl>
      </div>
    </div>
  );
}
