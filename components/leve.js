// Animações de troca de página para o Safari e o iPhone, sem View Transition (ver app/layout.js).
// Só movem elementos comuns e tudo o que é criado aqui sai da página quando acaba.
const solta = "cubic-bezier(.23, 1, .32, 1)";
const corre = "cubic-bezier(.45, 0, .1, 1)";
const copiar = ["color", "fill", "stroke", "stroke-width", "stroke-opacity", "r", "stroke-linejoin", "stroke-linecap", "font-family", "font-size", "font-weight", "font-stretch", "font-style", "letter-spacing", "line-height", "text-align", "text-wrap", "background-color", "border-top", "border-right", "border-bottom", "border-left", "border-radius", "box-shadow", "padding-top", "padding-right", "padding-bottom", "padding-left", "paint-order", "overflow-wrap", "display"];

// cópia solta do elemento, com a aparência que ele tem agora
function copia(el, r) {
  const c = el.cloneNode(true);
  const de = [el, ...el.querySelectorAll("*")];
  [c, ...c.querySelectorAll("*")].forEach((n, i) => {
    const s = getComputedStyle(de[i]);
    for (const p of copiar) n.style.setProperty(p, s.getPropertyValue(p));
    n.style.animation = "none";
  });
  Object.assign(c.style, { position: "absolute", margin: 0, maxWidth: "none", left: `${r.x}px`, top: `${r.y}px`, width: `${r.width + 1}px`, height: `${r.height}px` });
  return c;
}

const naTela = (r) => r.width && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;

// o símbolo ou o título viaja da página antiga até o lugar dele na nova
function viajar(velho, novo, camada, mergulho) {
  const a = velho.getBoundingClientRect(), b = novo.getBoundingClientRect();
  if (!naTela(a) || !naTela(b)) return null;
  const titulo = novo.dataset.tipo === "titulo";
  const ponto = (el, r) => {
    const s = getComputedStyle(el);
    return [titulo ? parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth) : r.width / 2, r.height / 2];
  };
  const [ax, ay] = ponto(velho, a), [bx, by] = ponto(novo, b);
  const k = titulo ? parseFloat(getComputedStyle(velho).fontSize) / parseFloat(getComputedStyle(novo).fontSize) : a.height / b.height;
  const dx = a.x + ax - b.x - bx, dy = a.y + ay - b.y - by;
  const sai = copia(velho, a), entra = copia(novo, b);
  sai.style.transformOrigin = `${ax}px ${ay}px`;
  entra.style.transformOrigin = `${bx}px ${by}px`;
  camada.append(sai, entra);
  velho.style.visibility = novo.style.visibility = "hidden";
  if (mergulho && !titulo) {
    // na Fuvest: cresce até o meio da tela, junto com o mapa, e depois se encaixa no topo da página
    const v = (nome) => parseFloat(document.documentElement.style.getPropertyValue(nome));
    const z = v("--zoom");
    const passo = (x, y, e) => `translate(${x}px, ${y}px) scale(${e})`;
    const [mx, my] = [a.x + ax + v("--vai-x"), a.y + ay + v("--vai-y")];
    const caminho = (px, py, base) => [
      { transform: passo(a.x + ax - px, a.y + ay - py, a.height / base), easing: "cubic-bezier(.5, 0, .2, 1)" },
      { transform: passo(mx - px, my - py, (a.height * z) / base), offset: 0.58, easing: "cubic-bezier(.4, 0, .1, 1)" },
      { transform: passo(b.x + bx - px, b.y + by - py, b.height / base) },
    ];
    sai.animate(caminho(a.x + ax, a.y + ay, a.height), { duration: 720, fill: "both" });
    entra.animate(caminho(b.x + bx, b.y + by, b.height), { duration: 720, fill: "both" });
    sai.animate({ opacity: [1, 0] }, { duration: 150, fill: "both" });
    entra.animate({ opacity: [0, 1] }, { duration: 100, fill: "both" });
    return novo;
  }
  const jeito = { duration: 380, easing: titulo ? "cubic-bezier(.3, 0, .1, 1)" : solta, fill: "both" };
  sai.animate({ transform: ["none", `translate(${-dx}px, ${-dy}px) scale(${1 / k})`] }, jeito);
  entra.animate({ transform: [`translate(${dx}px, ${dy}px) scale(${k})`, "none"] }, jeito);
  sai.animate({ opacity: [1, 0] }, { duration: 180, fill: "both" });
  entra.animate({ opacity: [0, 1] }, { duration: 180, delay: titulo ? 100 : 0, fill: "both" });
  return novo;
}

// Chamada depois que o React trocou a página e antes da pintura. Devolve a função que encerra tudo.
export function animarLeve({ velha, nova, rolagem, rumo, carta, abaVelha, abaNova }) {
  const raiz = document.documentElement;
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // a página que o React acabou de tirar volta por um instante, só para sair
  delete raiz.dataset.rumo;
  const saindo = document.createElement("div");
  saindo.className = "saindo";
  saindo.dataset.carta = carta;
  saindo.inert = true;
  velha.querySelectorAll("iframe").forEach((v) => v.remove());
  velha.style.top = `${nova.offsetTop - rolagem}px`;
  saindo.append(velha);
  document.body.append(saindo);

  const camada = document.createElement("div");
  camada.className = "voando";
  camada.inert = true;
  const escondidos = [];
  const mergulho = rumo === "aproxima" && carta === "fuvest";
  if (!calmo && !["vai", "volta", "carta"].includes(rumo)) {
    document.body.append(camada);
    const antigos = new Map([...velha.querySelectorAll("[data-troca]")].map((e) => [e.dataset.troca, e]));
    for (const novo of nova.querySelectorAll("[data-troca]")) {
      const velho = antigos.get(novo.dataset.troca);
      const foi = velho && viajar(velho, novo, camada, mergulho);
      if (foi) escondidos.push(foi);
    }
  }
  // o traço corre até a aba nova
  if (!calmo && abaVelha?.isConnected && abaNova && abaVelha !== abaNova) {
    const a = abaVelha.getBoundingClientRect(), b = abaNova.getBoundingClientRect();
    if (a.width && b.width) abaNova.animate(
      { transform: [`translateX(${a.x - b.x}px) scaleX(${a.width / b.width})`, "none"], transformOrigin: ["0 50%", "0 50%"] },
      { duration: 380, easing: corre, pseudoElement: "::after" });
  }
  raiz.dataset.rumo = rumo;

  const pousar = () => { escondidos.forEach((e) => { e.style.visibility = ""; }); camada.remove(); };
  const prazos = [setTimeout(pousar, mergulho ? 730 : 390), setTimeout(() => saindo.remove(), mergulho ? 730 : rumo === "carta" ? 650 : 450)];
  return () => { prazos.forEach(clearTimeout); pousar(); saindo.remove(); };
}
