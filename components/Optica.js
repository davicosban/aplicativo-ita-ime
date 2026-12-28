"use client";
import { useId, useState } from "react";
import { aparelhos, formar, igual, numero } from "@/data/simular";
import { Conta } from "./Conta";
import { Regua } from "./Regua";

const o = 10; // altura do objeto, em cm
const X = 500, Y = 330; // metade do quadro, em unidades do desenho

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
  // A altura tem escala própria, maior: na escala da distância, o objeto viraria um risco.
  // O quadro fica parado enquanto tudo cabe; daí cresce até um limite, e a imagem sai do desenho.
  const entre = (v, a, b) => Math.min(b, Math.max(a, v));
  const L = im.infinito ? 110 : entre(Math.abs(xi) * 1.12, 68, 110), A = im.infinito ? 42 : entre(Math.abs(hi) * 1.3, 22, 42);
  const x = (cm) => (cm / L) * X, y = (cm) => (-cm / A) * Y, r1 = (n) => n.toFixed(1);
  const longe = im.infinito || Math.abs(xi) > L || Math.abs(hi) > A;
  const reta = (inclina, corta, de, ate) => `M${r1(x(de))},${r1(y(corta + inclina * de))}L${r1(x(ate))},${r1(y(corta + inclina * ate))}`;
  // raios que saem da ponta do objeto: o paralelo ao eixo e o que passa pelo centro
  const [i1, i2] = ap.lente ? [-o / f, -o / p] : [o / f, o / p];
  const raios = `${reta(0, o, -p, 0)}${reta(i1, o, 0, lado * L)}${reta(-o / p, 0, -p, 0)}${reta(i2, 0, 0, lado * L)}`;
  const volta = !im.infinito && im.q < 0 ? reta(i1, o, 0, xi) + reta(i2, 0, ap.lente ? -p : 0, xi) : "";
  // seta de corpo grosso e ponta cheia
  const seta = (cm, h) => {
    const alto = Math.abs(y(h)), s = Math.sign(h), c = Math.min(34, alto * 0.6), l = c * 0.62, fim = y(h);
    return { corpo: `M${r1(x(cm))},0V${r1(fim + s * c * 0.8)}`, ponta: `M${r1(x(cm) - l)},${r1(fim + s * c)}L${r1(x(cm))},${r1(fim)}L${r1(x(cm) + l)},${r1(fim + s * c)}Z` };
  };
  const obj = seta(-p, o), img = im.infinito || longe ? null : seta(xi, hi);
  // o nome fica na ponta da seta; vai para o lado quando a outra seta, o aparelho ou a borda estão perto
  const juntas = img && xi < 0 && hi > 0 && Math.abs(x(xi) - x(-p)) < 170;
  const nome = (cm, h, outro) => {
    const px = x(cm), topo = Math.abs(y(h)) > Y - 48;
    let paraFora = juntas ? (cm < outro ? -1 : 1) : Math.abs(px) < 95 ? Math.sign(px) : topo ? -Math.sign(px) : 0;
    if (paraFora * px > X - 175) paraFora = topo ? -paraFora : 0;
    return paraFora
      ? { x: r1(px + paraFora * 28), y: r1(y(h) + Math.sign(h) * 14), textAnchor: paraFora < 0 ? "end" : "start", dominantBaseline: "central" }
      : { x: r1(entre(px, 78 - X, X - 78)), y: r1(y(h) - Math.sign(h) * 26), textAnchor: "middle", dominantBaseline: "central" };
  };
  const V = Y * 0.86, w = 30;
  const desenho = ap.lente
    ? ap.sinal > 0 ? `M0,${-V}Q${w * 1.6},0 0,${V}Q${-w * 1.6},0 0,${-V}Z` : `M${-w},${-V}H${w}Q${-w * 0.5},0 ${w},${V}H${-w}Q${w * 0.5},0 ${-w},${-V}Z`
    : `M${-ap.sinal * w},${-V}Q${ap.sinal * w},0 ${-ap.sinal * w},${V}`;
  // riscos atrás do espelho: o lado que não reflete
  const costas = ap.lente ? "" : Array.from({ length: 15 }, (_, k) => { const t = (k + 0.5) / 15, cx = -ap.sinal * w * (1 - 4 * t * (1 - t)); return `M${r1(cx)},${r1(-V + 2 * V * t)}l22,-16`; }).join("");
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
        <svg viewBox={`${-X} ${-Y} ${2 * X} ${2 * Y}`} role="img" aria-label={`${ap.nome}: objeto a ${numero(p)} cm, foco de ${numero(foco)} cm. ${im.texto}.`}>
          <path className="opt-eixo" d={`M${-X},0H${X}`} />
          <path className={ap.lente ? "opt-lente" : "opt-espelho"} d={desenho} />
          {costas && <path className="opt-costas" d={costas} />}
          <path className="opt-raio" d={raios} />
          {volta && <path className="opt-raio opt-volta" d={volta} />}
          {focos.map((c) => <g key={c}><circle className="sim-foco" cx={x(c)} cy="0" r="8" /><text x={x(c)} y="34" dominantBaseline="central" textAnchor="middle">F</text></g>)}
          <g className="opt-objeto"><path d={obj.corpo} /><path className="opt-ponta" d={obj.ponta} /></g>
          {img && <g className={`opt-imagem${im.q < 0 ? " opt-virtual" : ""}`}><path d={img.corpo} /><path className="opt-ponta" d={img.ponta} /></g>}
          <text className="opt-nome-objeto" {...nome(-p, o, xi)}>objeto</text>
          {img && <text className="opt-nome-imagem" {...nome(xi, hi, -p)}>imagem</text>}
        </svg>
        <p className="sim-nota">Objeto com {o} cm de altura. Tracejado: imagem virtual e prolongamento dos raios. As alturas estão ampliadas em relação às distâncias.</p>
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
