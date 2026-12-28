// Os bancos de questões por matéria da carta e o sorteio do diagnóstico.
import { areas, daCarta } from "./problemas";
import { areasBiologia } from "./problemasbiologia";
import { areasGeografia } from "./problemasgeografia";
import { areasHistoria, areasHistoriaMilitares } from "./problemashistoria";
import { areasIngles, areasPortugues } from "./problemaslinguas";
import { areasMatematica } from "./problemasmatematica";
import { areasQuimica } from "./problemasquimica";

const bancos = { matematica: ["m-", areasMatematica], fisica: ["f-", areas], quimica: ["q-", areasQuimica], biologia: ["b-", areasBiologia], portugues: ["p-", areasPortugues], ingles: ["i-", areasIngles], linguas: ["i-", areasIngles, "Inglês"], historia: ["h-", areasHistoria], geografia: ["g-", areasGeografia] };

const misturar = (l, sorte) => l.map((x) => [sorte(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

// materias: [{ slug, nome }] da carta. Perto de quinze questões, pelo menos duas por matéria, cada uma de um assunto.
export function provaDoDiagnostico(materias, carta, sorte = Math.random) {
  const com = materias.filter((m) => bancos[m.slug]);
  const cada = Math.max(2, Math.floor(15 / com.length));
  let sobra = Math.max(0, 15 - cada * com.length);
  const perguntas = com.flatMap(({ slug, nome }) => {
    const [prefixo, todas, outro] = bancos[slug];
    const lista = daCarta(slug === "historia" && carta === "militares" ? areasHistoriaMilitares : todas, carta);
    const n = cada + (sobra-- > 0 ? 1 : 0);
    return misturar(lista, sorte).slice(0, n).map((a) => ({ ...a.gera(sorte), materia: outro ?? nome, slug, chave: prefixo + a.id }));
  });
  return misturar(perguntas, sorte);
}

export const quantasNoDiagnostico = (materias) => { const n = materias.filter((m) => bancos[m.slug]).length; return Math.max(15, 2 * n); };

// respostas: [{ q, certa }]
export function resultadoDoDiagnostico(materias, respostas, dia) {
  const notas = {}, areasFeitas = {};
  for (const { q, certa } of respostas) {
    const [a, n] = notas[q.slug] ?? [0, 0];
    notas[q.slug] = [a + (certa ? 1 : 0), n + 1];
    areasFeitas[q.chave] = certa ? 1 : 0;
  }
  // na ordem da carta, que também desempata quais são as mais fracas
  return { dia, notas: Object.fromEntries(materias.filter((m) => notas[m.slug]).map((m) => [m.slug, notas[m.slug]])), areas: areasFeitas };
}
