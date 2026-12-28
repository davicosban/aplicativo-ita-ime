"use client";
import { useEffect, useState } from "react";
import { igual, numero, plano } from "@/data/ensaiar";
import { Regua } from "../Regua";
import { Contas, Resposta } from "./pecas";

const L = 560; // comprimento da rampa no desenho; vale 8 m

export function Plano() {
  const [v, setV] = useState({ a: 25, m: 2, me: 0.6, mc: 0.4 });
  const [s, setS] = useState(0); // metros já descidos
  const [solto, setSolto] = useState(false);
  const r = plano(v), n = numero;
  useEffect(() => {
    if (!solto) return;
    let quadro, inicio;
    const andar = (agora) => {
      inicio ??= agora;
      const t = (agora - inicio) / 1000, d = (r.ac * t * t) / 2;
      if (d >= 4) { setS(4); setSolto(false); return; }
      setS(d);
      quadro = requestAnimationFrame(andar);
    };
    quadro = requestAnimationFrame(andar);
    return () => cancelAnimationFrame(quadro);
  }, [solto, r.ac]);
  const mudar = (k) => (x) => {
    setSolto(false); setS(0);
    const novo = { ...v, [k]: x };
    // o cinético nunca passa do estático
    if (k === "me") novo.mc = Math.min(novo.mc, x);
    if (k === "mc") novo.me = Math.max(novo.me, x);
    setV(novo);
  };
  const a = (v.a * Math.PI) / 180, cos = Math.cos(a), sen = Math.sin(a), f1 = (x) => x.toFixed(1);
  const pos = 0.72 * L - (s / 8) * L, bx = pos * cos - 36 * sen, by = -pos * sen - 36 * cos; // centro do bloco
  // todas as forças na mesma escala, em que o peso mede 170
  const k = 170 / r.P;
  const seta = (dx, dy) => {
    const t = Math.hypot(dx, dy);
    if (t < 3) return null;
    const c = Math.min(26, t * 0.6), ux = dx / t, uy = dy / t, x = bx + dx, y = by + dy;
    return { corpo: `M${f1(bx)},${f1(by)}L${f1(x - ux * c * 0.8)},${f1(y - uy * c * 0.8)}`, ponta: `M${f1(x)},${f1(y)}L${f1(x - ux * c - uy * c * 0.6)},${f1(y - uy * c + ux * c * 0.6)}L${f1(x - ux * c + uy * c * 0.6)},${f1(y - uy * c - ux * c * 0.6)}Z`, nx: x + ux * 26, ny: y + uy * 26 };
  };
  const forcas = [["P", "ens-a", seta(0, r.P * k)], ["N", "ens-c", seta(-r.N * k * sen, -r.N * k * cos)], ["Fat", "ens-b", seta(r.atrito * k * cos, -r.atrito * k * sen)]].filter((x) => x[2]);
  const raio = 105;
  return (
    <div className="graf ens">
      <div className="graf-quadro">
        <svg viewBox="-70 -510 700 705" role="img" aria-label={`Bloco em uma rampa de ${n(v.a)} graus: ${r.parado ? "parado" : `desce com aceleração de ${n(r.ac)} m/s²`}. Peso ${n(r.P)} N, normal ${n(r.N)} N, atrito ${n(r.atrito)} N.`}>
          <path className="ens-chao" d={`M0,0H${f1(L * cos)}V${f1(-L * sen)}Z`} />
          <path className="opt-eixo" d="M-70,0H630" />
          {v.a > 4 && <><path className="ens-arco" d={`M${raio},0A${raio},${raio} 0 0 0 ${f1(raio * cos)},${f1(-raio * sen)}`} /><text x={f1((raio + 34) * Math.cos(a / 2))} y={f1(-(raio + 34) * Math.sin(a / 2) + 10)} textAnchor="middle">θ</text></>}
          <rect className="ens-bloco" x="-44" y="-36" width="88" height="72" transform={`translate(${f1(bx)} ${f1(by)}) rotate(${f1(-v.a)})`} />
          {forcas.map(([nome, cor, x]) => <g key={nome} className={`ens-forca ${cor}`}><path d={x.corpo} /><path className="opt-ponta" d={x.ponta} /></g>)}
          {forcas.map(([nome, cor, x]) => <text key={nome} className={cor.replace("ens-", "ens-nome-")} x={f1(x.nx)} y={f1(x.ny)} dominantBaseline="central" textAnchor="middle">{nome}</text>)}
        </svg>
        <p className="sim-nota">P: peso. N: normal. Fat: atrito. As três setas estão na mesma escala.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={`Começa a descer acima de ${n(r.critico)}°`}>{r.parado ? "O bloco fica parado" : `Desce com a ${igual(r.ac)} m/s²`}</Resposta>
        <div className="graf-coefs">
          {[["a", <i key="a">θ</i>, "Ângulo da rampa", "°", 0, 60, 5], ["m", <i key="m">m</i>, "Massa", " kg", 1, 20, 1], ["me", <><i>μ</i><sub>e</sub></>, "Atrito estático", "", 0, 1, 0.1], ["mc", <><i>μ</i><sub>c</sub></>, "Atrito cinético", "", 0, 1, 0.1]].map(([c, letra, nome, u, de, ate, ima]) => (
            <Regua key={c} rotulo={<>{letra} = {n(v[c])}{u}</>} nome={nome} texto={`${n(v[c])}${u}`} valor={v[c]} de={de} ate={ate} ima={ima} alvos={c === "mc" ? [v.me] : []} mudar={mudar(c)} />
          ))}
        </div>
        <p className="acoes"><button type="button" className="botao" disabled={r.parado} onClick={() => { setS(0); setSolto(!solto); }}>{solto ? "Parar" : "Soltar o bloco"}</button></p>
        <Contas linhas={[
          ["Normal", `N = m · g · cos θ = ${n(r.P)} · cos ${n(v.a)}° ${igual(r.N)} N`],
          ["Puxa para baixo da rampa", `P_{x} = m · g · sen θ ${igual(r.Px)} N`],
          ["Atrito máximo antes de descer", `μ_{e} · N = ${n(v.me)} · ${n(r.N)} ${igual(r.max)} N`],
          r.parado ? ["Atrito agora", `P_{x} não passa do máximo: Fat = P_{x} ${igual(r.atrito)} N`] : ["Atrito agora", `P_{x} passa do máximo: Fat = μ_{c} · N ${igual(r.atrito)} N`],
          ["Aceleração", r.parado ? "a = 0" : `a = (P_{x} − Fat) ÷ m ${igual(r.ac)} m/s²`],
        ]} />
        <p className="sim-regra">Troque só a massa: as forças mudam, a aceleração não.</p>
      </div>
    </div>
  );
}
