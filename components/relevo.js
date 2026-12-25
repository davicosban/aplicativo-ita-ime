import { contours } from "d3-contour";
import { materias } from "@/data/materias";

const W = 1600, H = 900, PASSO = 10;
const COLS = W / PASSO + 1, LINS = H / PASSO + 1;

function altitude(x, y) {
  let z = 0.14
    + 0.07 * Math.sin(x / 137 + y / 211)
    + 0.05 * Math.sin(x / 61 - y / 89)
    + 0.022 * Math.sin(x / 29 + y / 37);
  for (const m of materias) {
    // distorce a distância para as curvas não saírem como círculos
    const dx = x - m.x + 26 * Math.sin(y / 47);
    const dy = y - m.y + 22 * Math.sin(x / 53);
    z += m.altura * Math.exp(-(dx * dx + dy * dy) / (m.raio * m.raio));
  }
  // vale onde passa o rio
  z -= 0.3 * Math.exp(-((x - rio(y)) ** 2) / 8100);
  return z;
}

const rio = (y) => 880 - y * 0.55 + 55 * Math.sin(y / 90);

export function relevo() {
  const grade = new Array(COLS * LINS);
  for (let j = 0; j < LINS; j++)
    for (let i = 0; i < COLS; i++) grade[j * COLS + i] = altitude(i * PASSO, j * PASSO);

  const niveis = Array.from({ length: 24 }, (_, i) => -0.1 + i * 0.055);
  const curvas = contours().size([COLS, LINS]).thresholds(niveis)(grade).map((c, i) => ({
    mestra: i % 5 === 0,
    nivel: c.value,
    d: c.coordinates
      .flatMap((poligono) => poligono.map((anel) =>
        "M" + anel.map(([x, y]) => `${((x - 0.5) * PASSO).toFixed(1)},${((y - 0.5) * PASSO).toFixed(1)}`).join("L") + "Z"))
      .join(""),
  }));

  const curso = "M" + Array.from({ length: 47 }, (_, i) => `${rio(i * 20).toFixed(1)},${i * 20}`).join("L");
  return { W, H, curvas, curso };
}
