"use client";

const arredondar = (v, casas = 2) => Number(v.toFixed(casas));

// Controle contínuo das simulações. Anda em centésimos, e quem passa a 1 ou 2 pixels de um valor
// redondo (de "ima" em "ima") ou especial ("alvos", como p = f) cai nele: no dedo não daria para acertar.
// No teclado, as setas andam de valor redondo em valor redondo; com Shift, de centésimo em centésimo.
// log: a régua é multiplicativa (de 1/4 a 4, o 1 fica no meio). fora: valor em que a conta não existe.
export function Regua({ rotulo, nome, texto, valor, de, ate, ima, alvos = [], log, fora, mudar }) {
  const ir = log ? Math.log : (v) => v, voltar = log ? Math.exp : (v) => v;
  const [a, b] = [ir(de), ir(ate)], raio = (b - a) * 0.006;
  const dentro = (v) => Math.max(de, Math.min(ate, v));
  const valido = (v) => (v !== fora ? v : arredondar(v + (valor > v ? 0.01 : -0.01)));
  const redondo = (v) => arredondar(Math.round(v / ima) * ima);
  const soltar = (x) => {
    const v = voltar(x);
    const perto = [...alvos, ima && redondo(v)].find((t) => t && t !== fora && t >= de && t <= ate && Math.abs(ir(t) - x) <= raio)
      ?? (ima && !log && Math.abs(x) <= raio && fora !== 0 && de <= 0 && ate >= 0 ? 0 : undefined);
    mudar(perto ?? valido(dentro(arredondar(v))));
  };
  const teclar = (e) => {
    const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!s || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    const passo = e.shiftKey || !ima ? 0.01 : ima;
    // o próximo múltiplo, mesmo saindo de um valor quebrado
    let v = arredondar((s > 0 ? Math.floor(valor / passo + 1e-6) + 1 : Math.ceil(valor / passo - 1e-6) - 1) * passo);
    if (v === fora) v = arredondar(v + s * passo);
    mudar(dentro(v));
  };
  return (
    <label>
      <span>{rotulo}</span>
      <input type="range" min={a} max={b} step="any" value={ir(valor)} aria-label={nome} aria-valuetext={texto} onChange={(e) => soltar(Number(e.target.value))} onKeyDown={teclar} />
    </label>
  );
}
