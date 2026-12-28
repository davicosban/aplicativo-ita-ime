import "./graficos.css";
import "./simulacoes.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";
import { Bohr } from "@/components/ensaios/Bohr";
import { Campo } from "@/components/ensaios/Campo";
import { Choque } from "@/components/ensaios/Choque";
import { Complexos } from "@/components/ensaios/Complexos";
import { Juros } from "@/components/ensaios/Juros";
import { MeiaVida } from "@/components/ensaios/MeiaVida";
import { Mola } from "@/components/ensaios/Mola";
import { Pilha } from "@/components/ensaios/Pilha";
import { Refracao } from "@/components/ensaios/Refracao";
import { Triangulo } from "@/components/ensaios/Triangulo";
import { Crase } from "@/components/ensaios/Crase";
import { Dados } from "@/components/ensaios/Dados";
import { Dia } from "@/components/ensaios/Dia";
import { DuasNotas } from "@/components/ensaios/DuasNotas";
import { Equilibrio } from "@/components/ensaios/Equilibrio";
import { MesmoAno } from "@/components/ensaios/MesmoAno";
import { Plano } from "@/components/ensaios/Plano";
import { Selecao } from "@/components/ensaios/Selecao";
import { Silogismo } from "@/components/ensaios/Silogismo";
import { Verbo } from "@/components/ensaios/Verbo";
import { Verso } from "@/components/ensaios/Verso";
import { simulacoesDaMateria, simulacoesDe } from "@/data/ensaios";

const pecas = { juros: Juros, triangulo: Triangulo, complexos: Complexos, colisoes: Choque, mola: Mola, refracao: Refracao, campo: Campo, pilha: Pilha, bohr: Bohr, "meia-vida": MeiaVida, dados: Dados, rampa: Plano, equilibrio: Equilibrio, selecao: Selecao, crase: Crase, verso: Verso, "tempos-verbais": Verbo, "mesmo-ano": MesmoAno, estacoes: Dia, silogismo: Silogismo, correcao: DuasNotas };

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
        {s.novas.map((e) => {
          const Peca = pecas[e.id];
          return (
            <section key={e.id} className="parte" id={e.id} aria-labelledby={`t-${e.id}`}>
              <h2 id={`t-${e.id}`}>{e.nome}</h2>
              <p>{e.texto}</p>
              <Peca />
            </section>
          );
        })}
        <p className="acoes">
          {s.outras.map(([nome, rota]) => <Link key={rota} href={`${base}${rota}`} className="botao secundario">{nome}</Link>)}
          <Link href={`${base}/${slug}`} className="botao secundario">Aulas de {s.materia.nome}</Link>
        </p>
      </div>
    </>
  );
}
