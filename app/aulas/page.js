import Link from "next/link";
import { materias } from "@/data/materias";
import { aulas } from "@/data/aulas";
import { Pico } from "@/components/Pico";

export const metadata = { title: "Aulas" };

export default function Aulas() {
  return (
    <div className="pagina">
      <h1>Aulas por matéria</h1>
      <p>Vídeos do YouTube, gratuitos, no player oficial de cada canal.</p>
      <ul className="indice">
        {materias.map((m) => {
          const n = aulas[m.slug].length;
          return (
            <li key={m.slug}>
              <Link href={`/aulas/${m.slug}`}><Pico />{m.nome}</Link>
              <span>{n ? `${n} ${n > 1 ? "playlists" : "playlist"}` : "playlists em escolha"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
