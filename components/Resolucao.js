import { figuras } from "./FigurasResolvidas";
import { Formula } from "./Formula";

// Peças comuns às resoluções escritas. Entre $ é fórmula, que fica junto da pontuação vizinha; entre ** é negrito. Fórmula comprida pode quebrar de linha.
export const Texto = ({ t }) => t.split(/(\(?\$[^$]+\$[,.:;?)]{0,2}|\*\*[^*]+\*\*)/).map((parte, i) => (
  i % 2 === 0 ? parte
    : parte[0] === "*" ? <strong key={i}>{parte.slice(2, -2)}</strong>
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
