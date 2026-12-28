"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { numero } from "@/data/graficos";
import { M, caminho, contorno, doLink, exemplos, extremosDe, interpretarTudo, ligar, limpo, marcasDoEixo, paraLink, paraX, paraY, sombra, vezesPi, zerosDe } from "@/data/tracar";
import { Regua } from "./Regua";

const MAX = 6, inicial = { cx: 0, cy: 0, s: 50 };
const teclas = [["x²", "^2"], ["xⁿ", "^"], ["√", "√(", ")"], ["|x|", "|", "|"], ["( )", "(", ")"], ["π", "π"], ["sen", "sen(", ")"], ["cos", "cos(", ")"], ["log", "log(", ")"], ["=", " = "]];
const cerca = (x, pi) => {
  const v = limpo(x);
  if (pi && v) { const k = x / Math.PI; if (Math.abs(k) < 40 && [1, 2, 3, 4, 6].some((d) => Math.abs(k * d - Math.round(k * d)) < 1e-5)) return vezesPi(k); }
  const t = numero(v);
  return (Math.abs(Number(t.replace("−", "-").replace(",", ".")) - v) < 1e-9 ? "" : "≈ ") + t;
};
const lista = (l) => (l.length ? `${l.slice(0, 6).join("; ")}${l.length > 6 ? `; e mais ${l.length - 6}` : ""}` : null);
const prender = (v) => ({ cx: Math.max(-1e4, Math.min(1e4, v.cx)), cy: Math.max(-1e4, Math.min(1e4, v.cy)), s: Math.max(0.5, Math.min(5000, v.s)) });

