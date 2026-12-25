import { relevo } from "@/components/relevo";
import { materias } from "@/data/materias";

export const claro = { baixada: "#d3e3b6", folha: "#f6f9f3", alto: "#f1e3c8", curva: "#9a5723", agua: "#4a93bd", grade: "#33546e", gradeOpacidade: 0.35, rota: "#b02a17" };
export const escuro = { baixada: "#1a2b1c", folha: "#111a15", alto: "#2a2418", curva: "#a5713f", agua: "#2f6c8f", grade: "#7fa3bd", gradeOpacidade: 0.2, rota: "#ff7a5c" };

const estilo = (cor) => `
path,line{fill:none;vector-effect:non-scaling-stroke}
.curva{stroke:${cor.curva};stroke-width:.9;stroke-opacity:.75}
.mestra{stroke-width:1.9;stroke-opacity:1}
.mata{fill:${cor.folha}}
.alto{fill:${cor.alto}}
.rio{stroke:${cor.agua};stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
line{stroke:${cor.grade};stroke-opacity:${cor.gradeOpacidade};stroke-width:1}
.rota{stroke:${cor.rota};stroke-width:3;stroke-dasharray:12 8}`;

export function desenhar(cor) {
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

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${Y0} ${W} ${H}" width="${W}" height="${H}"><style>${estilo(cor)}</style><rect y="${Y0}" width="${W}" height="${H}" fill="${cor.baixada}"/>${terreno}<path class="rio" d="${curso}"/>${grade}<path class="rota" d="${rota}"/></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
