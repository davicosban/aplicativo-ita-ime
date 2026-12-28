import { Aulas } from "@/components/paginas/Aulas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Aulas" };

export default async function Pagina({ params }) {
  const { carta } = await params;
  return (
    <Aulas carta={cartas[carta]}>
      <p className="fonte">
        {{
          fuvest: "Arte e Educação Física também entram na prova e ainda não têm aulas aqui. Confira o programa no site da Fuvest.",
          militares: "Química, História e Geografia caem só na EsPCEx. Confira o programa no edital de cada escola.",
          enem: "Na inscrição você escolhe inglês ou espanhol. Confira a matriz de referência no site do Inep.",
        }[carta]}
      </p>
    </Aulas>
  );
}
