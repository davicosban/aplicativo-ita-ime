import { Constelacao } from "./Constelacao";
import { Estacao } from "./Estacao";
import { Farol } from "./Farol";
import { Pico } from "./Pico";
import { Linhas, Rota } from "./Rota";
import { Troca } from "./Troca";
import { Terreno } from "./Terreno";
import { ceu, cidade, mar } from "./relevos";

// Abertura das páginas internas. Cada carta abre do seu jeito:
// ITA–IME, placa sobre o relevo; Militares, terra com o título e mar ao lado; Fuvest, constelação no céu; Enem, placa de rua sobre a planta da cidade.
export function Faixa({ carta, materia, x, y, titulo, nomeTitulo, volta, porte, children }) {
  const placa = (
    <div className="placa">
      {volta}
      <Troca nome={nomeTitulo} tipo="titulo"><h1>{titulo}</h1></Troca>
      {children}
    </div>
  );
  const nome = materia && `${carta.id}-${materia.slug}`;
  const farol = carta?.id === "militares" && (materia ?? { x: 1400, y: 700 });

  if (farol)
    return (
      <header data-porte={porte} className="faixa costa">
        {placa}
        <div className="mar" aria-hidden="true">
          <div className="recorte" style={{ ...mar, "--x": farol.x, "--y": farol.y }}>
            <Rota carta="militares" />
            {materia && <span className="marco"><Troca nome={nome}><Farol /></Troca></span>}
          </div>
        </div>
      </header>
    );

  if (carta?.id === "fuvest")
    return (
      <header data-porte={porte} className="faixa noite" style={ceu}>
        <Troca nome={nome}><Constelacao figura={materia?.slug} /></Troca>
        {placa}
      </header>
    );

  if (carta?.id === "enem") {
    const { x, y } = materia ?? { x: 1300, y: 640 };
    return (
      <header data-porte={porte} className="faixa rua">
        <div className="recorte" aria-hidden="true" style={{ ...cidade, "--x": x, "--y": y }}>
          <Linhas />
          {materia && <span className="marco"><Troca nome={nome}><Estacao materia={materia.slug} /></Troca></span>}
        </div>
        {placa}
      </header>
    );
  }

  const alvo = materia?.y ?? y;
  return (
    <header data-porte={porte} className="faixa">
      <div className="recorte" aria-hidden="true" style={{ "--x": materia?.x ?? x, "--y": alvo }}>
        <Terreno de={alvo - 200} ate={alvo + 700} />
        <Rota carta="ita" />
        <span className="marco"><Troca nome={nome}><Pico /></Troca></span>
      </div>
      {placa}
    </header>
  );
}
