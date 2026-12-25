import { Constelacao } from "./Constelacao";
import { Farol } from "./Farol";
import { Pico } from "./Pico";
import { ceu, mar, relevos } from "./relevos";

// Abertura das páginas internas. Cada carta abre do seu jeito:
// ITA–IME, placa sobre o relevo; Militares, terra com o título e mar ao lado; Fuvest, constelação no céu.
export function Faixa({ carta, materia, x, y, titulo, volta, children }) {
  const placa = (
    <div className="placa">
      {volta}
      <h1>{titulo}</h1>
      {children}
    </div>
  );
  const farol = carta?.id === "militares" && (materia ?? { x: 1400, y: 700 });

  if (farol)
    return (
      <header className="faixa costa">
        {placa}
        <div className="mar" aria-hidden="true">
          <div className="recorte" style={{ ...mar, "--x": farol.x, "--y": farol.y }}>
            {materia && <span className="marco"><Farol /></span>}
          </div>
        </div>
      </header>
    );

  if (carta?.id === "fuvest")
    return (
      <header className="faixa noite" style={ceu}>
        <Constelacao figura={materia?.slug} />
        {placa}
      </header>
    );

  return (
    <header className="faixa">
      <div className="recorte" aria-hidden="true" style={{ ...relevos, "--x": materia?.x ?? x, "--y": materia?.y ?? y }}>
        <span className="marco"><Pico /></span>
      </div>
      {placa}
    </header>
  );
}
