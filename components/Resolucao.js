import { figuras } from "./FigurasResolvidas";
import { Formula } from "./Formula";

// número e unidade ficam na mesma linha, e o nome de um composto não quebra no hífen depois do número
const unidade = "(?:°C|K|L|mL|g|kg|mg|mols?|mmol|m|cm|mm|km|s|ms|ns|min|N|J|kJ|W|V|A|C|Hz|T|Pa|atm|Ω)(?![\\p{L}\\d])";
const comNumero = new RegExp(`(\\d) (?=${unidade})`, "gu"), depoisDaFormula = new RegExp(`^ (?=${unidade})`, "u");
const colar = (t, i) => (i ? t.replace(depoisDaFormula, "\u00a0") : t).replace(comNumero, "$1\u00a0").replace(/(\d)-(?=\(?[\da-z])/g, "$1-\u2060");

// Peças comuns às resoluções escritas. Entre $ é fórmula, que fica junto da pontuação vizinha; entre ** é negrito, que também aceita fórmula. Fórmula comprida pode quebrar de linha.
export const Texto = ({ t }) => t.split(/(\(?\$[^$]+\$[,.:;?)]{0,2}|\*\*[^*]+\*\*)/).map((parte, i) => (
  i % 2 === 0 ? colar(parte, i)
    : parte[0] === "*" ? <strong key={i}><Texto t={parte.slice(2, -2)} /></strong>
      : <span key={i} className={parte.length > 34 ? undefined : "junto"}>{parte.split("$")[0]}<Formula tex={parte.split("$")[1]} />{parte.split("$")[2]}</span>
));

export const Figura = ({ nome }) => { const Desenho = figuras[nome]; return <Desenho />; };

export function Bloco({ b }) {
  if (typeof b === "string") return <p><Texto t={b} /></p>;
  if (b.tex) return <p className="passo"><Formula tex={b.tex} /></p>;
  if (b.figura) return <Figura nome={b.figura} />;
  if (b.afirmacoes) return <dl className="vereditos">{b.afirmacoes.map(([n, veredito, texto]) => <div key={n}><dt>{n}</dt><dd><strong>{veredito}</strong> <Texto t={texto} /></dd></div>)}</dl>;
  return <dl className="resposta-final">{b.resposta.map(([caso, texto]) => <div key={caso}><dt><Formula tex={caso} /></dt>{texto && <dd><Texto t={texto} /></dd>}</div>)}</dl>;
}
