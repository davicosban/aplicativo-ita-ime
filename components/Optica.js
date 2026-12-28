"use client";
import { useId, useState } from "react";
import { aparelhos, formar, igual, numero } from "@/data/simular";
import { Conta } from "./Conta";
import { Regua } from "./Regua";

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
  // perto do foco a imagem vai para o infinito: o quadro cresce só até aqui, e ela sai do desenho
  const L = Math.min(112, im.infinito ? 112 : Math.max(p, 2 * foco, Math.abs(xi), Math.abs(hi) / 0.4) * 1.12), H = L * 0.5;
  const longe = im.infinito || Math.abs(xi) > L || Math.abs(hi) > H;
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
    ["Posição da imagem", `1/f = 1/p + 1/p', então p' = p · f ÷ (p − f) = ${numero(p)} · ${par(f)} ÷ (${numero(p)} − ${par(f)}) ${igual(im.q)} cm`],
    ["Aumento", `A = −p' ÷ p = −${par(im.q)} ÷ ${numero(p)} ${igual(im.A)}`],
    ["Tamanho da imagem", `i = |A| · o = ${numero(Math.abs(im.A))} · ${o} ${igual(Math.abs(hi))} cm`],
  ];
  return (
    <div className="graf optica">
      <fieldset className="graf-tipos">
        <legend>Aparelho</legend>
        {aparelhos.map((a) => <label key={a.id}><input type="radio" name={`${id}-ap`} value={a.id} checked={a.id === qual} onChange={() => setQual(a.id)} /><span>{a.nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg viewBox={`${-L} ${-H} ${2 * L} ${2 * H}`} role="img" aria-label={`${ap.nome}: objeto a ${numero(p)} cm, foco de ${numero(foco)} cm. ${im.texto}.`} style={{ "--traco": traco, "--letra": `${letra}px` }}>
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
          <Regua rotulo={<><i>p</i> = {numero(p)} cm</>} nome="Distância do objeto" texto={`${numero(p)} cm`} valor={p} de={5} ate={60} ima={5} alvos={[foco, 2 * foco]} mudar={setP} />
          <Regua rotulo={<><i>f</i> = {numero(f)} cm</>} nome="Distância focal, sem o sinal" texto={`${numero(f)} cm`} valor={foco} de={10} ate={20} ima={1} alvos={[p, p / 2]} mudar={setFoco} />
        </div>
        <dl className="graf-ler sim-contas">{contas.map(([nome, c], i) => <div key={nome}><dt>{nome}</dt><dd><Conta t={c} /></dd>{i === 0 && longe && !im.infinito && <dd>Longe demais para caber no desenho</dd>}</div>)}</dl>
        <p className="sim-regra">Sinais: <i>f</i> é positivo na lente convergente e no espelho côncavo. <i>p&apos;</i> positivo é imagem real.</p>
      </div>
    </div>
  );
}
