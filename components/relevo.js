import { contours } from "d3-contour";
import { materias } from "@/data/materias";

// O relevo passa muito além da primeira tela (y 0–900) para continuar atrás da página toda.
const W = 1600, Y0 = -1600, H = 8800, PASSO = 10;
const COLS = W / PASSO + 1, LINS = H / PASSO + 1;

// morros fora da primeira tela, sem matéria: [x, y, altura, raio]
const morros = [
  [1390, 1180, 0.8, 190], [190, 1420, 0.62, 210], [1180, 1880, 0.55, 170], [1500, 2450, 0.85, 200],
  [120, 2350, 0.75, 180], [640, 2900, 0.5, 220], [1350, 3300, 0.7, 180], [220, 3650, 0.8, 200],
  [1050, 4200, 0.65, 210], [180, 4700, 0.6, 170], [1420, 5100, 0.8, 200], [600, 5600, 0.7, 190],
  [1100, 6300, 0.75, 200], [260, 6850, 0.65, 190],
  [300, -500, 0.75, 200], [1250, -850, 0.65, 190],
];

function altitude(x, y) {
  let z = 0.14
    + 0.07 * Math.sin(x / 137 + y / 211)
    + 0.05 * Math.sin(x / 61 - y / 89)
    + 0.022 * Math.sin(x / 29 + y / 37);
  for (const [mx, my, altura, raio] of morros) {
    const dx = x - mx + 30 * Math.sin(y / 47);
    const dy = y - my + 24 * Math.sin(x / 53);
    z += altura * Math.exp(-(dx * dx + dy * dy) / (raio * raio));
  }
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

const curvaDoRio = (y) => 880 - y * 0.55 + 55 * Math.sin(y / 90);
// fora da primeira tela o rio serpenteia, partindo do mesmo ponto
const rio = (y) => {
  if (y > 900) return curvaDoRio(900) - 318 * Math.sin((y - 900) / 300);
  if (y < 0) return curvaDoRio(0) + 29 * Math.sin(y / 480);
  return curvaDoRio(y);
};

export function relevo() {
  const grade = new Array(COLS * LINS);
  for (let j = 0; j < LINS; j++)
    for (let i = 0; i < COLS; i++) grade[j * COLS + i] = altitude(i * PASSO, Y0 + j * PASSO);

  const niveis = Array.from({ length: 24 }, (_, i) => -0.1 + i * 0.055);
  const curvas = contours().size([COLS, LINS]).thresholds(niveis)(grade).map((c, i) => ({
    mestra: i % 5 === 0,
    nivel: c.value,
    d: c.coordinates
      .flatMap((poligono) => poligono.map((anel) =>
        "M" + anel.map(([x, y]) => `${((x - 0.5) * PASSO).toFixed(1)},${(Y0 + (y - 0.5) * PASSO).toFixed(1)}`).join("L") + "Z"))
      .join(""),
  }));

  const curso = "M" + Array.from({ length: H / 20 + 1 }, (_, i) => `${rio(Y0 + i * 20).toFixed(1)},${Y0 + i * 20}`).join("L");
  return { W, Y0, H, curvas, curso };
}
