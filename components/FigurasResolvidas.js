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

const seta = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${f1(x2 - 10 * Math.cos(a + d))},${f1(y2 - 10 * Math.sin(a + d))}`;
  return `M${f1(x1)},${f1(y1)}L${f1(x2)},${f1(y2)}M${p(.55)}L${f1(x2)},${f1(y2)}L${p(-.55)}`;
};

const Esferas = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 410 325" role="img" aria-label="Forças na esfera menor: a força F para a direita, acima do centro; o peso para baixo; a normal do piso para cima e o atrito do piso para a direita; no contato com a esfera maior, a normal para a esquerda e para baixo e o atrito para cima.">
      <path d="M10,260H400" />
      <circle className="aro" cx="110" cy="200" r="60" /><circle className="aro" cx="279.7" cy="140" r="120" />
      <path className="seta" d={[seta(4, 170, 57, 170), seta(110, 200, 110, 243), seta(110, 308, 110, 264), seta(110, 260, 156, 260), seta(166.6, 180, 128, 193.6), seta(166.6, 180, 152, 138.5)].join("")} />
      <text x="16" y="158">F</text><text x="102" y="222" textAnchor="end">mg</text><text x="98" y="304" textAnchor="end">N₂</text><text x="146" y="286">f₂</text><text x="134" y="180" textAnchor="middle">N₁</text><text x="140" y="128" textAnchor="middle">f₁</text>
    </svg>
  </figure>
);

function Tempo({ titulo, f, saltos, lo, hi, marcas }) {
  const X = (t) => 45 + t * 110, Y = (v) => 175 - ((v - lo) / (hi - lo)) * 150;
  const linha = (de, ate) => "M" + Array.from({ length: 41 }, (_, i) => { const t = de + (i * (ate - de)) / 40; return `${f1(X(t))},${f1(Y(f(t, de)))}`; }).join("L");
  return (
    <figure className="desenho">
      <svg viewBox="0 0 230 210" role="img" aria-label={saltos ? "Velocidade vertical pelo tempo: cai de 0 a menos 5, salta para 6,25 e cai até menos 3,75 metros por segundo em 1,5 segundo." : "Altura pelo tempo: cai de 1,75 a 0,5 metro em meio segundo, sobe a 2,45 e volta a 1,75 metro em 1,5 segundo."}>
        <path className="eixo" d={`M45,14V178M45,${f1(Y(0))}H222`} />
        {marcas.map(([t, v, texto]) => <g key={texto}><path className="guia" d={`M45,${f1(Y(v))}H${f1(X(t))}`} /><text x="39" y={f1(Y(v) + 5)} textAnchor="end">{texto}</text></g>)}
        {saltos && <path className="guia" d={`M${X(.5)},${f1(Y(-5))}V${f1(Y(6.25))}`} />}
        <path className="curva" d={linha(0, .5) + linha(.5, 1.5)} />
        {[.5, 1, 1.5].map((t) => <text key={t} x={X(t)} y="200" textAnchor="middle">{String(t).replace(".", ",")}</text>)}
      </svg>
      <figcaption><strong>{titulo}</strong>tempo em segundos</figcaption>
    </figure>
  );
}
const Rebatida = () => (
  <div className="tres-desenhos">
    <Tempo titulo="Altura (m)" lo={0} hi={2.6} f={(t, de) => (de ? .5 + 6.25 * (t - .5) - 5 * (t - .5) ** 2 : 1.75 - 5 * t * t)} marcas={[[1.5, 1.75, "1,75"], [.5, .5, "0,5"], [1.125, 2.453, "2,45"]]} />
    <Tempo titulo="Velocidade vertical (m/s)" saltos lo={-6} hi={7} f={(t, de) => (de ? 6.25 - 10 * (t - .5) : -10 * t)} marcas={[[.5, 6.25, "6,25"], [.5, -5, "−5"], [1.5, -3.75, "−3,75"]]} />
  </div>
);

const Micanga = () => (
  <figure className="desenho" style={{ maxWidth: "20rem" }}>
    <svg viewBox="0 0 300 265" role="img" aria-label="Aro que gira em torno do diâmetro vertical. Na miçanga, a um ângulo teta zero do ponto mais baixo, atuam o peso para baixo, a força centrífuga para fora e a normal para o centro do aro.">
      <path className="guia" d="M130,6V250M130,120L202.8,181.1" />
      <circle className="aro" cx="130" cy="120" r="95" />
      <path d="M130,160A40,40 0 0 0 160.6,145.7" />
      <path className="seta" d={[seta(202.8, 181.1, 202.8, 226), seta(202.8, 181.1, 256.3, 181.1), seta(202.8, 181.1, 149.3, 136.2)].join("")} />
      <circle cx="202.8" cy="181.1" r="6" />
      <text x="150" y="176" textAnchor="middle">θ₀</text><text x="211" y="238">mg</text><text x="236" y="169">mΩ²r</text><text x="178" y="140">N</text><text x="138" y="18">Ω</text>
    </svg>
    <figcaption>r = R sen θ₀ é a distância até o eixo.</figcaption>
  </figure>
);

const Placa = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 175" role="img" aria-label="Raios que saem de S, entram na placa e se cruzam a três quartos de d da primeira face; ao sair, cruzam-se de novo a um quarto de d da segunda face.">
      <rect className="vidro" x="140" y="8" width="160" height="124" />
      <path className="eixo" d="M8,70H414M140,8V132M300,8V132" />
      <path className="seta" d={[1, -1].map((s) => `M20,70L140,${70 - 48 * s}L300,${70 + 16 * s}L${340},70` + seta(340, 70, 400, 70 - 24 * s)).join("")} />
      {[20, 260, 340].map((x) => <circle key={x} cx={x} cy="70" r="5" />)}
      <path className="guia" d="M20,78V146M140,132V146M260,78V146M300,132V146M340,78V146" />
      <text x="14" y="58">S</text><text x="80" y="164" textAnchor="middle">3d/4</text><text x="200" y="164" textAnchor="middle">3d/4</text><text x="280" y="164" textAnchor="middle">d/4</text><text x="322" y="164" textAnchor="middle">d/4</text>
    </svg>
  </figure>
);

// o quadrado e o retângulo já com as medidas da resposta: r = 5
const Quadrado = () => {
  const X = (x) => 150 + x * 24, Y = (y) => 134 - y * 24, linha = (...ps) => "M" + ps.map(([x, y]) => `${f1(X(x))},${f1(Y(y))}`).join("L");
  return (
    <figure className="desenho" style={{ maxWidth: "20rem" }}>
      <svg viewBox="0 0 300 268" role="img" aria-label="Círculo de centro O com um diâmetro horizontal que começa em P. O quadrado tem dois vértices na circunferência, P e Q, e o centro O fica no lado oposto. O retângulo tem a base no diâmetro e os dois vértices de cima na circunferência, um deles em Q.">
        <circle className="aro" cx={X(0)} cy={Y(0)} r="120" />
        <path className="eixo" d={linha([-5, 0], [5, 0])} />
        <path d={linha([-3, 0], [-3, 4], [3, 4], [3, 0])} />
        <path className="reta-b" d={linha([-5, 0], [-3, 4], [1, 2], [-1, -2]) + "Z"} />
        <path className="guia" d={linha([0, 0], [3, -4])} />
        {[[-5, 0], [-3, 4], [3, 4], [0, 0]].map(([x, y]) => <circle key={x} cx={X(x)} cy={Y(y)} r="5" />)}
        <text x="12" y="140">P</text><text x="66" y="28">Q</text><text x="158" y="128">O</text><text x="74" y="154">H</text><text x="68" y="92">L</text><text x="130" y="60">L</text><text x="192" y="178">r</text>
      </svg>
    </figure>
  );
};

const Fio = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 270" role="img" aria-label="A carga negativa está à esquerda e anda para a direita, rumo ao fio vertical com corrente para cima. Três linhas verticais e três horizontais formam quatro quadrados. A está acima, antes da segunda linha vertical; B está acima, depois dela; C está à frente, na terceira linha; D está abaixo, depois da segunda; E está abaixo, antes dela.">
      <path className="guia" d="M50,20V250M121,20V250M192,20V250M50,64H270M50,135H270M50,206H270" />
      <path className="parede" d="M360,14V256" style={{ strokeWidth: 3 }} />
      <path className="seta" d={seta(50, 135, 100, 135) + seta(360, 160, 360, 100)} />
      <circle cx="50" cy="135" r="7" />
      {[["A", 92, 64, 92, 48], ["B", 154, 64, 154, 48], ["C", 192, 135, 208, 128], ["D", 154, 206, 154, 234], ["E", 92, 206, 92, 234]].map(([l, x, y, a, b]) => <g key={l}><circle className="fonte" cx={x} cy={y} r="4.5" /><text x={a} y={b} textAnchor="middle">{l}</text></g>)}
      <text x="38" y="141" textAnchor="end">−Q</text><text x="76" y="126" textAnchor="middle">v</text><text x="374" y="126">i</text>
    </svg>
  </figure>
);

const Gangorra = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 265" role="img" aria-label="Um fio prende a partícula da esquerda, passa por cima da polia A, por baixo da polia B e sobe até a ponta esquerda de uma barra. O apoio da barra fica a 2 metros dessa ponta e a 5 metros da outra, onde a segunda partícula está pendurada.">
      <path className="parede" d="M30,20H190" />
      <path d="M70,20V100M170,20V140" />
      <path className="reta-b" d="M35,190V100A35,35 0 0 1 105,100V140A65,65 0 0 0 235,140V62M390,62V150" />
      <circle className="aro" cx="70" cy="100" r="29" /><circle className="aro" cx="170" cy="140" r="59" />
      <path d="M235,62H390M279,62l-13,22h26z" style={{ strokeWidth: 3 }} />
      <circle cx="35" cy="196" r="10" /><circle cx="390" cy="156" r="10" />
      <text x="70" y="122" textAnchor="middle">A</text><text x="170" y="172" textAnchor="middle">B</text><text x="35" y="230" textAnchor="middle">m</text><text x="390" y="190" textAnchor="middle">m</text><text x="257" y="48" textAnchor="middle">2 m</text><text x="335" y="48" textAnchor="middle">5 m</text>
    </svg>
  </figure>
);

const Engrenagens = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 400 262" role="img" aria-label="Três eixos na mesma horizontal. À esquerda, o disco A, com a massa m pendurada na borda esquerda. No meio, B e C no mesmo eixo; A encosta em B. À direita, D e E no mesmo eixo; C encosta em D. A massa 2m pende da borda direita de E.">
      <circle className="aro" cx="60" cy="110" r="30" />
      <circle className="aro" cx="150" cy="110" r="60" /><circle className="aro" cx="150" cy="110" r="30" />
      <circle className="aro" cx="270" cy="110" r="90" /><circle className="aro" cx="270" cy="110" r="30" />
      {[60, 150, 270].map((x) => <circle key={x} className="fonte" cx={x} cy="110" r="3" />)}
      <path className="reta-b" d="M30,110V200M300,110V222" />
      <circle cx="30" cy="206" r="9" /><circle cx="300" cy="230" r="11" />
      <text x="60" y="100" textAnchor="middle">A</text><text x="150" y="100" textAnchor="middle">C</text><text x="150" y="160" textAnchor="middle">B</text><text x="270" y="100" textAnchor="middle">E</text><text x="270" y="54" textAnchor="middle">D</text><text x="46" y="212">m</text><text x="320" y="236">2m</text>
    </svg>
  </figure>
);

const Cargas = () => (
  <figure className="desenho" style={{ maxWidth: "21rem" }}>
    <svg viewBox="0 0 320 236" role="img" aria-label="Quadrado de lado L. Em cima, duas cargas +q. Embaixo, −q à esquerda e +q à direita. A carga de baixo à direita está presa por um fio que sobe inclinado para a direita até o teto.">
      <path className="guia" d="M60,40H210V190H60Z" />
      <path className="parede" d="M250,37H314" />
      <path className="reta-b" d="M210,190L284,40" />
      {[[60, 40], [210, 40], [60, 190], [210, 190]].map(([x, y]) => <circle key={x + y} cx={x} cy={y} r="8" />)}
      <text x="60" y="22" textAnchor="middle">+q</text><text x="210" y="22" textAnchor="middle">+q</text><text x="60" y="218" textAnchor="middle">−q</text><text x="210" y="218" textAnchor="middle">+q</text><text x="135" y="30" textAnchor="middle">L</text><text x="42" y="120" textAnchor="middle">L</text><text x="260" y="130">fio</text>
    </svg>
  </figure>
);

const Trapezio = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 205" role="img" aria-label="Trapézio de altura L que anda para a direita com velocidade u. O lado da direita é inclinado e faz ângulo beta com a horizontal. O vértice de baixo está à distância h do ponto P, de onde sai um objeto com velocidade v, a um ângulo alfa com a horizontal.">
      <path d="M50,160V50H228.5L165,160Z" />
      <path className="guia" d="M165,160H412M290,160L402,95.3" />
      <path className="seta" d={seta(208, 85, 258, 85) + seta(290, 160, 338, 132.3)} />
      <path d="M193,160A28,28 0 0 0 179,135.8M326,160A36,36 0 0 0 321.2,142" />
      <circle cx="290" cy="160" r="5" />
      <text x="32" y="112" textAnchor="middle">L</text><text x="268" y="91">u</text><text x="200" y="144">β</text><text x="228" y="186" textAnchor="middle">h</text><text x="290" y="190" textAnchor="middle">P</text><text x="312" y="122" textAnchor="middle">v</text><text x="336" y="154">α</text>
    </svg>
  </figure>
);

const Cubo = () => (
  <figure className="desenho" style={{ maxWidth: "19rem" }}>
    <svg viewBox="0 0 290 236" role="img" aria-label="Cubo com a face ABCD em cima e a face EFGH embaixo. B1 está na aresta AB, perto de A; D1 na aresta AD, perto de A; H1 na aresta GH, perto de G. Os três pontos formam um triângulo que atravessa o cubo.">
      <path className="guia" d="M100,30V150M100,150H240M100,150L50,210" />
      <path d="M100,30H240V150L190,210H50V90ZM50,90H190V210M190,90L240,30" />
      <path className="reta-b" d="M146.7,30L83.3,50L143.3,210Z" />
      {[[146.7, 30], [83.3, 50], [143.3, 210]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
      <text x="92" y="20" textAnchor="middle">A</text><text x="250" y="26">B</text><text x="198" y="106">C</text><text x="32" y="92" textAnchor="middle">D</text><text x="86" y="146" textAnchor="middle">E</text><text x="250" y="156">F</text><text x="200" y="226">G</text><text x="34" y="220" textAnchor="middle">H</text>
      <text x="150" y="18" textAnchor="middle">B₁</text><text x="60" y="48" textAnchor="middle">D₁</text><text x="143" y="232" textAnchor="middle">H₁</text>
    </svg>
  </figure>
);

const Sombra = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 262" role="img" aria-label="Sala com a parede à esquerda. A lâmpada cai na vertical a uma distância 3a da parede. O objeto de altura h está a 2a da parede. O raio que passa pelo topo do objeto chega à parede perto do chão.">
      <path className="parede" d="M40,14V212H400" />
      <path className="guia" d="M340,24V206" />
      <path className="reta-b" d="M340,105L40,205" />
      <path d="M240,210V138.3" style={{ strokeWidth: 9 }} />
      <circle cx="340" cy="105" r="8" />
      <path className="seta" d={seta(364, 80, 364, 128)} />
      <text x="258" y="180">h</text><text x="328" y="22" textAnchor="end">teto, altura H</text>
      <path className="eixo" d="M40,228V240M140,228V240M240,228V240M340,228V240M40,234H340" />
      <text x="90" y="258" textAnchor="middle">a</text><text x="190" y="258" textAnchor="middle">a</text><text x="290" y="258" textAnchor="middle">a</text>
    </svg>
  </figure>
);

// resistor entre dois pontos: retângulo no meio, com o valor ao lado (dx, dy)
const Resistor = ({ de: [a, b], ate: [c, d], valor, dx = 0, dy = -14 }) => {
  const x = (a + c) / 2, y = (b + d) / 2, m = Math.hypot(c - a, d - b), u = (c - a) / m, v = (d - b) / m, l = 17;
  return (
    <>
      <path d={`M${a},${b}L${f1(x - l * u)},${f1(y - l * v)}M${f1(x + l * u)},${f1(y + l * v)}L${c},${d}`} />
      <path d={`M${-l},-7H${l}V7H${-l}Z`} transform={`translate(${x} ${y}) rotate(${f1((Math.atan2(v, u) * 180) / Math.PI)})`} />
      <text x={x + dx} y={y + dy} textAnchor="middle">{valor}</text>
    </>
  );
};
const Circuito = () => {
  const e = [30, 80], d = [450, 80], t = [240, 80], b = [240, 300], me = [135, 190], md = [345, 190], be = [30, 300], bd = [450, 300];
  return (
    <figure className="desenho">
      <svg className="largo" viewBox="0 0 480 330" role="img" aria-label="Circuito com eixo de simetria vertical na fonte de 12 volts. De cada lado: 1 ohm do polo de cima ao canto, 3 ohms do canto ao nó do meio, 12 ohms do polo de cima ao nó do meio, 2 ohms do nó do meio ao canto de baixo, 4 ohms do canto ao polo de baixo e 30 ohms do nó do meio ao polo de baixo. Um resistor de 10 ohms liga os dois cantos de cima.">
        <path d="M30,80V25H223M257,25H450V80M223,18H257V32H223ZM240,80V180M240,200V300M218,180H262M228,200H252" />
        <text x="240" y="54" textAnchor="middle">10</text><text x="254" y="222">12 V</text>
        <Resistor de={t} ate={e} valor="1" /><Resistor de={t} ate={d} valor="1" />
        <Resistor de={e} ate={me} valor="3" dx={-24} dy={12} /><Resistor de={d} ate={md} valor="3" dx={24} dy={12} />
        <Resistor de={t} ate={me} valor="12" dx={-26} dy={0} /><Resistor de={t} ate={md} valor="12" dx={26} dy={0} />
        <Resistor de={me} ate={be} valor="2" dx={-22} dy={-4} /><Resistor de={md} ate={bd} valor="2" dx={22} dy={-4} />
        <Resistor de={be} ate={b} valor="4" dy={27} /><Resistor de={bd} ate={b} valor="4" dy={27} />
        <Resistor de={me} ate={b} valor="30" dx={-26} dy={12} /><Resistor de={md} ate={b} valor="30" dx={26} dy={12} />
        {[e, d, t, b, me, md].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}
      </svg>
    </figure>
  );
};
const Estrutura = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 300" role="img" aria-label="Triângulo retângulo de barras preso a uma parede à esquerda. A está em cima, B embaixo e C à direita de B. A distância AB é 3 metros, e BC, 4 metros. O campo elétrico aponta para baixo.">
      <path className="parede" d="M50,20V260" />
      <path d="M54,40H80M54,220H80" />
      <path d="M80,40V220H320Z" style={{ strokeWidth: 5 }} />
      <circle cx="320" cy="220" r="13" /><circle cx="80" cy="40" r="5" /><circle cx="80" cy="220" r="5" />
      <text x="92" y="36">A</text><text x="62" y="250">B</text><text x="342" y="226">C</text>
      <text x="92" y="136">3 m</text><text x="190" y="250" textAnchor="middle">4 m</text>
      <path className="seta" d={seta(290, 50, 290, 110)} /><text x="304" y="86">E</text>
    </svg>
  </figure>
);
const LenteEspelho = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 520 230" role="img" aria-label="Da esquerda para a direita, sobre o eixo: objeto, imagem c, lente, imagem a, espelho e imagem b. Da lente ao espelho são 18 metros, e do espelho à imagem b, 6 metros. O objeto e c apontam para baixo; a e b, para cima.">
      <path className="eixo" d="M10,110H510" />
      <path d={seta(140, 110, 140, 25) + seta(140, 110, 140, 195)} />
      <path className="parede" d="M392,30V190" />
      <path className="seta" d={seta(56, 110, 56, 160)} />
      <path d={seta(73, 110, 73, 150) + seta(308, 110, 308, 70) + seta(476, 110, 476, 70)} />
      <text x="50" y="98" textAnchor="middle">objeto</text><text x="86" y="172" textAnchor="middle">c</text><text x="308" y="58" textAnchor="middle">a</text><text x="476" y="58" textAnchor="middle">b</text>
      <text x="152" y="34">lente</text><text x="380" y="24" textAnchor="middle">espelho</text>
      <path className="eixo" d="M140,204V216M392,204V216M476,204V216M140,210H476" />
      <text x="266" y="234" textAnchor="middle">18 m</text><text x="434" y="234" textAnchor="middle">6 m</text>
    </svg>
  </figure>
);
const Casca = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 460 260" role="img" aria-label="Casca esférica de raio interno a e externo 2a, com a carga menos Q no centro. A partícula de carga mais q está sobre o eixo x, a 3a do centro, do lado de fora, na direção de um túnel que atravessa a casca.">
      <path className="vidro" fillRule="evenodd" style={{ fill: "currentColor", stroke: "none" }} d="M160,115a100,100 0 1,0 200,0a100,100 0 1,0 -200,0ZM210,115a50,50 0 1,0 100,0a50,50 0 1,0 -100,0Z" />
      <circle className="aro" cx="260" cy="115" r="100" /><circle className="aro" cx="260" cy="115" r="50" />
      <path className="eixo" d="M20,115H450" /><path d="M160,108H211M160,122H211" />
      <circle cx="260" cy="115" r="8" /><circle cx="110" cy="115" r="6" />
      <text x="104" y="98" textAnchor="middle">+q</text><text x="260" y="98" textAnchor="middle">−Q</text>
      <path className="guia" d="M110,122V232M160,122V232M210,122V232" />
      <text x="106" y="252" textAnchor="middle">−3a</text><text x="160" y="252" textAnchor="middle">−2a</text><text x="212" y="252" textAnchor="middle">−a</text><text x="444" y="104" textAnchor="middle">x</text>
    </svg>
  </figure>
);

const CurvasAr = () => (
  <figure className="desenho">
    <svg className="largo" viewBox="0 0 420 320" role="img" aria-label="Velocidade em função da distância horizontal. Todas as curvas partem do mesmo ponto. A do vácuo, tracejada, sobe até o alto à direita. A I sobe até a mesma velocidade final, mais perto. A II termina antes e com velocidade menor. A III termina na mesma distância do vácuo, com velocidade menor. A IV cai logo no começo e termina perto da origem.">
      <path className="eixo" d="M40,300V14M40,290H400" />
      <path className="guia" d="M40,40H352V290" />
      <path className="reta-a" d="M40,236C130,232 220,170 352,40" />
      <path d="M40,236C110,232 170,170 246,40M40,236C120,234 160,214 222,160M40,236C140,236 240,212 352,190M40,236C50,262 56,268 74,262" style={{ strokeWidth: 3 }} />
      {[[352, 40], [246, 40], [222, 160], [352, 190], [74, 262]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />)}
      <text x="222" y="58">I</text><text x="232" y="180">II</text><text x="360" y="196">III</text><text x="84" y="270">IV</text><text x="296" y="120">vácuo</text>
      <text x="16" y="28">v</text><text x="392" y="314">x</text>
    </svg>
  </figure>
);

export const figuras = { curvasAr: CurvasAr, circuito: Circuito, estrutura: Estrutura, lente: LenteEspelho, casca: Casca, sombra: Sombra, engrenagens: Engrenagens, cargas: Cargas, trapezio: Trapezio, cubo: Cubo, quadrado: Quadrado, fio: Fio, gangorra: Gangorra, cruzamentos: Cruzamentos, energias: Energias, drone: Drone, esferas: Esferas, rebatida: Rebatida, micanga: Micanga, placa: Placa };
