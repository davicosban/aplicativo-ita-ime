import { cartas } from "@/data/cartas";
import { Cena } from "@/components/Cena";
import { Simulado } from "@/components/Simulado";

export const metadata = { title: "Simulado" };

export default async function Pagina({ params }) {
  const carta = cartas[(await params).carta];
  return (
    <>
      <Cena tipo="relogio" destaque={{ militares: 5, fuvest: 5, enem: 5.5 }[carta.id]} titulo="Simulado cronometrado">
        <p>{{ fuvest: "Uma prova antiga da Fuvest", enem: "Um dia de prova do Enem" }[carta.id] ?? "Uma prova antiga da AFA, EFOMM, Escola Naval ou EsPCEx"}, com o tempo de prova oficial. O gabarito aparece quando você encerra.</p>
      </Cena>
      <div className="pagina">
        <Simulado carta={carta.id} />
      </div>
    </>
  );
}
