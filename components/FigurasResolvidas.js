// Desenhos das resoluções, feitos na montagem do site.
const P = Math.PI / 2;
const f1 = (n) => n.toFixed(1);
const curva = (f, X, Y) => "M" + Array.from({ length: 81 }, (_, i) => { const x = -P + (i * 2 * P) / 80; return `${f1(X(x))},${f1(Y(f(x)))}`; }).join("L");

function Cruzamentos() {
  const X = (x) => 260 + x * 150, Y = (y) => 135 - y * 100;
  const reta = (a) => { const l = Math.min(P, 1.2 / a); return `M${f1(X(-l))},${f1(Y(-a * l))}L${f1(X(l))},${f1(Y(a * l))}`; };
  const z = 1.1311; // sen z = 0,8 z
  return (
    <figure className="desenho">
      <svg className="largo" viewBox="0 0 520 270" role="img" aria-label="Senoide e três retas pela origem. A reta mais inclinada só cruza a senoide na origem; a intermediária cruza também em mais e menos teta zero; a menos inclinada só cruza na origem.">
        <path className="eixo" d="M10,135H505M260,8V262" />
        <path className="reta-a" d={reta(1.15)} /><path className="reta-b" d={reta(0.8)} /><path className="reta-c" d={reta(0.45)} />
        <path className="curva" d={curva(Math.sin, X, Y)} />
        <path className="guia" d={`M${f1(X(z))},${f1(Y(Math.sin(z)))}V135`} />
        <path className="eixo" d={`M${f1(X(P))},129v12M${f1(X(-P))},129v12`} />
        {[-z, 0, z].map((x) => <circle key={x} cx={f1(X(x))} cy={f1(Y(Math.sin(x)))} r="5.5" />)}
        <text x={X(P)} y="164" textAnchor="middle">π/2</text><text x={X(-P)} y="122" textAnchor="middle">−π/2</text><text x={X(z)} y="164" textAnchor="middle">θ₀</text><text x="500" y="122" textAnchor="middle">θ</text>
      </svg>
      <figcaption>
        <ul>
          <li><Traco c="curva" /><span>sen θ</span></li>
          <li><Traco c="reta-a" /><span>k/k<sub>c</sub> maior que 1</span></li>
          <li><Traco c="reta-b" /><span>k/k<sub>c</sub> entre 2/π e 1</span></li>
          <li><Traco c="reta-c" /><span>k/k<sub>c</sub> menor que 2/π</span></li>
        </ul>
      </figcaption>
    </figure>
  );
}
const Traco = ({ c }) => <svg viewBox="0 0 40 10" width="40" height="10" aria-hidden="true"><path className={c} d="M1,5H39" /></svg>;

function Poco({ a, titulo, forma }) {
  const u = (x) => Math.cos(x) + (a * x * x) / 2;
  const v = Array.from({ length: 200 }, (_, i) => u(-P + (i * 2 * P) / 199)), lo = Math.min(...v), hi = Math.max(...v);
  const X = (x) => 115 + x * 56, Y = (y) => 160 - ((y - lo) / (hi - lo)) * 115;
  return (
    <figure className="desenho">
      <svg viewBox="0 0 230 210" role="img" aria-label={`Energia potencial: ${forma}`}>
        <path className="eixo" d="M10,178H220M115,178V14" />
        <path className="guia" d={[P, -P].map((x) => `M${f1(X(x))},178V${f1(Y(u(x)))}`).join("")} />
        <path className="curva" d={curva(u, X, Y)} />
        <circle cx="115" cy={f1(Y(1))} r="5" />
        <text x={X(-P)} y="199" textAnchor="middle">−π/2</text><text x="115" y="199" textAnchor="middle">0</text><text x={X(P)} y="199" textAnchor="middle">π/2</text><text x="216" y="170" textAnchor="middle">θ</text><text x="123" y="24">U</text>
      </svg>
      <figcaption><strong>{titulo}</strong>{forma}</figcaption>
    </figure>
  );
}
const Energias = () => (
  <div className="tres-desenhos">
    <Poco a={1.3} titulo={<>k/k<sub>c</sub> ≥ 1</>} forma="um poço" />
    <Poco a={0.8} titulo={<>2/π &lt; k/k<sub>c</sub> &lt; 1</>} forma="dois poços e um morro no centro" />
    <Poco a={0.45} titulo={<>k/k<sub>c</sub> ≤ 2/π</>} forma="um morro" />
  </div>
);

const Drone = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 130" role="img" aria-label="Da esquerda para a direita: fonte parada, drone indo para a direita a 17 metros por segundo e parede indo para a direita a 34 metros por segundo.">
      <path className="guia" d="M10,70H410" />
      <circle className="fonte" cx="40" cy="70" r="11" /><circle cx="200" cy="70" r="11" />
      <path className="parede" d="M320,20V120" />
      <path className="seta" d="M214,70h34m-9,-6l9,6l-9,6M324,70h68m-9,-6l9,6l-9,6" />
      <text x="40" y="106" textAnchor="middle">fonte</text><text x="200" y="106" textAnchor="middle">drone</text><text x="308" y="22" textAnchor="end">parede</text>
      <text x="190" y="50">v = 17 m/s</text><text x="328" y="50">u = 34 m/s</text>
    </svg>
  </figure>
);

export const figuras = { cruzamentos: Cruzamentos, energias: Energias, drone: Drone };
