// Baralhos prontos das fichas de memória. Saem do que o site já tem (fórmulas, tabela periódica, linha do tempo)
// e das listas abaixo.
import { elementos } from "./elementos";
import { formulasDe } from "./formulas";
import * as listas from "./listas";
import { temTempo, tempoDe } from "./tempo";

const id = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const simples = (lista) => lista.map(([frente, verso, nota]) => ({ id: id(frente), frente, verso, nota }));

const ions = [
  ["Amônio", "NH₄⁺"], ["Hidrônio", "H₃O⁺"], ["Ferroso", "Fe²⁺", "Ferro(II)"], ["Férrico", "Fe³⁺", "Ferro(III)"], ["Cuproso", "Cu⁺", "Cobre(I)"], ["Cúprico", "Cu²⁺", "Cobre(II)"],
  ["Estanoso", "Sn²⁺", "Estanho(II)"], ["Estânico", "Sn⁴⁺", "Estanho(IV)"], ["Plumboso", "Pb²⁺", "Chumbo(II)"], ["Plúmbico", "Pb⁴⁺", "Chumbo(IV)"], ["Mercuroso", "Hg₂²⁺", "Mercúrio(I): dois átomos ligados"], ["Mercúrico", "Hg²⁺", "Mercúrio(II)"],
  ["Hidróxido", "OH⁻"], ["Hidreto", "H⁻"], ["Peróxido", "O₂²⁻", "Oxigênio com número de oxidação −1"], ["Superóxido", "O₂⁻"], ["Cianeto", "CN⁻"], ["Cianato", "OCN⁻"], ["Tiocianato", "SCN⁻"],
  ["Nitreto", "N³⁻"], ["Nitrito", "NO₂⁻"], ["Nitrato", "NO₃⁻"], ["Azida", "N₃⁻"], ["Sulfeto", "S²⁻"], ["Sulfito", "SO₃²⁻"], ["Sulfato", "SO₄²⁻"], ["Bissulfito", "HSO₃⁻", "Ou hidrogenossulfito"], ["Bissulfato", "HSO₄⁻", "Ou hidrogenossulfato"], ["Tiossulfato", "S₂O₃²⁻"], ["Persulfato", "S₂O₈²⁻", "Ou peroxodissulfato"],
  ["Carbonato", "CO₃²⁻"], ["Bicarbonato", "HCO₃⁻", "Ou hidrogenocarbonato"], ["Oxalato", "C₂O₄²⁻"], ["Acetato", "CH₃COO⁻"], ["Acetileto (carbeto)", "C₂²⁻"],
  ["Fosfato", "PO₄³⁻"], ["Mono-hidrogenofosfato", "HPO₄²⁻"], ["Di-hidrogenofosfato", "H₂PO₄⁻"], ["Pirofosfato", "P₂O₇⁴⁻"], ["Fosfito", "HPO₃²⁻", "O ácido fosforoso é diprótico"], ["Hipofosfito", "H₂PO₂⁻", "O ácido hipofosforoso é monoprótico"],
  ["Hipoclorito", "ClO⁻"], ["Clorito", "ClO₂⁻"], ["Clorato", "ClO₃⁻"], ["Perclorato", "ClO₄⁻"], ["Cromato", "CrO₄²⁻", "Amarelo em solução"], ["Dicromato", "Cr₂O₇²⁻", "Laranja em solução"], ["Permanganato", "MnO₄⁻", "Violeta em solução"], ["Manganato", "MnO₄²⁻", "Verde em solução"],
  ["Metassilicato", "SiO₃²⁻"], ["Ferrocianeto", "[Fe(CN)₆]⁴⁻", "Ferro com número de oxidação +2"], ["Ferricianeto", "[Fe(CN)₆]³⁻", "Ferro com número de oxidação +3"],
];
const cognatos = [
  ["Actually", "Na verdade", "“Atualmente” é currently"], ["Pretend", "Fingir", "“Pretender” é intend"], ["Assume", "Supor, presumir", "“Assumir” um cargo é take on"], ["Attend", "Comparecer a, frequentar", "“Atender” é answer ou serve"], ["Assist", "Ajudar", "“Assistir” é watch"], ["Eventually", "Por fim, com o tempo", "“Eventualmente” é occasionally"],
  ["Realize", "Perceber", "“Realizar” é carry out ou accomplish"], ["Support", "Apoiar, sustentar", "“Suportar” é stand ou bear"], ["Library", "Biblioteca", "“Livraria” é bookstore"], ["Parents", "Pais", "“Parentes” é relatives"], ["Push", "Empurrar", "“Puxar” é pull"], ["Fabric", "Tecido", "“Fábrica” é factory"],
  ["College", "Faculdade", "“Colégio” é school ou high school"], ["Lecture", "Palestra, aula expositiva", "“Leitura” é reading"], ["Novel", "Romance (livro)", "“Novela” é soap opera"], ["Notice", "Notar; aviso", "“Notícia” é news"], ["Exquisite", "Requintado, belíssimo", "“Esquisito” é strange ou weird"], ["Sensible", "Sensato", "“Sensível” é sensitive"],
  ["Comprehensive", "Abrangente, completo", "“Compreensivo” é understanding"], ["Data", "Dados", "“Data” é date"], ["Costume", "Fantasia, traje", "“Costume” é custom ou habit"], ["Policy", "Política (conjunto de regras)", "“Polícia” é police"], ["Physician", "Médico", "“Físico” (cientista) é physicist"], ["Prejudice", "Preconceito", "“Prejuízo” é damage ou loss"],
  ["Injury", "Ferimento, lesão", "“Injúria” é insult"], ["Legend", "Lenda", "“Legenda” de filme é subtitle"], ["Resume", "Retomar", "“Resumir” é summarize"], ["Retire", "Aposentar-se", "“Retirar” é remove ou withdraw"], ["Enroll", "Matricular-se", "“Enrolar” é roll up"], ["Anticipate", "Prever, esperar", "“Antecipar” é bring forward"],
  ["Ultimately", "No fim das contas, em última análise", "“Ultimamente” é lately"], ["Lunch", "Almoço", "“Lanche” é snack"], ["Intend", "Pretender", "“Entender” é understand"], ["Particular", "Específico", "“Particular” (não público) é private"], ["Discuss", "Conversar sobre, debater", "“Discutir” (brigar) é argue"], ["Contest", "Competição, concurso", "“Contestar” é challenge ou dispute"],
];
const conectivos = [
  ["Contudo, todavia, entretanto", "Oposição", "Adversativas, como “mas”"], ["Embora, conquanto, ainda que", "Concessão", "Admitem um fato contrário que não impede o outro"], ["Portanto, logo, por conseguinte", "Conclusão"], ["Porquanto, visto que, já que", "Causa ou explicação"], ["Desde que, contanto que, caso", "Condição", "“Desde que” com indicativo indica tempo"],
  ["À medida que, à proporção que", "Proporção", "Diferente de “na medida em que”, que indica causa"], ["Na medida em que", "Causa", "Diferente de “à medida que”, que indica proporção"], ["Conforme, segundo, consoante", "Conformidade"], ["A fim de que, para que", "Finalidade"], ["Tanto que, de modo que, de sorte que", "Consequência"], ["Assim que, logo que, mal", "Tempo", "Um fato ocorre logo depois do outro"],
  ["Pois, depois do verbo", "Conclusão", "Ele estudou; passou, pois, na prova"], ["Pois, antes do verbo", "Explicação ou causa", "Passou, pois estudou"], ["Não só… mas também", "Adição"], ["Ou… ou, ora… ora, quer… quer", "Alternância"], ["Posto que", "Concessão", "Na norma-padrão, equivale a “embora”"], ["Senão", "Exceto; caso contrário", "Separado, “se não” indica condição"], ["Haja vista", "Causa ou explicação", "Pode ser trocado por “dado que” ou “tendo em conta”"],
];
const figuras = [
  ["Metáfora", "Comparação sem conectivo", "Seus olhos são dois faróis"], ["Comparação", "Aproxima dois elementos com conectivo", "Forte como um touro"], ["Metonímia", "Troca um termo por outro de relação próxima", "Li Machado de Assis (a obra pelo autor)"], ["Catacrese", "Metáfora já gasta, usada por falta de nome próprio", "Pé da mesa, dente de alho"], ["Sinestesia", "Mistura de sentidos", "Um cheiro doce, uma cor quente"], ["Antítese", "Ideias opostas lado a lado", "Tristeza não tem fim, felicidade sim"],
  ["Paradoxo", "Ideias opostas que se contradizem ao mesmo tempo", "É ferida que dói e não se sente"], ["Hipérbole", "Exagero", "Já falei um milhão de vezes"], ["Eufemismo", "Suaviza uma ideia dura", "Ele partiu desta para melhor"], ["Ironia", "Diz o contrário do que se quer dizer", "Que bonito, chegou atrasado de novo"], ["Prosopopeia", "Dá ações humanas a seres não humanos", "O vento sussurrava. Também se chama personificação"], ["Anáfora", "Repete palavras no início de versos ou frases"],
  ["Polissíndeto", "Repete a conjunção", "E chora, e ri, e grita"], ["Assíndeto", "Omite a conjunção", "Vim, vi, venci"], ["Elipse", "Omite um termo que se deduz pelo contexto", "Na sala, só três alunos (havia)"], ["Zeugma", "Omite um termo já dito antes", "Eu prefiro Física; ela, Química"], ["Pleonasmo", "Repete uma ideia para dar ênfase", "Vi com meus próprios olhos"], ["Hipérbato", "Inverte a ordem comum da frase", "Do salão saíram todos"],
  ["Gradação", "Sequência que cresce ou diminui", "Um sopro, um vento, um furacão"], ["Aliteração", "Repete sons de consoantes", "O rato roeu a roupa do rei de Roma"], ["Assonância", "Repete sons de vogais"], ["Onomatopeia", "Imita um som", "Tique-taque, zum-zum"], ["Apóstrofe", "Chama alguém ou algo", "Ó mar salgado, quanto do teu sal"], ["Silepse", "Concorda com a ideia, e não com a palavra", "Os brasileiros somos otimistas"],
];

