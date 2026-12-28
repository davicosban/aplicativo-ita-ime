"use client";
import { useId, useState } from "react";
import { aparelhos, formar, numero } from "@/data/simular";
import { Conta } from "./Conta";

const o = 10; // altura do objeto, em cm

export function Optica() {
  const id = useId();
  const [qual, setQual] = useState("convergente");
  const [p, setP] = useState(30);
  const [foco, setFoco] = useState(10);
  const ap = aparelhos.find((a) => a.id === qual);
  const f = ap.sinal * foco;
  const im = formar({ p, f });
  // lente: imagem real do outro lado; espelho: imagem real do lado do objeto
  const lado = ap.lente ? 1 : -1;
  const xi = im.infinito ? null : lado * im.q, hi = im.infinito ? null : im.A * o;
  const L = Math.max(p, 2 * foco, Math.abs(xi ?? 0), Math.abs(hi ?? 0) / 0.4) * 1.12, H = L * 0.5;
  const letra = L * 0.055, traco = L * 0.008;
  const reta = (inclina, corta, de, ate) => `M${de},${-(corta + inclina * de)}L${ate},${-(corta + inclina * ate)}`;
  // raios que saem da ponta do objeto: o paralelo ao eixo e o que passa pelo centro
  const [i1, i2] = ap.lente ? [-o / f, -o / p] : [o / f, o / p];
  const raios = `M${-p},${-o}L0,${-o}${reta(i1, o, 0, lado * L)}M${-p},${-o}L0,0${reta(i2, 0, 0, lado * L)}`;
  const volta = !im.infinito && im.q < 0 ? reta(i1, o, 0, xi) + reta(i2, 0, ap.lente ? -p : 0, xi) : "";
  const seta = (x, h) => { const s = Math.sign(h), c = Math.min(L * 0.03, Math.abs(h) * 0.4); return `M${x},0V${-h}M${x - c},${-h + s * c}L${x},${-h}L${x + c},${-h + s * c}`; };
  const V = H * 0.86, b = L * 0.03;
  const desenho = ap.lente
    ? `M0,${-V}V${V}` + [-1, 1].map((s) => `M${-b},${s * (V - (ap.sinal > 0 ? b : -b))}L0,${s * V}L${b},${s * (V - (ap.sinal > 0 ? b : -b))}`).join("")
    : `M${-ap.sinal * b * 1.6},${-V}Q${ap.sinal * b * 1.6},0 ${-ap.sinal * b * 1.6},${V}`;
  const focos = ap.lente ? [-foco, foco] : [-f];
  const par = (n) => (n < 0 ? `(${numero(n)})` : numero(n));
  const contas = im.infinito ? [["Posição", "1/p' = 1/f − 1/p = 0: p' não existe"]] : [
    ["Posição da imagem", `1/f = 1/p + 1/p', então p' = p · f ÷ (p − f) = ${p} · ${par(f)} ÷ (${p} − ${par(f)}) = ${numero(im.q)} cm`],
    ["Aumento", `A = −p' ÷ p = −${par(im.q)} ÷ ${p} = ${numero(im.A)}`],
    ["Tamanho da imagem", `i = |A| · o = ${numero(Math.abs(im.A))} · ${o} = ${numero(Math.abs(hi))} cm`],
  ];
  return (
    <div className="graf">
      <fieldset className="graf-tipos">
        <legend>Aparelho</legend>
        {aparelhos.map((a) => <label key={a.id}><input type="radio" name={`${id}-ap`} value={a.id} checked={a.id === qual} onChange={() => setQual(a.id)} /><span>{a.nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg viewBox={`${-L} ${-H} ${2 * L} ${2 * H}`} role="img" aria-label={`${ap.nome}: objeto a ${p} cm, foco de ${foco} cm. ${im.texto}.`} style={{ "--traco": traco, "--letra": `${letra}px` }}>
          <path className="sim-eixo" d={`M${-L},0H${L}`} />
          <path className="sim-aparelho" d={desenho} />
          <path className="sim-raio" d={raios} />
          {volta && <path className="sim-raio sim-volta" d={volta} />}
          {focos.map((x) => <g key={x}><circle className="sim-foco" cx={x} cy="0" r={traco * 1.8} /><text x={x} y={letra * 0.5} dominantBaseline="hanging" textAnchor="middle">F</text></g>)}
          <path className="sim-objeto" d={seta(-p, o)} />
          {!im.infinito && <path className={`sim-objeto sim-imagem${im.q < 0 ? " sim-volta" : ""}`} d={seta(xi, hi)} />}
          <text x={-p} y={letra * 0.5} dominantBaseline="hanging" textAnchor="middle">{Math.abs(p - foco) < L * 0.1 ? "" : "objeto"}</text>
        </svg>
        <p className="sim-nota">Seta cheia: objeto, com {o} cm. Seta colorida: imagem. Tracejado: prolongamento dos raios, imagem virtual.</p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><small>Imagem</small><output>{im.texto}</output></p>
        <div className="graf-coefs">
          <label><span><i>p</i> = {p} cm</span><input type="range" min="5" max="60" step="5" value={p} aria-label="Distância do objeto" aria-valuetext={`${p} cm`} onChange={(e) => setP(Number(e.target.value))} /></label>
          <label><span><i>f</i> = {numero(f)} cm</span><input type="range" min="10" max="20" step="5" value={foco} aria-label="Distância focal, sem o sinal" aria-valuetext={`${numero(f)} cm`} onChange={(e) => setFoco(Number(e.target.value))} /></label>
        </div>
        <dl className="graf-ler sim-contas">{contas.map(([nome, c]) => <div key={nome}><dt>{nome}</dt><dd><Conta t={c} /></dd></div>)}</dl>
        <p className="sim-regra">Sinais: <i>f</i> é positivo na lente convergente e no espelho côncavo. <i>p&apos;</i> positivo é imagem real.</p>
      </div>
    </div>
  );
}
