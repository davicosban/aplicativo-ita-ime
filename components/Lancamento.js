"use client";
import { useEffect, useId, useState } from "react";
import { g, lancar, numero, reguaDe } from "@/data/simular";
import { Conta } from "./Conta";

const larg = 1000, alt = 600; // unidades do desenho; embaixo sobra lugar para os números

const Regua = ({ nome, valor, unidade, de, ate, passo, mudar }) => (
  <label>
    <span><i>{nome[0]}</i> = {numero(valor)}{unidade}</span>
    <input type="range" min={de} max={ate} step={passo} value={valor} aria-label={nome[1]} aria-valuetext={`${numero(valor)}${unidade}`} onChange={(e) => mudar(Number(e.target.value))} />
  </label>
);

export function Lancamento() {
  const id = useId();
  const [e, setE] = useState({ v: 20, a: 45, h: 0 });
  const [t, setT] = useState(0); // instante mostrado
  const [voando, setVoando] = useState(false);
  const [outra, setOutra] = useState(null); // lançamento guardado para comparar
  const l = lancar(e);

  useEffect(() => {
    if (!voando) return;
    let quadro, inicio;
    const andar = (agora) => {
      inicio ??= agora;
      const s = (agora - inicio) / 1000;
      if (s >= l.tempo) { setT(l.tempo); setVoando(false); return; }
      setT(s);
      quadro = requestAnimationFrame(andar);
    };
    quadro = requestAnimationFrame(andar);
    return () => cancelAnimationFrame(quadro);
  }, [voando, l.tempo]);

  const mudar = (k) => (valor) => { setVoando(false); setT(0); setE({ ...e, [k]: valor }); };
  const o = outra && lancar(outra);
  const [regua, risco] = reguaDe(Math.max(l.alcance, o?.alcance ?? 0), Math.max(l.altura, o?.altura ?? 0));
  const m = larg / regua;
  const caminho = (x) => Array.from({ length: 61 }, (_, i) => x.em((x.tempo * i) / 60)).map(([a, b], i) => `${i ? "L" : "M"}${(a * m).toFixed(1)},${(-b * m).toFixed(1)}`).join("");
  const [x, y] = l.em(t), vy = l.vy - g * t;
  const riscos = Array.from({ length: Math.floor(regua / risco) + 1 }, (_, i) => i * risco);
  const contas = [
    ["Velocidade na horizontal", `v_{x} = v · cos θ = ${e.v} · cos ${e.a}° = ${numero(l.vx)} m/s`],
    ["Velocidade inicial na vertical", `v_{y} = v · sen θ = ${e.v} · sen ${e.a}° = ${numero(l.vy)} m/s`],
    ["Altura máxima", `H = h + v_{y}^{2} ÷ (2g) = ${e.h} + ${numero(l.vy)}^{2} ÷ ${2 * g} = ${numero(l.altura)} m`],
    ["Tempo no ar", `${e.h ? "0 = h + v_{y} · t − g · t^{2} ÷ 2, então t" : `t = 2 · v_{y} ÷ g = 2 · ${numero(l.vy)} ÷ ${g}`} = ${numero(l.tempo)} s`],
    ["Alcance", `A = v_{x} · t = ${numero(l.vx)} · ${numero(l.tempo)} ≈ ${numero(l.alcance)} m`],
  ];
  return (
    <div className="graf">
      <div className="graf-quadro">
        <svg viewBox={`-90 ${-alt - 20} ${larg + 130} ${alt + 90}`} role="img" aria-label={`Trajetória de um lançamento a ${e.v} metros por segundo, com ângulo de ${e.a} graus, da altura de ${e.h} metros`}>
          <clipPath id={`${id}-corte`}><rect x="-20" y={-alt - 10} width={larg + 40} height={alt + 40} /></clipPath>
          <path className="graf-malha" d={riscos.map((r) => `M${r * m},0V${-alt}${r * m <= alt ? `M0,${-r * m}H${larg}` : ""}`).join("")} />
          <path className="graf-eixos" d={`M0,${-alt}V0H${larg}`} />
          <g className="graf-numeros sim-numeros">
            {riscos.map((r) => <text key={r} x={r * m} y="14" dominantBaseline="hanging" textAnchor="middle">{r}</text>)}
            {riscos.filter((r) => r && r * m <= alt).map((r) => <text key={r} x="-12" y={-r * m} dominantBaseline="central" textAnchor="end">{r}</text>)}
          </g>
          <g clipPath={`url(#${id}-corte)`}>
            {o && <path className="graf-alvo" d={caminho(o)} />}
            <path className="graf-curva" d={caminho(l)} />
            {e.h > 0 && <path className="sim-torre" d={`M0,0V${-e.h * m}`} />}
            <g className="sim-seta">
              <path d={`M${x * m},${-y * m}h${l.vx * 5}`} /><path d={`M${x * m},${-y * m}v${-vy * 5}`} />
            </g>
            <circle className="sim-bola" cx={x * m} cy={-y * m} r="13" />
          </g>
        </svg>
        <p className="sim-nota">Distâncias em metros. Os traços na bola mostram v<sub>x</sub> e v<sub>y</sub>.</p>
      </div>
      <div className="graf-lado">
        <div className="graf-coefs">
          <Regua nome={["v", "Velocidade"]} valor={e.v} unidade=" m/s" de="5" ate="30" passo="1" mudar={mudar("v")} />
          <Regua nome={["θ", "Ângulo"]} valor={e.a} unidade="°" de="0" ate="90" passo="5" mudar={mudar("a")} />
          <Regua nome={["h", "Altura inicial"]} valor={e.h} unidade=" m" de="0" ate="30" passo="5" mudar={mudar("h")} />
        </div>
        <p className="acoes">
          <button type="button" className="botao" disabled={l.tempo === 0} onClick={() => { if (!voando) setT(0); setVoando(!voando); }}>{voando ? "Parar" : "Lançar"}</button>
          <button type="button" className="botao secundario" onClick={() => setOutra(outra ? null : e)}>{outra ? "Tirar a tracejada" : "Guardar para comparar"}</button>
        </p>
        <dl className="graf-ler sim-contas">{contas.map(([nome, c]) => <div key={nome}><dt>{nome}</dt><dd><Conta t={c} /></dd></div>)}</dl>
        {outra && <p>Tracejada: {outra.v} m/s, {outra.a}°, h = {outra.h} m. Alcance de {numero(o.alcance)} m em {numero(o.tempo)} s.</p>}
      </div>
    </div>
  );
}
