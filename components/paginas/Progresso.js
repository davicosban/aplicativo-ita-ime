import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { MeuProgresso } from "@/components/MeuProgresso";
import { assuntos } from "@/data/contas";
import { temBiologia, temGeografia } from "@/data/pratica";
import { areasBiologia } from "@/data/problemasbiologia";
import { areas, daCarta } from "@/data/problemas";
import { areasMatematica } from "@/data/problemasmatematica";
import { areasQuimica } from "@/data/problemasquimica";
import { areasGeografia } from "@/data/problemasgeografia";
import { areasHistoria } from "@/data/problemashistoria";
import { temTempo } from "@/data/tempo";
import { areasIngles, areasPortugues } from "@/data/problemaslinguas";
import { equacoes } from "@/data/balancear";
import { Seta } from "@/components/Seta";

const nomes = (prefixo, lista) => [{ id: "tudo", nome: "Tudo misturado" }, ...lista].map((a) => [prefixo + a.id, a.nome]);
const treinosDe = (c) => [
  { rota: "treino-de-contas", nome: "Contas", areas: nomes("", assuntos) },
  { rota: "treino-de-matematica", nome: "Matemática", areas: nomes("m-", daCarta(areasMatematica, c.id)) },
  { rota: "treino-de-fisica", nome: "Física", areas: nomes("f-", daCarta(areas, c.id)) },
  { rota: "treino-de-quimica", nome: "Química", areas: nomes("q-", daCarta(areasQuimica, c.id)) },
  ...(temBiologia(c) ? [{ rota: "treino-de-biologia", nome: "Biologia", areas: nomes("b-", areasBiologia) }] : []),
  ...(temTempo(c) ? [{ rota: "treino-de-historia", nome: "História", areas: nomes("h-", areasHistoria) }] : []),
  ...(temGeografia(c) ? [{ rota: "treino-de-geografia", nome: "Geografia", areas: nomes("g-", areasGeografia) }] : []),
  { rota: "treino-de-portugues", nome: "Português", areas: nomes("p-", areasPortugues) },
  { rota: "treino-de-ingles", nome: "Inglês", areas: nomes("i-", areasIngles) },
];

export function Progresso({ carta }) {
  const materias = carta.materias.map((m) => ({
    slug: m.slug,
    nome: m.nome,
    topicos: carta.topicos(m.slug).map((t) => ({ slug: t.slug, titulo: t.titulo, aulas: t.videos.map((v) => [v.id, v.min ?? 0]), playlists: t.playlists.map((v) => v.id) })),
  }));
  return (
    <>
      <Faixa carta={carta} {...(carta.id === "ita" && { x: 1420, y: 5100 })} titulo="Meu progresso" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>O que você já assistiu, os treinos e os simulados que anotou. Só aparece neste aparelho.</p>
      </Faixa>
      <div className="pagina">
        <MeuProgresso carta={carta.id} base={carta.base} materias={materias} treinos={treinosDe(carta)} equacoes={equacoes.reduce((n, g) => n + g.lista.length, 0)} />
      </div>
    </>
  );
}
