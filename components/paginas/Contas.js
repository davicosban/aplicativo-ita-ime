import "./contas.css";
import Link from "next/link";
import { Contas as Treino } from "@/components/Contas";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";
import { materiaDoIngles, temBiologia } from "@/data/pratica";

// o que se escreve no quadro de cada treino
const destaques = { historia: "1822", portugues: "a, à, há", ingles: "since / for", fisica: "F = ma", matematica: "x² − 5x + 6", quimica: "n = m/M", geografia: "1 : 50 000", biologia: "Aa × Aa" };

const comRegra = {
  historia: ["Treino de História", "Dez perguntas por vez, tiradas da linha do tempo. Errou, aparece a data.", [["Linha do tempo", "/linha-do-tempo"], ["Flashcards das datas", "/fichas/datas"]]],
  portugues: ["Treino de Português", "Dez frases por vez. Errou, aparece a regra. Vale a norma-padrão, a que a prova cobra.", [["Flashcards dos conectivos", "/fichas/conectivos"], ["Flashcards das figuras", "/fichas/figuras"]]],
  ingles: ["Treino de Inglês", "Dez frases por vez. Errou, aparece a regra. É a gramática que ajuda a entender o texto.", [["Falsos cognatos", "/fichas/falsos-cognatos"], ["Verbos irregulares", "/fichas/verbos-irregulares"]]],
};

export function TreinoComRegra({ carta, slug }) {
  const [titulo, aviso, fichas] = comRegra[slug];
  const materia = slug === "ingles" ? materiaDoIngles(carta) : carta.materias.find((m) => m.slug === slug);
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="quadro" destaque={destaques[slug]} titulo={titulo} volta={<Link href={base} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>{aviso}</p>
      </Cena>
      <div className="pagina">
        <Treino tipo={slug} carta={carta.id} />
        <p className="acoes contas-links">
          <Link href={`${base}/${materia.slug}`} className="botao secundario">Aulas de {materia.nome}</Link>
          {fichas.map(([nome, para]) => <Link key={para} href={`${base}${para}`} className="botao secundario">{nome}</Link>)}
        </p>
      </div>
    </>
  );
}

const problemas = {
  fisica: ["Treino de Física", "Use g = 10 m/s²."],
  matematica: ["Treino de Matemática", "Do tipo que cai no meio de uma questão maior."],
  quimica: ["Treino de Química", "As massas molares vêm no enunciado."],
  geografia: ["Treino de Geografia", "São os assuntos que pedem conta."],
  biologia: ["Treino de Biologia", "São os assuntos que pedem conta."],
};

// não têm página de fórmulas: aulas e fichas para onde ir
const semFormulas = { biologia: ["genetica", "Genética", "celula", "Flashcards da célula"], geografia: ["cartografia", "Cartografia", "geografia", "Flashcards de Geografia"] };

export function Problemas({ carta, slug }) {
  const [titulo, aviso] = problemas[slug];
  const nome = carta.materias.find((m) => m.slug === slug);
  return (
    <>
      <Cena tipo="quadro" destaque={destaques[slug]} titulo={titulo} volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Dez problemas curtos por vez. Errou, aparece a equação base e a conta. {aviso}</p>
      </Cena>
      <div className="pagina">
        <Treino tipo={slug} carta={carta.id} />
        <p className="acoes contas-links">
          {semFormulas[slug]
            ? <Link href={`${carta.base}/aulas/${slug}/${semFormulas[slug][0]}`} className="botao secundario">Aulas de {semFormulas[slug][1]}</Link>
            : <Link href={`${carta.base}/aulas/formulas/${slug}`} className="botao secundario">Fórmulas de {nome.nome}</Link>}
          {slug === "quimica" && <Link href={`${carta.base}/aulas/balanceamento`} className="botao secundario">Balanceamento</Link>}
          {slug === "matematica" && <Link href={`${carta.base}/aulas/treino-de-contas`} className="botao secundario">Treino de contas</Link>}
          <Link href={`${carta.base}/aulas/fichas/${semFormulas[slug]?.[2] ?? slug}`} className="botao secundario">{semFormulas[slug]?.[3] ?? "Flashcards das fórmulas"}</Link>
        </p>
      </div>
    </>
  );
}

export function Desafio({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="quadro" destaque="10 hoje" titulo="Desafio do dia" volta={<Link href={base} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Dez problemas novos por dia. Errou, aparece a equação base e a conta.</p>
      </Cena>
      <div className="pagina">
        <Treino tipo="desafio" carta={carta.id} />
        <p className="acoes contas-links">
          {["matematica", "fisica", "quimica", ...(temBiologia(carta) ? ["biologia"] : [])].map((s) => <Link key={s} href={`${base}/treino-de-${s}`} className="botao secundario">Treino de {carta.materias.find((m) => m.slug === s).nome}</Link>)}
        </p>
      </div>
    </>
  );
}

export function Contas({ carta }) {
  return (
    <>
      <Cena tipo="quadro" destaque="7 × 8" titulo="Treino de contas" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Dez contas por vez, sem calculadora, com o tempo correndo.</p>
      </Cena>
      <div className="pagina">
        <Treino carta={carta.id} />
        <p className="acoes contas-links"><Link href={`${carta.base}/aulas/formulas/matematica`} className="botao secundario">Fórmulas de Matemática</Link></p>
      </div>
    </>
  );
}
