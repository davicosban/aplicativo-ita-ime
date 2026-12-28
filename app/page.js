import "@/components/paginas/contas.css";
import Link from "next/link";
import mudancas from "@/data/admin.json";
import { cartas } from "@/data/cartas";
import { textosInicio } from "@/data/regras";
import { emOrdem } from "@/data/preferidos";
import { Amostra } from "@/components/Amostra";
import { Constelacao } from "@/components/Constelacao";
import { Planos } from "@/components/LinkPlano";
import { Continuar } from "@/components/Recente";
import { Estacao } from "@/components/Estacao";
import { Nivel } from "@/components/Nivel";
import { Seta } from "@/components/Seta";
import { Videos } from "@/components/Videos";
import { ceu, cidade, mar } from "@/components/relevos";

// silhuetas que separam as faixas, numa caixa 1000 x 100
const crista = "M0 70C40 62 70 40 110 44S180 74 230 66 320 14 372 8 450 52 498 56 590 30 640 34 700 60 742 50 820 2 866 6 950 48 1000 58";
const costa = "M0 34C60 22 120 30 170 46S280 74 350 62 470 26 550 34 680 72 770 66 900 30 1000 40";
const predios = "M0 74H18V52H40V74H52V30H74V74H96V60H128V74H140V18H150V8H158V18H168V74H196V46H232V74H250V34H262V24H284V34H296V74H330V58H372V74H384V12H410V74H436V50H468V74H486V28H508V74H540V62H580V74H594V20H606V4H612V20H624V74H652V42H684V74H706V56H744V74H758V26H782V74H812V48H846V74H862V14H886V74H914V54H948V74H964V36H986V74H1000";
const recorte = (d) => ({ "--recorte": `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 100' preserveAspectRatio='none'><path d='${d}V101H0Z'/></svg>`)}")` });
const serra = Object.fromEntries(["claro", "escuro"].map((tom) => [`--mapa-${tom}`, `url(${process.env.NEXT_PUBLIC_BASE}/relevo/${tom}-2.svg)`]));

const Borda = ({ d }) => <svg className="borda" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d={d} /></svg>;

const texto = (campo) => mudancas.inicio[campo] ?? textosInicio[campo].padrao;
const { ita, militares, fuvest, enem } = cartas;
// a ordem em que se estuda: cada parada abre na carta escolhida
const trilha = [
  ["Divida as semanas", "Diga o dia da prova e quantas horas você tem. O site distribui as aulas pelas semanas.", "/aulas/plano", "Plano de estudos"],
  ["Assista e marque", "Marque o que já viu. O andamento de cada matéria fica guardado no seu aparelho.", "/aulas/progresso", "Meu progresso"],
  ["Guarde na memória", "Fichas de fórmulas, datas e conceitos voltam no dia certo para você não esquecer.", "/aulas/fichas", "Fichas de memória"],
  ["Faça uma prova antiga", "Marque as respostas no cartão com o relógio correndo. No fim, o site corrige pelo gabarito.", "/simulado", "Simulado"],
  ["Anote o que errou", "Cada erro volta para você rever em 1, 7 e 30 dias, com o link das aulas do tópico.", "/aulas/erros", "Caderno de erros"],
];
const exemplo = ita.topicos("fisica").find((t) => t.titulo === "Óptica");

