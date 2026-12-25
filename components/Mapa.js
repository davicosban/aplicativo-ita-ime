import Link from "next/link";
import { materias } from "@/data/materias";
import { Pico } from "./Pico";

// O desenho vem de /relevo.svg e transborda esta área: é o fundo da página inteira.
export function Mapa() {
  return (
    <div className="mapa">
      <div
        className="relevo"
        aria-hidden="true"
        style={{
          "--mapa-claro": `url(${process.env.NEXT_PUBLIC_BASE}/relevo.svg)`,
          "--mapa-escuro": `url(${process.env.NEXT_PUBLIC_BASE}/relevo-escuro.svg)`,
        }}
      />
      <ul className="picos" aria-label="Aulas por matéria">
        {materias.map((m) => (
          <li key={m.slug} data-pico={m.slug} style={{ "--x": m.x, "--y": m.y }}>
            <Link href={`/aulas/${m.slug}`}><Pico />{m.nome}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
