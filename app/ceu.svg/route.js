import { contours } from "d3-contour";

export const dynamic = "force-static";

// Céu da carta Fuvest: Via Láctea em duas tintas, grade de coordenadas e estrelas sorteadas com semente fixa.
const W = 1600, H = 1600, P = 20, N = W / P + 1;

export function GET() {
  let s = 7;
  const acaso = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const grade = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i * P, y = j * P;
    const meio = (x - y) / 1.414 + 90 * Math.sin((x + y) / 310) + 40 * Math.sin((x + y) / 97);
    grade.push(Math.exp(-((meio / 230) ** 2)) + 0.13 * Math.sin(x / 83 + y / 41) + 0.09 * Math.sin(x / 37 - y / 53));
  }
  const via = contours().size([N, N]).thresholds([0.3, 0.68])(grade).map((c, i) =>
    `<path fill="${["#1c2b80", "#2a3c9a"][i]}" d="${c.coordinates.flatMap((p) => p.map((a) => "M" + a.map(([x, y]) => `${((x - 0.5) * P).toFixed(0)},${((y - 0.5) * P).toFixed(0)}`).join("L") + "Z")).join("")}"/>`).join("");
  const aneis = [200, 400, 600, 800, 1000].map((r) => `<circle cx="800" cy="800" r="${r}"/>`).join("");
  const raios = Array.from({ length: 12 }, (_, i) => `M800,800L${(800 + 1200 * Math.cos((i * Math.PI) / 6)).toFixed(0)},${(800 + 1200 * Math.sin((i * Math.PI) / 6)).toFixed(0)}`).join("");
  const estrelas = Array.from({ length: 620 }, () => {
    const m = acaso();
    return `<circle cx="${(acaso() * W).toFixed(0)}" cy="${(acaso() * H).toFixed(0)}" r="${(0.8 + 2 * m ** 6).toFixed(1)}" fill-opacity="${(0.35 + 0.5 * m).toFixed(2)}"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#121c62"/>${via}<g fill="none" stroke="#93a3ee" stroke-opacity=".28">${aneis}<path d="${raios}"/></g><g fill="#fff">${estrelas}</g></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
