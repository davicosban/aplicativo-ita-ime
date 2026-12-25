import { Faixa } from "@/components/Faixa";
import { Simulado } from "@/components/Simulado";

export const metadata = { title: "Simulado" };

export default function Pagina() {
  return (
    <>
      <Faixa x={1350} y={3300} titulo="Simulado cronometrado">
        <p>Uma prova antiga do ITA ou do IME, com o tempo de prova dos editais atuais. O gabarito aparece quando você encerra.</p>
      </Faixa>
      <div className="pagina">
        <Simulado />
      </div>
    </>
  );
}
