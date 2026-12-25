import { relevo } from "@/components/relevo";
import { materias } from "@/data/materias";

export const dynamic = "force-static";

const estilo = `
path,line{fill:none;vector-effect:non-scaling-stroke}
.curva{stroke:#9a5723;stroke-width:.9;stroke-opacity:.75}
.mestra{stroke-width:1.9;stroke-opacity:1}
.mata{fill:#f6f9f3}
.alto{fill:#f1e3c8}
.rio{stroke:#4a93bd;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
line{stroke:#33546e;stroke-opacity:.35;stroke-width:1}
.rota{stroke:#b02a17;stroke-width:3;stroke-dasharray:12 8}`;

export function GET() {
  const { W, Y0, H, curvas, curso } = relevo();
  const rota = [materias[3], materias[0], materias[1], materias[2], materias[4]]
    .map((m, i) => `${i ? "L" : "M"}${m.x},${m.y}`).join("");

  const terreno = curvas.map((c) => {
    const classes = ["curva", c.mestra && "mestra", c.nivel > 0.14 && c.nivel < 0.2 && "mata", c.nivel > 0.6 && c.nivel < 0.66 && "alto"];
    return `<path class="${classes.filter(Boolean).join(" ")}" d="${c.d}"/>`;
  }).join("");
  const grade = [
    ...Array.from({ length: 9 }, (_, i) => `<line x1="${i * 200}" x2="${i * 200}" y1="${Y0}" y2="${Y0 + H}"/>`),
    ...Array.from({ length: Math.ceil(H / 225) }, (_, i) => `<line x1="0" x2="${W}" y1="${(i - 7) * 225}" y2="${(i - 7) * 225}"/>`),
  ].join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${Y0} ${W} ${H}" width="${W}" height="${H}"><style>${estilo}</style><rect y="${Y0}" width="${W}" height="${H}" fill="#d3e3b6"/>${terreno}<path class="rio" d="${curso}"/>${grade}<path class="rota" d="${rota}"/></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
