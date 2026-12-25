import { resolucoes } from "@/data/resolucoes";
import { Faixa } from "@/components/Faixa";
import { materias } from "@/data/materias";

export const metadata = { title: "Resoluções" };

const nome = (slug) => materias.find((m) => m.slug === slug).nome;

// caminhos de public/ precisam do prefixo do GitHub Pages
const arquivo = (u) => (u.startsWith("/") ? process.env.NEXT_PUBLIC_BASE + u : u);

export default function Resolucoes() {
  return (
    <>
      <Faixa x={1500} y={2450} titulo="Resoluções de prova">
        <p>Cada resolução é conferida antes de ser publicada.</p>
      </Faixa>
      <div className="pagina">
      <ul className="indice">
        {resolucoes.map((r) => (
          <li key={r.id}>
            <strong>{r.vestibular} {r.ano}, {r.fase}: {nome(r.materia)}, {r.questao}</strong>
            {r.publicada && r.gratis ? (
              <span className="arquivos">
                {r.pdf && <a href={arquivo(r.pdf)}>Abrir PDF</a>}
                {r.video && <a href={arquivo(r.video)}>Ver vídeo</a>}
              </span>
            ) : (
              <span>{r.publicada ? "paga, em breve" : "em conferência"}</span>
            )}
          </li>
        ))}
      </ul>
      </div>
    </>
  );
}
