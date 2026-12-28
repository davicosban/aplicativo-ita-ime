import "./contas.css";
import "./hoje.css";
import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Contas } from "@/components/Contas";
import { Seta } from "@/components/Seta";
import { quantasNoDiagnostico } from "@/data/bancos";
import { treinosDe } from "@/data/treinos";

export function Diagnostico({ carta }) {
  const materias = carta.materias.map(({ slug, nome }) => ({ slug, nome }));
  return (
    <>
      <Cena tipo="quadro" destaque="? ? ?" titulo="Diagnóstico" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>{quantasNoDiagnostico(materias)} questões curtas das matérias da carta, para saber por onde começar.</p>
      </Cena>
      <div className="pagina">
        <Contas tipo="diagnostico" carta={carta.id} base={carta.base} materias={materias} treinos={treinosDe(carta)} />
      </div>
    </>
  );
}
