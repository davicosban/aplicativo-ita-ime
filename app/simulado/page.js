import { Simulado } from "@/components/Simulado";

export const metadata = { title: "Simulado" };

export default function Pagina() {
  return (
    <div className="pagina">
      <h1>Simulado cronometrado</h1>
      <p>Uma prova antiga do ITA ou do IME, com o tempo de prova dos editais atuais. O gabarito aparece quando você encerra.</p>
      <Simulado />
    </div>
  );
}
