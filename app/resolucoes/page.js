import { resolucoes } from "@/data/resolucoes";
import { materias } from "@/data/materias";

export const metadata = { title: "Resoluções" };

const nome = (slug) => materias.find((m) => m.slug === slug).nome;

export default function Resolucoes() {
  return (
    <div className="pagina">
      <h1>Resoluções de prova</h1>
      <p>Cada resolução é conferida antes de ser publicada.</p>
      <ul className="indice">
        {resolucoes.map((r) => (
          <li key={r.id}>
            <strong>{r.vestibular} {r.ano}, {r.fase}: {nome(r.materia)}, {r.questao}</strong>
            {r.publicada ? (
              <span className="arquivos">
                {r.pdf && <a href={r.pdf}>Abrir PDF</a>}
                {r.video && <a href={r.video}>Ver vídeo</a>}
              </span>
            ) : (
              <span>em conferência</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
