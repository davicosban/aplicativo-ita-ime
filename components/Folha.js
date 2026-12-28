import Link from "next/link";
import { Constelacao } from "./Constelacao";
import { Estacao } from "./Estacao";
import { Farol } from "./Farol";
import { Pico } from "./Pico";
import { Linhas, Rota } from "./Rota";
import { Terreno } from "./Terreno";
import { Troca } from "./Troca";
import { ceu, cidade, mar } from "./relevos";

// Uma folha do mapa: o pedaço da carta onde fica a matéria.
export function Folha({ carta, materia, href, children }) {
  const { slug, nome, x, y } = materia;
  const id = `${carta.id}-${slug}`;
  const marco = (simbolo) => <span className="marco"><Troca nome={id}>{simbolo}</Troca></span>;
  const fundo = {
    ita: () => <div className="recorte" style={{ "--x": x, "--y": y }}><Terreno de={y - 700} ate={y + 900} /><Rota carta="ita" />{marco(<Pico />)}</div>,
    militares: () => <div className="recorte" style={{ ...mar, "--x": x, "--y": y }}><Rota carta="militares" />{marco(<Farol />)}</div>,
    enem: () => <div className="recorte" style={{ ...cidade, "--x": x, "--y": y }}><Linhas />{marco(<Estacao materia={slug} />)}</div>,
    fuvest: () => <Troca nome={id}><Constelacao figura={slug} /></Troca>,
  }[carta.id];
  return (
    <Link href={href} className="trecho">
      <span className="fundo" aria-hidden="true" style={carta.id === "fuvest" ? { ...ceu, "--px": `${x}%`, "--py": `${y}%` } : undefined}>{fundo()}</span>
      <span className="rotulo"><Troca nome={`titulo-${id}`} tipo="titulo"><span className="nome">{nome}</span></Troca>{children}</span>
    </Link>
  );
}
