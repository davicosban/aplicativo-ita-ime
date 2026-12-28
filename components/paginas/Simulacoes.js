import "./graficos.css";
import "./simulacoes.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";
import { Peca } from "@/components/ensaios/Peca";
import { simulacoesDaMateria, simulacoesDe } from "@/data/ensaios";

export function Simulacoes({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="curva" destaque="onda" titulo="Simulações" volta={<Link href={base} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Mude um valor e veja o que acontece. Há simulações em todas as matérias.</p>
      </Cena>
      <div className="pagina">
        <div className="sumario">
          {simulacoesDe(carta).map(({ materia, novas, outras }) => (
            <section key={materia.slug}>
              <h2><Link href={`${base}/simulacoes/${materia.slug}`}>{materia.nome}</Link></h2>
              <ul>
                {novas.map((e) => <li key={e.id}><Link href={`${base}/simulacoes/${materia.slug}#${e.id}`}>{e.nome}</Link></li>)}
                {outras.map(([nome, rota]) => <li key={rota}><Link href={`${base}${rota}`}>{nome}</Link></li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

export function SimulacoesDaMateria({ carta, slug }) {
  const base = `${carta.base}/aulas`, s = simulacoesDaMateria(carta, slug);
  if (!s) notFound();
  return (
    <>
      <Cena tipo="quadro" destaque={s.novas[0].destaque} titulo={`Simulações de\u00a0${s.materia.nome}`} volta={<Link href={`${base}/simulacoes`} className="volta"><Seta para="esquerda" />Simulações</Link>} />
      <div className="pagina">
        {s.novas.length > 1 && <nav className="sim-indice" aria-label="Nesta página">{s.novas.map((e) => <a key={e.id} href={`#${e.id}`}>{e.nome}</a>)}</nav>}
        {s.novas.map((e) => (
          <section key={e.id} className="parte" id={e.id} aria-labelledby={`t-${e.id}`}>
            <h2 id={`t-${e.id}`}>{e.nome}</h2>
            <p>{e.texto}</p>
            <Peca id={e.id} />
          </section>
        ))}
        <p className="acoes">
          {s.outras.map(([nome, rota]) => <Link key={rota} href={`${base}${rota}`} className="botao secundario">{nome}</Link>)}
          <Link href={`${base}/${slug}`} className="botao secundario">Aulas de {s.materia.nome}</Link>
        </p>
      </div>
    </>
  );
}
