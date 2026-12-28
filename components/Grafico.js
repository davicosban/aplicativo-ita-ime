"use client";
import { useEffect, useId, useRef, useState } from "react";
import { achou, curva, funcoes, janela, numero, sortear } from "@/data/graficos";
import { Conta } from "./Conta";

const passo = 40; // unidades do desenho por unidade do gráfico
const lado = janela * passo;
const marcas = Array.from({ length: 2 * janela + 1 }, (_, i) => i - janela);
const dentro = ([x, y]) => Math.abs(x) <= janela && Math.abs(y) <= janela;

export function Grafico() {
  const id = useId(), quadro = useRef(null);
  const [qual, setQual] = useState("quadratica");
  const fn = funcoes.find((f) => f.id === qual);
  const [coef, setCoef] = useState(fn.inicio);
  const [x, setX] = useState(2);
  const [alvo, setAlvo] = useState(null); // { c, feitas } durante o jogo

  const trocar = (novo) => {
    const f = funcoes.find((t) => t.id === novo);
    setQual(novo);
    setCoef(f.inicio);
    setAlvo((a) => a && { c: sortear(f), feitas: a.feitas, certa: false });
  };
  useEffect(() => {
    const h = location.hash.slice(1);
    if (funcoes.some((f) => f.id === h)) trocar(h);
  }, []);

  const mexer = (k, v) => {
    if (alvo?.certa) return;
    const c = { ...coef, [k]: v };
    setCoef(c);
    if (alvo && achou(alvo.c, c)) setAlvo({ ...alvo, feitas: alvo.feitas + 1, certa: true });
  };
  const jogar = () => {
    setCoef(fn.inicio);
    setAlvo({ c: sortear(fn), feitas: alvo?.feitas ?? 0, certa: false });
    quadro.current.scrollIntoView({ block: "nearest" }); // no celular o botão fica longe do gráfico
  };
  const apontar = (e) => {
    if (e.type === "pointermove" && e.pointerType !== "mouse" && !e.buttons) return;
    const r = e.currentTarget.getBoundingClientRect();
    const v = ((e.clientX - r.left) / r.width) * (2 * janela + 1) - janela - 0.5;
    setX(Math.max(-janela, Math.min(janela, Math.round(v * 4) / 4)));
  };

  const y = fn.f(x, coef);
  const existe = Number.isFinite(y), aparece = existe && Math.abs(y) <= janela;
  const reta = fn.assintota?.(coef);
  const lei = fn.lei(coef);
  return (
    <div className="graf">
      <fieldset className="graf-tipos">
        <legend>Função</legend>
        {funcoes.map((f) => <label key={f.id}><input type="radio" name={`${id}-tipo`} value={f.id} checked={f.id === qual} onChange={() => trocar(f.id)} /><span>{f.nome}</span></label>)}
      </fieldset>

      <div className="graf-quadro" ref={quadro}>
        <svg viewBox={`${-lado - 20} ${-lado - 20} ${2 * lado + 40} ${2 * lado + 40}`} role="img" aria-label={`Gráfico da função do tipo ${fn.nome}, de −${janela} a ${janela} nos dois eixos`} onPointerDown={apontar} onPointerMove={apontar}>
          <clipPath id={`${id}-corte`}><rect x={-lado} y={-lado} width={2 * lado} height={2 * lado} /></clipPath>
          <path className="graf-malha" d={marcas.map((n) => `M${n * passo},${-lado}V${lado}M${-lado},${n * passo}H${lado}`).join("")} />
          <path className="graf-eixos" d={`M${-lado},0H${lado}M0,${lado}V${-lado}`} />
          <g className="graf-numeros">
            {marcas.filter((n) => n && n % 2 === 0).map((n) => <g key={n}><text x={n * passo} y="6" dominantBaseline="hanging" textAnchor="middle">{numero(n)}</text><text x="-7" y={-n * passo} dominantBaseline="central" textAnchor="end">{numero(n)}</text></g>)}
            <text x={lado - 4} y="-9" textAnchor="end">x</text><text x="9" y={-lado + 4} dominantBaseline="hanging">y</text>
          </g>
          <g clipPath={`url(#${id}-corte)`}>
            {reta && <path className="graf-assintota" d={"y" in reta ? `M${-lado},${-reta.y * passo}H${lado}` : `M${reta.x * passo},${-lado}V${lado}`} />}
            {alvo && <path className="graf-alvo" d={curva(fn, alvo.c)} />}
            <path className="graf-curva" d={curva(fn, coef)} />
          </g>
          {!alvo && fn.marcas(coef).filter(dentro).map(([a, b]) => <circle key={`${a};${b}`} className="graf-marca" cx={a * passo} cy={-b * passo} r="6" />)}
          {!alvo && aparece && (
            <g className="graf-ponto">
              <path d={`M${x * passo},0V${-y * passo}H0`} />
              <circle cx={x * passo} cy={-y * passo} r="8" />
            </g>
          )}
        </svg>
      </div>

      <div className="graf-lado">
        <p className="graf-lei"><small>f(x) = <Conta t={fn.geral} /></small><output><Conta t={`f(x) = ${lei}`} /></output></p>
        <div className="graf-coefs">
          {Object.entries(fn.coef).map(([k, valores]) => (
            <label key={k}>
              <span><i>{k}</i> = {numero(coef[k])}</span>
              <input type="range" min="0" max={valores.length - 1} step="1" value={valores.indexOf(coef[k])} aria-label={`Coeficiente ${k}`} aria-valuetext={numero(coef[k])} onChange={(e) => mexer(k, valores[Number(e.target.value)])} />
            </label>
          ))}
        </div>

        {alvo ? (
          <div className="graf-jogo">
            <p role="status">{alvo.certa ? <><strong>Achou.</strong> Era f(x) = <Conta t={lei} />.</> : "Mexa nos coeficientes até a sua curva cobrir a tracejada."}</p>
            <p>{alvo.feitas > 0 && `Descobertas: ${alvo.feitas}`}</p>
            <p className="acoes">
              <button type="button" className={`botao${alvo.certa ? "" : " secundario"}`} onClick={jogar}>{alvo.certa ? "Outra função" : "Trocar a tracejada"}</button>
              <button type="button" className="botao secundario" onClick={() => setAlvo(null)}>Sair do jogo</button>
            </p>
          </div>
        ) : (
          <>
            <dl className="graf-ler">
              {fn.ler(coef).map(([nome, valor]) => <div key={nome}><dt><Conta t={nome} /></dt><dd>{valor}</dd></div>)}
            </dl>
            <label className="graf-andar">
              <span>Andar na curva: <b>f({numero(x)}) {existe ? `= ${numero(y)}` : "não existe"}</b></span>
              <input type="range" min={-janela} max={janela} step="0.25" value={x} aria-label="Andar na curva, valor de x" aria-valuetext={`x = ${numero(x)}, ${existe ? `y = ${numero(y)}` : "fora do domínio"}`} onChange={(e) => setX(Number(e.target.value))} />
            </label>
            <p className="acoes">
              <button type="button" className="botao" onClick={jogar}>Descobrir a função</button>
              <button type="button" className="botao secundario" onClick={() => setCoef(fn.inicio)}>Voltar ao começo</button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
