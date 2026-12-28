"use client";
import { useId, useState } from "react";
import { acidos, cor, equivalencia, igual, indicadores, larguraDe, numero, ph } from "@/data/titular";
import { Conta } from "./Conta";
import { Regua } from "./Regua";

const larg = 1000, alt = 700, y = (v) => -(v / 14) * alt;

export function Titulacao() {
  const id = useId();
  const [tipo, setTipo] = useState("forte");
  const [v, setV] = useState({ Ca: 0.1, Va: 20, Cb: 0.1 });
  const [parte, setParte] = useState(60); // posição na largura do quadro, de 0 a 200
  const [qual, setQual] = useState("fenolftaleina");
  const m = { ...v, Ka: acidos.find((a) => a.id === tipo).Ka };
  const veq = equivalencia(m), L = larguraDe(veq), Vb = (parte / 200) * L, agora = ph(m, Vb), noPonto = ph(m, veq);
  const ind = indicadores.find((i) => i.id === qual);
  // mais pontos perto da equivalência, onde a curva é quase vertical
  const pontos = [...Array.from({ length: 81 }, (_, i) => (i * L) / 80), ...Array.from({ length: 41 }, (_, i) => veq * (0.98 + i * 0.001))].filter((x) => x <= L).sort((a, b) => a - b);
  const curva = pontos.map((x, i) => `${i ? "L" : "M"}${((x / L) * larg).toFixed(1)},${y(ph(m, x)).toFixed(1)}`).join("");
  const riscos = Array.from({ length: 6 }, (_, i) => (i * L) / 5);
  const onde = Math.abs(Vb - veq) < L / 1e6 ? "No ponto de equivalência" : Vb < veq ? "Antes da equivalência: sobra ácido" : "Depois da equivalência: sobra base";
  const salto = [ph(m, veq * 0.995), ph(m, veq * 1.005)], serve = ind.ate > salto[0] && ind.de < salto[1] && ind.de >= salto[0] - 0.6 && ind.ate <= salto[1] + 0.6;
  const contas = [
    ["No ponto de equivalência", "n_{ácido} = n_{base}, então C_{a} · V_{a} = C_{b} · V_{b}"],
    ["Volume de base", `V_{b} = C_{a} · V_{a} ÷ C_{b} = ${numero(v.Ca)} · ${numero(v.Va)} ÷ ${numero(v.Cb)} ${igual(veq)} mL`],
    ["pH na equivalência", `${numero(noPonto)}${tipo === "forte" ? ": o sal não muda o pH da água" : ": o acetato reage com a água e forma OH^{−}"}`],
  ];
  return (
    <div className="graf">
      <fieldset className="graf-tipos">
        <legend>Ácido no erlenmeyer, NaOH na bureta</legend>
        {acidos.map((a) => <label key={a.id}><input type="radio" name={`${id}-ac`} value={a.id} checked={a.id === tipo} onChange={() => setTipo(a.id)} /><span>{a.nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg viewBox={`-80 ${-alt - 24} ${larg + 125} ${alt + 90}`} role="img" aria-label={`Curva de titulação: pH de 0 a 14 contra o volume de base, de 0 a ${L} mL. Equivalência em ${numero(veq)} mL, com pH ${numero(noPonto)}.`}>
          <rect className="tit-faixa" x="0" y={y(ind.ate)} width={larg} height={y(ind.de) - y(ind.ate)} />
          <path className="graf-malha" d={[...riscos.map((r) => `M${(r / L) * larg},0V${-alt}`), ...[2, 4, 6, 8, 10, 12, 14].map((p) => `M0,${y(p)}H${larg}`)].join("")} />
          <path className="graf-eixos" d={`M0,${-alt}V0H${larg}`} />
          <g className="graf-numeros sim-numeros">
            {riscos.map((r) => <text key={r} x={(r / L) * larg} y="14" dominantBaseline="hanging" textAnchor="middle">{numero(r)}</text>)}
            {[0, 2, 4, 6, 8, 10, 12, 14].map((p) => <text key={p} x="-12" y={y(p)} dominantBaseline="central" textAnchor="end">{p}</text>)}
          </g>
          <g>
            <path className="graf-assintota" d={`M${(veq / L) * larg},0V${-alt}`} />
            <path className="graf-curva" d={curva} />
            <circle className="graf-marca" cx={(veq / L) * larg} cy={y(noPonto)} r="11" />
            <circle className="sim-bola" cx={(Vb / L) * larg} cy={y(agora)} r="14" />
          </g>
        </svg>
        <p className="sim-nota">Na vertical, o pH. Na horizontal, mL de NaOH. A faixa é a viragem do indicador.</p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><small>{onde}</small><output>pH = {numero(agora)}</output></p>
        <div className="graf-coefs">
          <Regua rotulo={<><i>V</i> = {numero(Vb)} mL</>} nome="Volume de NaOH adicionado" texto={`${numero(Vb)} mL, pH ${numero(agora)}`} valor={Vb} de={0} ate={L} ima={L / 50} alvos={[veq]} mudar={(x) => setParte((x / L) * 200)} />
          {[["Ca", "a", "Concentração do ácido"], ["Cb", "b", "Concentração da base"]].map(([k, s, nome]) => <Regua key={k} rotulo={<><i>C</i><sub>{s}</sub> = {numero(v[k])} M</>} nome={nome} texto={`${numero(v[k])} mol/L`} valor={v[k]} de={0.1} ate={0.5} ima={0.05} mudar={(x) => setV({ ...v, [k]: x })} />)}
          <Regua rotulo={<><i>V</i><sub>a</sub> = {numero(v.Va)} mL</>} nome="Volume do ácido" texto={`${numero(v.Va)} mL`} valor={v.Va} de={10} ate={50} ima={5} mudar={(x) => setV({ ...v, Va: x })} />
        </div>
        <label className="tit-indicador">Indicador<select value={qual} onChange={(e) => setQual(e.target.value)}>{indicadores.map((i) => <option key={i.id} value={i.id}>{i.nome} ({numero(i.de)} a {numero(i.ate)})</option>)}</select></label>
        <p>Cor agora: <strong>{cor(ind, agora)}</strong>. {serve ? "Serve: vira dentro do salto da curva." : "Não serve: vira longe da equivalência."}</p>
        <dl className="graf-ler sim-contas">{contas.map(([nome, t]) => <div key={nome}><dt>{nome}</dt><dd><Conta t={t} /></dd></div>)}</dl>
      </div>
    </div>
  );
}
