import { Aulas } from "@/components/paginas/Aulas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Aulas" };

export default function Pagina() {
  return (
    <Aulas carta={cartas.ita}>
      <p className="fonte">
        Os tópicos seguem o <a href="https://vestibular.ita.br/programa_2026.pdf">Programa de Matérias 2026 do ITA</a> e os assuntos
        do edital CFG 2026 do IME.
      </p>
    </Aulas>
  );
}
