import Link from "next/link";
import { materias } from "@/data/materias";
import { relevo } from "./relevo";
import { Pico } from "./Pico";

export function Mapa() {
  const { W, H, curvas, curso } = relevo();
  const rota = [materias[3], materias[0], materias[1], materias[2], materias[4]]
    .map((m, i) => `${i ? "L" : "M"}${m.x},${m.y}`).join("");

  return (
    <div className="mapa">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g id="terreno">
        <rect width={W} height={H} className="baixada" />
        {curvas.map((c, i) => (
          <path key={i} d={c.d} className={[
            "curva",
            c.mestra ? "mestra" : "",
            c.nivel > 0.14 && c.nivel < 0.2 ? "mata" : "",
            c.nivel > 0.6 && c.nivel < 0.66 ? "alto" : "",
          ].join(" ")} />
        ))}
        <path d={curso} className="rio" />
        </g>
        <g className="grade">
          {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={i * 200} x2={i * 200} y1="0" y2={H} />)}
          {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} y1={i * 225} y2={i * 225} x1="0" x2={W} />)}
        </g>
        <path d={rota} className="rota" />
      </svg>
      <ul className="picos" aria-label="Aulas por matéria">
        {materias.map((m) => (
          <li key={m.slug} style={{ "--x": m.x / W, "--y": m.y / H }}>
            <Link href={`/aulas/${m.slug}`}><Pico />{m.nome}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Repete o terreno do mapa atrás do resto da página, espelhando para as curvas se encontrarem.
export function Fundo() {
  return (
    <div className="fundo" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <svg key={i} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <use href="#terreno" />
        </svg>
      ))}
    </div>
  );
}
