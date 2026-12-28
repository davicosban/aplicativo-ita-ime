// Textos legais, iguais em todas as cartas. Ao mudar o que o site guarda ou envia, atualize aqui e troque a data.
// Cada parágrafo aceita links no formato [texto](endereço).
export const atualizado = "28 de dezembro de 2026";
import { contato } from "./endereco";

export const legal = {
  termos: {
    titulo: "Termos e condições de uso",
    resumo: "O que você pode esperar deste site e o que pedimos a quem usa.",
    partes: [
      ["O que é este site", [
        "Este é um projeto independente de estudos. Ele organiza por matéria, tópico e nível aulas públicas do YouTube e links para provas antigas, e oferece um simulado com relógio.",
        "Ao usar o site, você concorda com estes termos e com a [política de privacidade e cookies](/privacidade). Se não concordar, não use o site.",
      ]],
      ["Vídeos do YouTube", [
        "**Os vídeos de aula não são deste site.** Eles pertencem aos canais que os publicaram e tocam no player oficial do YouTube. Não copiamos, não baixamos, não hospedamos e não alteramos nenhum vídeo.",
        "**As visualizações e a monetização são do dono do canal, não do autor deste site.** As visualizações são contadas pelo YouTube no vídeo original, conforme as regras dele. A receita de anúncios, quando existe, é dividida entre o canal e o YouTube. O autor deste site não recebe nada por ela.",
        "Os vídeos são abertos a todos. Não cobramos para assistir, não bloqueamos os anúncios do YouTube e não vendemos acesso às aulas.",
        "Aparecer aqui não significa que o canal apoia, patrocina ou tem parceria com este site. O dono do canal pode impedir a exibição fora do YouTube nas opções do vídeo ou [pedir a retirada](/direitos-autorais).",
        "Ao usar este site, você também concorda com os [Termos de Serviço do YouTube](https://www.youtube.com/t/terms).",
      ]],
      ["Provas, nomes e marcas", [
        "As provas e os gabaritos ficam nos sites oficiais; aqui há apenas links. ITA, IME, AFA, EFOMM, Escola Naval, EsPCEx, Fuvest, USP, Enem, Inep e YouTube são nomes de seus donos, citados só para identificar cada prova ou serviço. Não temos vínculo com nenhum deles.",
        "Datas, matérias, durações e listas de livros podem mudar ou conter erros. Vale sempre o edital oficial.",
      ]],
      ["Resoluções do autor", [
        "As resoluções em texto e vídeo feitas pelo autor são protegidas pela Lei de Direitos Autorais (Lei 9.610/1998). Você pode usá-las para estudar. Não pode revender, republicar ou distribuir sem autorização.",
        "Parte das resoluções poderá ser paga. Hoje nada é vendido aqui. Antes de qualquer venda, o site mostrará quem é o vendedor, o preço total, o que está incluído e como desistir da compra em até 7 dias, como manda o Código de Defesa do Consumidor.",
      ]],
      ["Regras de uso", [
        "Use o site para estudar, de forma legal. Não é permitido tentar invadir ou derrubar o site, burlar o player do YouTube, baixar vídeos por meio daqui, copiar as resoluções em massa ou se passar pelo autor.",
        "Menores de 18 anos devem usar o site com o conhecimento dos pais ou responsáveis. O YouTube tem suas próprias regras de idade.",
      ]],
      ["O que não garantimos", [
        "O site é um apoio ao estudo e não promete aprovação. As opiniões e explicações nos vídeos são de cada canal.",
        "Procuramos manter tudo certo e no ar, mas vídeos podem ser apagados, links podem mudar e o site pode ficar fora do ar. Não controlamos o conteúdo de sites de terceiros. Nada nestes termos retira direitos que a lei garante a você.",
      ]],
      ["Mudanças, lei e contato", [
        "Estes termos podem mudar. A data no topo mostra a última versão.",
        "Vale a lei brasileira. Se você for consumidor, pode recorrer à Justiça na cidade onde mora.",
        `Dúvidas e avisos de erro: [página de contato no GitHub](${contato}).`,
      ]],
    ],
  },
  privacidade: {
    titulo: "Política de privacidade e cookies",
    resumo: "O site não tem cadastro, não usa cookies próprios e não tem anúncios.",
    partes: [
      ["Em poucas palavras", [
        "Não pedimos nome, e-mail, telefone nem senha. Não usamos ferramentas de estatística, não montamos perfil de ninguém e não vendemos dados. O que você marca no site fica no seu aparelho.",
      ]],
      ["O que fica guardado no seu aparelho", [
        "O site guarda no navegador (localStorage) só o que você escolhe usar: as aulas marcadas como assistidas, o último tópico que você abriu, o plano de estudos, o modo claro ou escuro, o simulado ou a prova em andamento, a lista de questões que você montou, os resultados, o caderno de erros, o tempo de estudo, as anotações, as redações e os flashcards que você escreveu, as revisões dos flashcards, as equações que você balanceou, as respostas que marcou nas provas resolvidas e as suas marcas nos treinos, no desafio do dia e no diagnóstico. Essas informações não são enviadas a nós e ficam lá até você apagar. Em “Meu progresso”, você pode salvar um arquivo com elas para abrir em outro aparelho; o arquivo também não passa por nós.",
        "O navegador também guarda uma cópia das páginas do site que você abriu, para elas funcionarem sem internet. O botão abaixo apaga essa cópia junto com o resto.",
        "@apagar",
      ]],
      ["Cookies", [
        "**Este site não cria cookies próprios.** Por isso não mostramos um aviso pedindo para aceitá-los.",
        "**O YouTube pode usar cookies e tecnologias parecidas quando você abre um vídeo.** Usamos o modo de privacidade aprimorada do player (youtube-nocookie.com), que reduz esse uso, mas não o elimina. O player só carrega depois que você clica na capa.",
        "Você pode bloquear ou apagar cookies nas configurações do navegador. Se bloquear os do YouTube, alguns vídeos podem não tocar.",
      ]],
      ["Quem mais recebe dados", [
        "**Google (YouTube).** As capas dos vídeos vêm dos servidores do YouTube. Ao abrir uma página com capas, o Google recebe seu endereço IP e dados básicos do navegador. Ao abrir um vídeo, recebe também dados sobre o que você assiste. Veja a [Política de Privacidade do Google](https://policies.google.com/privacy).",
        "**GitHub.** O site fica hospedado no GitHub Pages, que registra o endereço IP dos visitantes por segurança. O link “Achei um erro” abre um aviso no GitHub, já com o endereço da página e, nos treinos, a questão. Nada é enviado até você publicar, com a sua conta de lá, e o aviso fica público. Veja a [Declaração de Privacidade do GitHub](https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement).",
        "Essas empresas tratam os dados por conta própria e podem guardá-los fora do Brasil. Os links para provas levam a sites oficiais, que têm suas próprias políticas.",
      ]],
      ["Por que isso é permitido pela LGPD", [
        "Usamos esses serviços para entregar o site, mantê-lo seguro e exibir o vídeo que você pediu para ver (legítimo interesse, artigo 7º, IX, da Lei 13.709/2018).",
      ]],
      ["Crianças e adolescentes", [
        "O site é feito para estudantes, e muitos são adolescentes. Por isso não há cadastro, conversa entre usuários, anúncios próprios nem criação de perfil. Pais e responsáveis podem falar conosco pelo contato abaixo.",
      ]],
      ["Seus direitos", [
        "A LGPD garante a você saber se tratamos seus dados, acessar, corrigir, pedir a exclusão e se opor ao uso. Como não temos cadastro nem recebemos o que fica no seu aparelho, normalmente não há dados seus conosco. Pedidos sobre dados do YouTube ou do GitHub devem ser feitos a eles.",
        "Você também pode reclamar à [Agência Nacional de Proteção de Dados (ANPD)](https://www.gov.br/anpd).",
      ]],
      ["Responsável e contato", [
        `O responsável é o autor do site, davicosban no GitHub. Fale pela [página de contato no GitHub](${contato}). Ela é pública: não escreva dados pessoais nela.`,
        "Se o site passar a ter cadastro, pagamento ou estatísticas, esta política será atualizada antes.",
      ]],
    ],
  },
  "direitos-autorais": {
    titulo: "Direitos autorais e remoção",
    resumo: "É dono de um vídeo ou material e quer que ele saia daqui? Nós retiramos.",
    partes: [
      ["Como usamos os vídeos", [
        "Mostramos a capa, o título, o nome do canal e o player oficial do YouTube, que é o recurso de incorporação oferecido pelo próprio YouTube. O vídeo continua no canal de origem, com as visualizações e a monetização do dono.",
      ]],
      ["Pedir a retirada", [
        `Abra um pedido na [página de contato no GitHub](${contato}) com o link do vídeo ou material, a página deste site em que ele aparece e a sua relação com ele. A página é pública: não escreva documentos nem dados pessoais.`,
        "Ao confirmar o pedido, retiramos o conteúdo o quanto antes. Não é preciso processo nem justificativa longa.",
        "Se quiser impedir a exibição em qualquer site, desative a opção “Permitir incorporação” nas configurações do vídeo no YouTube.",
      ]],
      ["Conteúdo impróprio ou errado", [
        "Use o mesmo contato para avisar sobre vídeo impróprio para menores, aula no lugar errado, link quebrado ou erro em uma resolução.",
      ]],
    ],
  },
};
