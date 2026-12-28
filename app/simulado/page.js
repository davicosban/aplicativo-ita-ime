import { Cena } from "@/components/Cena";
import { Simulado } from "@/components/Simulado";

export const metadata = { title: "Simulado" };

export default function Pagina() {
  return (
    <>
      <Cena tipo="relogio" destaque={5} titulo="Simulado cronometrado">
        <p>Uma prova antiga do ITA ou do IME, com o tempo de prova dos editais atuais. O gabarito aparece quando você encerra.</p>
      </Cena>
      <div className="pagina">
        <Simulado />
      </div>
    </>
  );
}
