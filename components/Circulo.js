"use client";
import { useId, useState } from "react";
import { conta, lugar, notaveis, radianos, valores } from "@/data/circulo";

const R = 100, p = (n) => n.toFixed(2);

export function Circulo() {
  const id = useId();
  const [g, setG] = useState(150);
  const v = valores(g), x = v.x * R, y = -v.y * R, t = -v.tg * R;
  const cabeTg = g % 180 !== 90 && Math.abs(v.tg) <= 1.75;
  const fim = g === 0 ? "" : `M24,0A24,24 0 ${g > 180 ? 1 : 0} 0 ${p(v.x * 24)},${p(-v.y * 24)}`;
  const mover = (e) => {
    if (e.type === "pointermove" && !e.buttons) return;
    const s = e.currentTarget.ownerSVGElement ?? e.currentTarget, q = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse());
    const solto = Math.round(((Math.atan2(-q.y, q.x) * 180) / Math.PI + 360) % 360) % 360;
    // perto de um notável, encaixa nele
    setG(notaveis.find((n) => Math.min(Math.abs(n - solto), 360 - Math.abs(n - solto)) <= 2) ?? solto);
  };
  const reduz = conta(g);
  return (
    <div className="graf circ">
      <div className="graf-quadro">
        <svg viewBox="-150 -182 300 364" role="img" aria-label={`Círculo trigonométrico com o ângulo de ${g} graus: seno ${v.sen}, cosseno ${v.cos}, tangente ${v.tangente}`} onClick={mover}>
          <path className="graf-malha circ-tg" d="M100,-178V178" />
          <path className="graf-eixos" d="M-140,0H140M0,-140V140" />
          <circle className="circ-volta" r={R} />
          {notaveis.map((n) => <circle key={n} className="circ-ponto" cx={p(Math.cos((n * Math.PI) / 180) * R)} cy={p(-Math.sin((n * Math.PI) / 180) * R)} r="2" />)}
          <path className="graf-assintota" d={`M${p(x)},0V${p(y)}H0`} />
          {cabeTg && <path className="graf-assintota" d={`M${v.x < 0 ? `${p(x)},${p(y)}` : "0,0"}L100,${p(t)}`} />}
          {cabeTg && <path className="circ-tangente" d={`M100,0V${p(t)}`} />}
          <path className="circ-arco" d={fim} />
          <path className="circ-raio" d={`M0,0L${p(x)},${p(y)}`} />
          <path className="circ-cos" d={`M0,0H${p(x)}`} />
          <path className="circ-sen" d={`M0,0V${p(y)}`} />
          <circle className="sim-bola" cx={p(x)} cy={p(y)} r="6" />
          <circle className="circ-pega" cx={p(x)} cy={p(y)} r="24" onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={mover} />
          <g className="circ-nomes">
            <text x="-6" y="-145" textAnchor="end">sen</text><text x="146" y="14" textAnchor="end">cos</text><text x="106" y="-168">tg</text>
          </g>
        </svg>
        <p className="sim-nota">Arraste o ponto. O traço cheio vertical é o seno, o horizontal é o cosseno e o da reta à direita é a tangente{cabeTg ? "" : ", que agora não cabe no desenho"}.</p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><small>{lugar(g)}</small><output>{g}° = {radianos(g)} rad</output></p>
        <div className="graf-coefs">
          <label><span><i>x</i> = {g}°</span><input type="range" min="0" max="359" step="1" value={g} aria-label="Ângulo" aria-valuetext={`${g} graus`} onChange={(e) => setG(Number(e.target.value))} /></label>
        </div>
        <fieldset className="graf-tipos circ-notaveis">
          <legend>Ângulos notáveis</legend>
          {notaveis.map((n) => <label key={n}><input type="radio" name={`${id}-n`} checked={g === n} onChange={() => setG(n)} /><span>{n}°</span></label>)}
        </fieldset>
        <dl className="graf-ler sim-contas">
          {[["Seno", "sen", v.sen], ["Cosseno", "cos", v.cos], ["Tangente", "tg", v.tangente]].map(([nome, f, r]) => <div key={f}><dt>{nome}</dt><dd>{f} {g}° {r === "não existe" ? "não existe" : `${v.notavel ? "=" : "≈"} ${r}`}</dd></div>)}
          {reduz && g % 90 !== 0 && <div><dt>Redução ao primeiro quadrante</dt><dd>{reduz}</dd><dd>Mesmos valores de {v.reduzido}°, com o sinal do {lugar(g)}</dd></div>}
        </dl>
        <p>Vale sempre: sen²x + cos²x = 1 e tg x = sen x ÷ cos x.</p>
      </div>
    </div>
  );
}
