import { Pico } from "./Pico";
import { relevos } from "./relevos";

// Abertura das páginas internas: um recorte do mapa em volta do ponto (x, y), com o título numa placa.
export function Faixa({ x, y, titulo, volta, children }) {
  return (
    <header className="faixa">
      <div className="recorte" aria-hidden="true" style={{ ...relevos, "--x": x, "--y": y }}>
        <span className="marco"><Pico /></span>
      </div>
      <div className="placa">
        {volta}
        <h1>{titulo}</h1>
        {children}
      </div>
    </header>
  );
}
