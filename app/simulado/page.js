import { Simulado } from "@/components/Simulado";

export const metadata = { title: "Simulado" };

export default function Pagina() {
  return (
    <div className="pagina">
      <h1>Simulado cronometrado</h1>
      <p>Uma prova antiga do ITA com o tempo de prova do edital 2027. O gabarito aparece quando você encerra.</p>
      <Simulado />
    </div>
  );
}