export function Tracador() {
  const id = useId();
  const [textos, setTextos] = useState(["x^2 - 2x - 3", "2x - 3"]);
  const [valores, setValores] = useState({});
  const [ocultas, setOcultas] = useState([]);
  const [atual, setAtual] = useState(0);
  const [vista, setVista] = useState(inicial);
  const [emPi, setEmPi] = useState(false);
  const [toque, setToque] = useState(null); // x apontado
  const [antes, setAntes] = useState(null); // o que havia antes do exemplo
  const [aviso, setAviso] = useState("");
  const campos = useRef([]), quadro = useRef(null), dedos = useRef(new Map()), gesto = useRef(null);

  useEffect(() => {
    const abrir = () => {
      const g = doLink(location.hash);
      if (g) { setTextos(g.textos); setValores(g.valores); setOcultas([]); setAtual(0); setVista(inicial); }
    };
    abrir();
    window.addEventListener("hashchange", abrir);
    return () => window.removeEventListener("hashchange", abrir);
  }, []);

  const lido = useMemo(() => interpretarTudo(textos), [textos]);
  const linhas = useMemo(() => ligar(lido, Object.fromEntries(lido.letras.map((l) => [l, valores[l] ?? 1]))), [lido, valores]);
  const desenhos = useMemo(() => linhas.map((l, i) => {
    if (ocultas.includes(i)) return null;
    if (l.tipo === "y") return { d: caminho(l.calc, vista) };
    if (l.tipo === "curva") return { d: contorno(l.calc, l.dentro, vista) };
    if (l.tipo === "regiao") return { d: contorno(l.calc, l.dentro, vista), cheio: sombra(l.calc, l.op, l.dentro, vista) };
    if (l.tipo === "ponto" && l.ponto.every(Number.isFinite)) return { ponto: l.ponto };
    return null;
  }), [linhas, ocultas, vista]);

  const sel = linhas[atual], calc = sel?.tipo === "y" && !ocultas.includes(atual) ? sel.calc : null;
  const nome = (i) => (linhas[i].nome ? `${linhas[i].nome}(x)` : `linha ${i + 1}`);
  const leitura = useMemo(() => {
    if (!calc) return null;
    const zeros = zerosDe(calc, vista), ext = extremosDe(calc, vista);
    const cruza = linhas.map((l, i) => (l.tipo === "y" && i !== atual && !ocultas.includes(i) ? [i, zerosDe((x) => calc(x) - l.calc(x), vista)] : null)).filter(Boolean);
    return { zeros, ext, cruza, y0: calc(0) };
  }, [calc, linhas, atual, ocultas, vista]);
  const especiais = leitura ? [...(leitura.zeros ?? []).map((x) => [x, 0]), ...leitura.ext.map((e) => [e.x, e.y]), ...leitura.cruza.flatMap(([, l]) => (l ?? []).map((x) => [x, calc(x)])), ...(Number.isFinite(leitura.y0) ? [[0, leitura.y0]] : [])] : [];
  const cabe = ([x, y]) => Math.abs(paraX(vista, x)) <= M && Math.abs(paraY(vista, y)) <= M;
  const visiveis = especiais.length <= 40 ? especiais.filter(cabe) : [];

  const limparToque = () => setToque(null);
  const escrever = (i, t) => { limparToque(); setAviso(""); setTextos(textos.map((x, k) => (k === i ? t : x))); };
  const focar = (i, pos) => requestAnimationFrame(() => { const c = campos.current[i]; c?.focus(); if (c && pos !== undefined) c.setSelectionRange(pos, pos); });
  const inserir = ([, a, b = ""]) => {
    const c = campos.current[atual], t = textos[atual], [de, ate] = c ? [c.selectionStart ?? t.length, c.selectionEnd ?? t.length] : [t.length, t.length];
    escrever(atual, t.slice(0, de) + a + t.slice(de, ate) + b + t.slice(ate));
    focar(atual, ate + a.length + (de === ate ? 0 : b.length));
  };
  const nova = () => { setTextos([...textos, ""]); setAtual(textos.length); limparToque(); focar(textos.length); };
  const tirar = (i) => {
    limparToque();
    const t = textos.filter((_, k) => k !== i);
    setTextos(t.length ? t : [""]);
    setOcultas(ocultas.filter((k) => k !== i).map((k) => (k > i ? k - 1 : k)));
    const a = Math.max(0, Math.min(t.length - 1, atual > i ? atual - 1 : atual));
    setAtual(a); focar(a);
  };
  const usar = ([, t, pi]) => {
    setAntes({ textos, valores, ocultas, vista, emPi });
    setTextos(t); setValores({}); setOcultas([]); setAtual(t.length - 1); setVista(inicial); setEmPi(Boolean(pi)); limparToque(); setAviso("");
  };
  const desfazer = () => { setTextos(antes.textos); setValores(antes.valores); setOcultas(antes.ocultas); setVista(antes.vista); setEmPi(antes.emPi); setAtual(0); setAntes(null); limparToque(); };
  const copiar = async () => {
    const url = location.href.split("#")[0] + paraLink(textos, Object.fromEntries(lido.letras.map((l) => [l, valores[l] ?? 1])));
    try { await navigator.clipboard.writeText(url); setAviso("Link copiado."); } catch { history.replaceState(null, "", url); setAviso("O link está na barra de endereço."); }
  };

  // px, py: ponto do quadro que fica parado enquanto a escala muda
  const zoom = (k, px = 0, py = 0) => setVista((v) => { const s = Math.max(0.5, Math.min(5000, v.s * k)); return prender({ cx: v.cx + px / v.s - px / s, cy: v.cy - py / v.s + py / s, s }); });
  const noQuadro = (e) => { const r = quadro.current.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 * M - M, ((e.clientY - r.top) / r.height) * 2 * M - M]; };
  const apontar = (px) => {
    if (!calc) return;
    const perto = visiveis.map(([x]) => [x, Math.abs(paraX(vista, x) - px)]).sort((a, b) => a[1] - b[1])[0];
    const x = vista.cx + px / vista.s, casa = 10 ** Math.max(0, Math.ceil(Math.log10(vista.s / 5)));
    setToque(perto && perto[1] < 16 ? perto[0] : Math.round(x * casa) / casa);
  };
  const desce = (e) => { quadro.current.setPointerCapture(e.pointerId); dedos.current.set(e.pointerId, noQuadro(e)); gesto.current = dedos.current.size === 1 ? { inicio: noQuadro(e), andou: false } : { andou: true }; };
  const move = (e) => {
    const p = noQuadro(e), l = dedos.current;
    if (!l.has(e.pointerId)) { if (e.pointerType === "mouse") apontar(p[0]); return; }
    const velho = l.get(e.pointerId);
    if (l.size === 1) {
      if (!gesto.current?.andou && Math.hypot(p[0] - gesto.current.inicio[0], p[1] - gesto.current.inicio[1]) < 14) return;
      if (gesto.current) gesto.current.andou = true;
      setVista((v) => prender({ ...v, cx: v.cx - (p[0] - velho[0]) / v.s, cy: v.cy + (p[1] - velho[1]) / v.s }));
    } else if (l.size === 2) {
      const outro = [...l].find(([k]) => k !== e.pointerId)[1], a = Math.hypot(velho[0] - outro[0], velho[1] - outro[1]), b = Math.hypot(p[0] - outro[0], p[1] - outro[1]);
      if (a > 10 && b > 10) zoom(b / a, outro[0], outro[1]);
    }
    l.set(e.pointerId, p);
  };
  const sobe = (e) => { if (e.type === "pointerup" && dedos.current.size === 1 && !gesto.current?.andou) apontar(noQuadro(e)[0]); dedos.current.delete(e.pointerId); };
  const teclar = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const d = 100 / vista.s, k = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }[e.key];
    if (k) setVista(prender({ ...vista, cx: vista.cx + k[0], cy: vista.cy + k[1] }));
    else if (e.key === "+" || e.key === "=") zoom(1.5); else if (e.key === "-") zoom(1 / 1.5); else if (e.key === "0") setVista(inicial); else return;
    e.preventDefault();
  };
  // a roda do mouse só aproxima com Ctrl ou depois de clicar no gráfico: senão, prenderia a página
  useEffect(() => {
    const q = quadro.current, roda = (e) => {
      if (!e.ctrlKey && document.activeElement !== q) return;
      e.preventDefault();
      const r = q.getBoundingClientRect();
      zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? 0.01 : 0.003)), ((e.clientX - r.left) / r.width) * 2 * M - M, ((e.clientY - r.top) / r.height) * 2 * M - M);
    };
    q.addEventListener("wheel", roda, { passive: false });
    return () => q.removeEventListener("wheel", roda);
  }, []);

  const eixo = (centro, pi) => { const passo = marcasDoEixo(vista, pi), u = pi ? Math.PI : 1, a = M / vista.s, de = Math.ceil((centro - a) / u / passo); return Array.from({ length: Math.floor((centro + a) / u / passo) - de + 1 }, (_, i) => { const k = (de + i) * passo; return [k * u, pi ? vezesPi(k) : passo < 0.01 ? String(Number(k.toPrecision(6))).replace(".", ",").replace("-", "−") : numero(k)]; }); };
  const ex = eixo(vista.cx, emPi), ey = eixo(vista.cy, false), X = (x) => paraX(vista, x).toFixed(1), Y = (y) => paraY(vista, y).toFixed(1);
  const linhaX = Math.max(-M, Math.min(M - 48, paraY(vista, 0))), linhaY = Math.max(-M + 70, Math.min(M, paraX(vista, 0)));
  const yt = toque !== null && calc ? calc(toque) : NaN, tocou = toque !== null && calc;
  const pontos = (l) => lista(l.map(([x, y]) => `(${cerca(x, emPi)}; ${cerca(y)})`));

  return (
    <div className="graf tra">
      <div className="tra-exemplos" role="group" aria-label="Funções prontas">
        <strong>Funções prontas</strong>
        <div>{exemplos.map((e) => <button key={e[0]} type="button" onClick={() => usar(e)}>{e[0]}</button>)}</div>
        {antes && <p className="acoes"><button type="button" className="botao secundario" onClick={desfazer}>Voltar ao que eu tinha</button></p>}
      </div>

      <div className="graf-quadro">
        <svg ref={quadro} viewBox={`${-M} ${-M} ${2 * M} ${2 * M}`} tabIndex="0" role="application" aria-roledescription="gráfico" aria-label="Gráfico. Setas movem, mais e menos mudam a escala, zero volta ao começo." onPointerDown={desce} onPointerMove={move} onPointerUp={sobe} onPointerCancel={sobe} onKeyDown={teclar}>
          <path className="graf-malha" d={ex.map(([x]) => `M${X(x)},${-M}V${M}`).join("") + ey.map(([y]) => `M${-M},${Y(y)}H${M}`).join("")} />
          <path className="graf-eixos" d={`M${-M},${Y(0)}H${M}M${X(0)},${-M}V${M}`} />
          {desenhos.map((d, i) => d?.cheio && <path key={i} className={`tra-cheio tra-${i + 1}`} d={d.cheio} />)}
          {desenhos.map((d, i) => d?.d && <path key={i} className={`tra-curva tra-${i + 1}`} data-atual={i === atual || undefined} d={d.d} />)}
          <g className="tra-numeros">
            {ex.filter(([x]) => Math.abs(x) > 1e-9 && Math.abs(paraX(vista, x)) < M - 45).map(([x, t]) => <text key={t} x={X(x)} y={linhaX + 10} dominantBaseline="hanging" textAnchor="middle">{t}</text>)}
            {ey.filter(([y]) => Math.abs(y) > 1e-9 && Math.abs(paraY(vista, y)) < M - 25).map(([y, t]) => <text key={t} x={linhaY - 10} y={Y(y)} dominantBaseline="central" textAnchor="end">{t}</text>)}
          </g>
          {visiveis.map(([x, y], i) => <circle key={i} className={`tra-marca tra-${atual + 1}`} cx={X(x)} cy={Y(y)} r="10" />)}
          {desenhos.map((d, i) => d?.ponto && <circle key={i} className={`tra-ponto tra-${i + 1}`} cx={X(d.ponto[0])} cy={Y(d.ponto[1])} r="14" />)}
          {tocou && Number.isFinite(yt) && Math.abs(paraY(vista, yt)) <= M && <g className="graf-ponto"><path d={`M${X(toque)},${Y(0)}V${Y(yt)}H${X(0)}`} /><circle cx={X(toque)} cy={Y(yt)} r="13" /></g>}
        </svg>
        <div className="tra-barra">
          <button type="button" aria-label="Afastar" onClick={() => zoom(1 / 1.5)}>−</button><button type="button" aria-label="Aproximar" onClick={() => zoom(1.5)}>+</button><button type="button" onClick={() => setVista(inicial)}>Centro</button>
          <label><input type="checkbox" checked={emPi} onChange={(e) => setEmPi(e.target.checked)} />Eixo x em π</label>
        </div>
        <p className="sim-nota tra-lida"><output>{tocou ? <><b>x = {cerca(toque, emPi)}</b>, {Number.isFinite(yt) ? <b>y = {cerca(yt)}</b> : "a função não existe aqui"}</> : calc ? "Arraste para mover. Toque na curva para ler um ponto." : "Arraste para mover."}</output></p>
      </div>

      <div className="graf-lado">
        <ol className="tra-linhas">
          {textos.map((t, i) => {
            const erro = linhas[i]?.erro, mudo = ocultas.includes(i);
            return (
              <li key={i} data-atual={i === atual || undefined}>
                <button type="button" className={`tra-cor tra-${i + 1}`} aria-pressed={!mudo} aria-label={`Mostrar linha ${i + 1}`} onClick={() => setOcultas(mudo ? ocultas.filter((k) => k !== i) : [...ocultas, i])}>{i + 1}</button>
                <input ref={(e) => { campos.current[i] = e; }} type="text" value={t} maxLength={160} placeholder="Escreva, por exemplo, x² − 4" aria-label={`Função da linha ${i + 1}`} aria-invalid={Boolean(erro)} aria-describedby={erro ? `${id}-e${i}` : undefined} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false}
                  onFocus={() => { if (atual !== i) { setAtual(i); limparToque(); } }} onChange={(e) => escrever(i, e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); if (i < textos.length - 1) focar(i + 1); else if (textos.length < MAX && t.trim()) nova(); } }} />
                <button type="button" className="tra-tirar" aria-label={`Apagar linha ${i + 1}`} onClick={() => tirar(i)}>×</button>
                {erro && <p id={`${id}-e${i}`}>{erro}.</p>}
              </li>
            );
          })}
        </ol>
        <div className="tra-teclas" role="group" aria-label="Símbolos">{teclas.map((k) => <button key={k[0]} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => inserir(k)}>{k[0]}</button>)}</div>
        <p className="acoes"><button type="button" className="botao" disabled={textos.length >= MAX} onClick={nova}>Outra função</button><button type="button" className="botao secundario" onClick={copiar}>Copiar link</button></p>
        <p role="status" className="tra-aviso">{aviso || (textos.length >= MAX ? "São até seis linhas." : "")}</p>
        {lido.letras.length > 0 && <div className="graf-coefs">{lido.letras.map((l) => <Regua key={l} rotulo={<><i>{l}</i> = {numero(valores[l] ?? 1)}</>} nome={`Valor de ${l}`} texto={numero(valores[l] ?? 1)} valor={valores[l] ?? 1} de={-10} ate={10} ima={0.5} mudar={(v) => setValores({ ...valores, [l]: v })} />)}</div>}
        {leitura && (
          <dl className="graf-ler sim-contas">
            <div><dt>Corta o eixo y em</dt><dd>{Number.isFinite(leitura.y0) ? cerca(leitura.y0) : "não corta"}</dd></div>
            <div><dt>Zeros {linhas[atual].nome ? "de" : "da"} {nome(atual)}, no trecho que aparece</dt><dd>{leitura.zeros === null ? "vale zero em um trecho inteiro" : lista(leitura.zeros.map((x) => cerca(x, emPi))) ?? "nenhum"}</dd></div>
            {["máximo", "mínimo"].map((t) => { const l = leitura.ext.filter((e) => e.tipo === t); return l.length > 0 && <div key={t}><dt>{t === "máximo" ? "Máximos" : "Mínimos"} locais</dt><dd>{pontos(l.map((e) => [e.x, e.y]))}</dd></div>; })}
            {leitura.cruza.map(([i, l]) => <div key={i}><dt>Cruza {linhas[i].nome ? "" : "a "}{nome(i)} em</dt><dd>{l === null ? "um trecho inteiro" : pontos(l.map((x) => [x, calc(x)])) ?? "nenhum ponto"}</dd></div>)}
          </dl>
        )}
      </div>

      <details className="tra-ajuda">
        <summary>O que dá para escrever</summary>
        <dl className="graf-ler">
          {[["Potência, fração e raiz", "x^3, (x + 1)/(x − 2), √(x + 4)"], ["Decimal", "2,5x ou 2.5x"], ["Funções", "sen, cos, tg, sec, arctg, ln, log, log_2(x), piso"], ["Letras viram controles", "a x^2 + b x + c"], ["Dar nome e usar depois", "f(x) = x^2 e, em outra linha, f(x − 1) ou f'(x)"], ["Só um trecho", "x^2 {0 < x < 3}"], ["Equação em x e y", "x^2 + y^2 = 9 ou x = 2"], ["Região", "y > x^2 − 4"], ["Ponto", "(2; 3)"]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
        </dl>
        <p className="sim-regra">Os ângulos são em radianos. Zeros e cruzamentos são achados por aproximação, só no trecho que aparece no quadro.</p>
      </details>
    </div>
  );
}
