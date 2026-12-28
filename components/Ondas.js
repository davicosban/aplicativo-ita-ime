"use client";
import { useId, useState } from "react";
import { numero, vibrantes, vibrar } from "@/data/simular";
import { Conta } from "./Conta";

const larg = 1000, amp = 130;

export function Ondas() {
  const id = useId();
  const [parado, setParado] = useState(false);
  const [qual, setQual] = useState("corda");
  const [n, setN] = useState(2);
  const [L, setL] = useState(80);
  const meio = vibrantes.find((m) => m.id === qual);
  const [v, setV] = useState(meio.v);
  const r = vibrar({ meio, n, v, L }), num = numero;
  const traco = (s) => `M${Array.from({ length: 101 }, (_, i) => `${i * 10},${(-s * amp * meio.forma(i / 100, n)).toFixed(1)}`).join("L")}`;
  const tubo = qual === "corda" ? "M0,-30V30M1000,-30V30" : `M0,-170H1000${qual === "fechado" ? "V170H0" : "M0,170H1000"}`;
  return (
    <div className="graf ondas">
      <fieldset className="graf-tipos">
        <legend>Onde a onda se forma</legend>
        {vibrantes.map((m) => <label key={m.id}><input type="radio" name={`${id}-m`} value={m.id} checked={m.id === qual} onChange={() => { setQual(m.id); setV(m.v); }} /><span>{m.nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg data-parado={parado || undefined} viewBox="-40 -230 1080 480" role="img" aria-label={`${meio.nome}, ${r.k}º harmônico: ${r.nos.length} nós e ${r.ventres.length} ventres`}>
          <path className="sim-fio" d={tubo} />
          <path className="graf-assintota" d="M0,0H1000" />
          <path className="onda-fraca" d={traco(-1)} />
          <path className="onda-fraca" d={traco(1)} />
          <path className="graf-curva onda-viva" d={traco(1)} style={{ animationDuration: `${(2.4 / r.k).toFixed(2)}s` }} />
          {r.nos.map((u) => <circle key={u} className="sim-bola" cx={u * larg} cy="0" r="11" />)}
          <g className="onda-nomes">{r.nos.map((u) => <text key={u} x={Math.min(985, Math.max(15, u * larg))} y="215" textAnchor="middle">N</text>)}{r.ventres.map((u) => <text key={u} x={Math.min(985, Math.max(15, u * larg))} y="215" textAnchor="middle">V</text>)}</g>
        </svg>
        <p className="sim-nota">N: nó. V: ventre. O movimento está em câmera lenta{qual === "corda" ? "" : ", e a curva mostra o deslocamento do ar"}.</p>
        <p className="sim-pausa"><button type="button" className="botao secundario" aria-pressed={parado} onClick={() => setParado(!parado)}>Parar o movimento</button></p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><small>{meio.pontas}</small><output>{r.k}º harmônico: {num(r.f)} Hz</output></p>
        <div className="graf-coefs">
          <label><span>{r.k}º harm.</span><input type="range" min="1" max="6" step="1" value={n} aria-label="Harmônico" aria-valuetext={`${r.k}º harmônico`} onChange={(e) => setN(Number(e.target.value))} /></label>
          <label><span><i>L</i> = {L} cm</span><input type="range" min="20" max="200" step="10" value={L} aria-label="Comprimento" aria-valuetext={`${L} centímetros`} onChange={(e) => setL(Number(e.target.value))} /></label>
          <label><span><i>v</i> = {v} m/s</span><input type="range" min={meio.vs[0]} max={meio.vs[1]} step={meio.vs[2]} value={v} aria-label="Velocidade da onda" aria-valuetext={`${v} metros por segundo`} onChange={(e) => setV(Number(e.target.value))} /></label>
        </div>
        <dl className="graf-ler sim-contas">
          {[
            [r.partes === 2 ? "Meios comprimentos de onda que cabem" : "Quartos de comprimento de onda que cabem", `L = ${r.k} · λ ÷ ${r.partes}`],
            ["Comprimento de onda", `λ = ${r.partes} · L ÷ ${r.k} = ${r.partes} · ${num(L / 100)} ÷ ${r.k} ≈ ${num(r.onda)} m`],
            ["Frequência", `f = v ÷ λ = ${r.k} · v ÷ (${r.partes} · L)`, `f = ${r.k} · ${v} ÷ (${r.partes} · ${num(L / 100)}) ≈ ${num(r.f)} Hz`],
            ["Fundamental", `f_{1} = v ÷ (${r.partes} · L) ≈ ${num(r.f1)} Hz${qual === "fechado" ? ", e só existem os harmônicos ímpares" : ""}`],
          ].map(([nome, ...l]) => <div key={nome}><dt>{nome}</dt>{l.map((t) => <dd key={t}><Conta t={t} /></dd>)}</div>)}
        </dl>
      </div>
    </div>
  );
}
