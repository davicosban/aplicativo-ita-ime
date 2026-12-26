import Link from "next/link";
import { materias } from "@/data/materias";
import { Pico } from "./Pico";
import { Rota, ordem } from "./Rota";
import { Materias } from "./Materias";
import { Troca } from "./Troca";
import { Terreno } from "./Terreno";

// O desenho vem de /relevo/ e transborda esta área: é o fundo da página inteira.
export function Mapa() {
  return (
    <div className="mapa">
      <div className="relevo" aria-hidden="true">
        <Terreno de={0} />
        <div className="espelho"><Terreno de={2000} /></div>
        <Rota carta="ita" />
      </div>
      <Materias className="picos">
        {materias.map((m) => (
          <li key={m.slug} data-pico={m.slug} style={{ "--x": m.x, "--y": m.y, "--i": ordem.ita.indexOf(m.slug) }}>
            <Link href={`/aulas/${m.slug}`}><Troca nome={`ita-${m.slug}`}><Pico /></Troca>{m.nome}</Link>
          </li>
        ))}
      </Materias>
    </div>
  );
}