export default function Escolha() {
  const todas = new Set();
  let topicos = 0;
  for (const c of Object.values(cartas))
    for (const m of c.materias)
      for (const t of c.topicos(m.slug)) {
        topicos++;
        t.videos.forEach((v) => todas.add(v.id));
      }

  return (
    <>
      <section className="escolha" aria-labelledby="titulo">
        <div className="proposta">
          <h1 id="titulo">{texto("titulo")}</h1>
          <p>{texto("frase")}</p>
          <p className="convite" id="convite">{texto("convite")}</p>
          <Continuar />
          <Planos />
        </div>
        <ul className="paisagem" aria-labelledby="convite">
          <li className="do-ceu" style={ceu}>
            <Link href={fuvest.inicio}>
              <span className="letreiro"><strong>Fuvest</strong><span>{fuvest.resumo}</span></span>
              <span className="figuras" aria-hidden="true">{["matematica", "biologia", "geografia"].map((f) => <Constelacao key={f} figura={f} />)}</span>
              <Seta para="direita" />
            </Link>
          </li>
          <li className="da-serra" style={{ ...serra, ...recorte(crista) }}>
            <Link href={ita.inicio}>
              <Borda d={crista} />
              <span className="letreiro"><strong>ITA–IME</strong><span>Engenharia no ITA e no IME</span></span>
              <Seta para="direita" />
            </Link>
          </li>
          <li className="da-cidade" style={{ ...cidade, ...recorte(predios) }}>
            <Link href={enem.inicio}>
              <Borda d={predios} />
              <span className="letreiro"><strong>Enem</strong><span>{enem.resumo}</span></span>
              <span className="ramal" aria-hidden="true">{["redacao", "matematica", "historia"].map((m) => <Estacao key={m} materia={m} />)}</span>
              <Seta para="direita" />
            </Link>
          </li>
          <li className="do-mar" style={{ ...mar, ...recorte(costa) }}>
            <Link href={militares.inicio}>
              <Borda d={costa} />
              <span className="letreiro"><strong>Militares</strong><span>{militares.resumo}</span></span>
              <Seta para="direita" />
            </Link>
          </li>
        </ul>
      </section>

      <section className="porque" aria-labelledby="t-porque">
        <h2 id="t-porque">As aulas já existem. Difícil é achar a certa.</h2>
        <div>
          <p>O YouTube tem aula grátis de quase tudo o que cai no vestibular, espalhada em centenas de canais. Quem estuda sozinho gasta tempo procurando e nem sempre sabe por onde começar.</p>
          <p>Aqui elas estão separadas por prova, matéria e tópico. São {todas.size.toLocaleString("pt-BR")} aulas avulsas em {topicos} tópicos, além das playlists. Você escolhe o assunto e começa a assistir, sem cadastro.</p>
        </div>
      </section>

      <section className="por-dentro" aria-labelledby="t-dentro">
        <h2 id="t-dentro">Um tópico por dentro: {exemplo.titulo}, em Física</h2>
        <p>Cada tópico sobe em três níveis. Comece pela base ou vá direto para o nível da prova.</p>
        <ol>
          {ita.graus.map((g) => {
            const aulas = emOrdem(exemplo.videos.filter((v) => v.grau === g.id));
            return (
              <li key={g.id}>
                <h3><Nivel id={g.id} carta={ita} />{g.nome}</h3>
                <p>{g.descricao}</p>
                <Videos itens={aulas.slice(0, 1)} />
              </li>
            );
          })}
        </ol>
        <Link href={`/aulas/fisica/${exemplo.slug}`} className="botao">Ver todas as aulas de {exemplo.titulo}</Link>
      </section>

      <section className="porque" aria-labelledby="t-treino">
        <div>
          <h2 id="t-treino">Depois da aula, a mão na conta</h2>
          <p>São treinos curtos de quase toda matéria, da Matemática ao Inglês. Nos de conta, os números mudam a cada vez. Se errar, você vê a equação base e a conta.</p>
          <p>Todo dia sai um desafio com dez problemas, igual para todo mundo: <Link href={`${enem.base}/aulas/desafio-do-dia`}>Enem</Link>, <Link href={`${fuvest.base}/aulas/desafio-do-dia`}>Fuvest</Link>, <Link href={`${ita.base}/aulas/desafio-do-dia`}>ITA–IME</Link> e <Link href={`${militares.base}/aulas/desafio-do-dia`}>Militares</Link>.</p>
          <p>E há simulações para mexer: <Link href={`${enem.base}/aulas/formulas/graficos`}>gráficos de funções</Link>, <Link href={`${enem.base}/aulas/formulas/circulo-trigonometrico`}>círculo trigonométrico</Link>, <Link href={`${enem.base}/aulas/formulas/simulacoes`}>lançamento, circuito, gases, ondas e lentes</Link>, <Link href={`${enem.base}/aulas/formulas/titulacao`}>titulação</Link> e <Link href={`${enem.base}/aulas/cruzamentos`}>cruzamentos</Link>.</p>
        </div>
        <Amostra />
      </section>

      <section className="jornada" aria-labelledby="t-trilha">
        <h2 id="t-trilha">Da primeira aula à prova</h2>
        <ol>
          {trilha.map(([titulo, texto, caminho, nome]) => (
            <li key={caminho}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
              <ul aria-label={`${nome}, por carta`}>
                {[enem, fuvest, ita, militares].map((c) => <li key={c.id}><Link href={c.base + caminho} aria-label={`${nome}: ${c.nome}`}>{c.nome}</Link></li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="porque credito" aria-labelledby="t-canais">
        <h2 id="t-canais">O crédito é de quem dá a aula</h2>
        <div>
          <p>Os vídeos tocam no player oficial do YouTube, com o nome do canal. As visualizações e a monetização vão para o dono de cada canal.</p>
        </div>
      </section>
    </>
  );
}
