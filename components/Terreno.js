import { FAIXA, FAIXAS, H, SOBRA, Y0 } from "./relevo";

const url = (tom, n) => `url(${process.env.NEXT_PUBLIC_BASE}/relevo/${tom}-${n}.svg)`;

// O chão do mapa ITA–IME, em faixas. Só entram as que tocam o trecho y "de"–"ate" que a página mostra.
export function Terreno({ de = Y0, ate = Y0 + H }) {
  return Array.from({ length: FAIXAS }, (_, n) => n)
    .filter((n) => Y0 + (n + 1) * FAIXA > de && Y0 + n * FAIXA < ate)
    .map((n) => (
      <div key={n} className="chao" style={{ "--mapa-claro": url("claro", n), "--mapa-escuro": url("escuro", n), top: `${(n * FAIXA / H) * 100}%`, height: `${((FAIXA + SOBRA) / H) * 100}%` }} />
    ));
}