const familia = { 1: "metais alcalinos", 2: "alcalinoterrosos", 13: "família do boro", 14: "família do carbono", 15: "família do nitrogênio", 16: "calcogênios", 17: "halogênios", 18: "gases nobres" };
const comuns = new Set(["Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ag", "Cd", "Sn", "W", "Pt", "Au", "Hg", "Pb", "U"]);
const deElementos = () => elementos.filter((e) => comuns.has(e.simbolo) || (familia[e.grupo] && e.periodo <= 6))
  .map((e) => ({ id: e.simbolo.toLowerCase(), frente: e.simbolo, verso: e.nome, nota: `Número atômico ${e.z}${e.z === 1 ? "" : e.grupo ? `, grupo ${e.grupo}${familia[e.grupo] ? `, ${familia[e.grupo]}` : ""}` : ", actinídeo"}` }));

const ano = (a) => (a < 0 ? `${-a} a.C.` : String(a));

// semTeste: as respostas se parecem demais para virar alternativas.
// baralhos da carta; area: título sob o qual aparece na lista; tex: verso em fórmula, desenhada na montagem do site
export function baralhosDe(carta) {
  const tem = (...slugs) => carta.materias.some((m) => slugs.includes(m.slug));
  return [
    ...formulasDe(carta).map((m) => ({ id: m.slug, area: m.nome, nome: `Fórmulas de ${m.nome}`, pergunta: "Qual é a fórmula?", fichas: m.temas.flatMap((t) => t.formulas.map(({ nome, tex, obs }) => ({ id: id(`${t.titulo} ${nome}`), tema: t.titulo, frente: nome, tex, nota: obs }))) })),
    tem("quimica") && { id: "elementos", area: "Química", nome: "Símbolos dos elementos", pergunta: "Qual é o elemento?", fichas: deElementos() },
    tem("quimica") && { id: "ions", area: "Química", nome: "Fórmulas dos íons", pergunta: "Qual é a fórmula do íon?", fichas: simples(ions) },
    temTempo(carta) && { id: "datas", area: "História", nome: "Datas de História", pergunta: "Em que ano?", fichas: tempoDe(carta).flatMap((p) => p.anos.flatMap((a) => a.itens.map((f) => ({ id: id(`${a.ano} ${f.titulo}`), frente: f.titulo, verso: ano(a.ano), nota: f.nota })))) },
    tem("portugues") && { id: "conectivos", semTeste: true, area: "Português", nome: "Conectivos", pergunta: "Que sentido indica?", fichas: simples(conectivos) },
    tem("portugues") && { id: "figuras", area: "Português", nome: "Figuras de linguagem", pergunta: "O que é?", fichas: simples(figuras) },
    tem("ingles", "linguas") && { id: "falsos-cognatos", area: "Inglês", nome: "Falsos cognatos do inglês", pergunta: "O que significa?", fichas: simples(cognatos) },
    tem("ingles", "linguas") && { id: "verbos-irregulares", area: "Inglês", nome: "Verbos irregulares do inglês", pergunta: "Passado e particípio?", fichas: simples(listas.verbos) },
    tem("biologia") && { id: "celula", area: "Biologia", nome: "Célula e genética", pergunta: "O que faz?", fichas: simples(listas.celula) },
    tem("biologia") && { id: "hormonios", area: "Biologia", nome: "Hormônios", pergunta: "O que faz?", fichas: simples(listas.hormonios) },
    tem("biologia") && { id: "doencas", semTeste: true, area: "Biologia", nome: "Doenças e transmissão", pergunta: "O que causa e como se pega?", fichas: simples(listas.doencas) },
    tem("geografia") && { id: "geografia", area: "Geografia", nome: "Conceitos de Geografia", pergunta: "O que é?", fichas: simples(listas.geografia) },
    tem("filosofia") && { id: "pensadores", area: "Filosofia", nome: "Pensadores", pergunta: "Qual é a ideia principal?", fichas: simples(listas.pensadores) },
    tem("portugues") && { id: "escolas-literarias", area: "Literatura", nome: "Escolas literárias", pergunta: "O que marca?", fichas: simples(listas.escolas) },
    tem("portugues") && { id: "obras", area: "Literatura", nome: "Obras e autores", pergunta: "Quem escreveu?", fichas: simples(listas.obras) },
  ].filter(Boolean);
}
