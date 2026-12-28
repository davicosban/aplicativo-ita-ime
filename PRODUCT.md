# Produto

## O que é
O nome do site e do app fica em `data/endereco.js` (provisório: Rascunho). O símbolo é um risco de caneta que erra, tenta de novo e termina num certo (`app/icon.svg`).

Site de estudos em quatro cartas, cada uma com desenho próprio:
- **ITA–IME** (`/ita`): carta topográfica, matérias são picos.
- **Militares** (`/militares`): carta náutica, matérias são faróis. AFA, EFOMM, Escola Naval e EsPCEx.
- **Fuvest** (`/fuvest`): carta celeste, matérias são constelações.
- **Enem** (`/enem`): planta da cidade, matérias são estações; uma linha amarela para o 1º dia e uma roxa para o 2º.

A página inicial (`/`) explica a proposta e leva à carta: uma paisagem com céu (Fuvest), serra (ITA–IME), cidade (Enem) e mar (Militares).

Proposta: reunir por tópico as aulas gratuitas do YouTube, para que estudar para o vestibular fique mais simples e fácil para qualquer pessoa.

O que cada carta tem:
- Aulas gratuitas do YouTube (ex.: Universo Narrado), no player oficial, organizadas por matéria e nível, mais os Aulões (2 horas ou mais).
- Plano de estudos (`/aulas/plano`): divide as aulas pelas semanas até a prova; fica só no aparelho (`data/plano.js`).
- Fórmulas (`/aulas/formulas`): Matemática, Física e Química, por assunto, com link para as aulas, treino de memória e versão para imprimir. Texto do próprio site, em `data/formulas.js`.
- Meu progresso (`/aulas/progresso`): aulas assistidas por matéria, resultados de simulado e cópia para outro aparelho.
- Simulado cronometrado, com as provas de cada carta (`data/simulados.js`).
- Termos, privacidade e cookies, e direitos autorais (`data/legal.js`). Atualizar quando o site passar a guardar, enviar ou vender algo.
- Só na carta ITA–IME: resoluções próprias de provas, em PDF e vídeo. É a única parte que será paga (ainda sem pagamento).

## Área do autor
`/admin`, sem link no site: incluir, retirar e mudar o nível de aulas, playlists e aulões e trocar os textos da página inicial. A proteção é a permissão no GitHub, não a tela.

## Para quem (suposição, a confirmar)
Vestibulando de ITA/IME no Brasil, que estuda muitas horas por dia, no computador e no celular.

## O que a primeira tela precisa fazer (suposição, a confirmar)
Deixar claro em segundos que as aulas são grátis e organizadas por matéria, e levar a pessoa à matéria ou às resoluções.

## Depois
Outros vestibulares tradicionais. Uma carta nova entra em `data/nomes.js` e `data/cartas.js`.

## Limites
- Sem números, depoimentos, aprovações ou preços inventados.
- Toda resolução é conferida pelo autor antes de ser publicada.
- Vídeos de terceiros só pelo player oficial do YouTube, com o canal creditado.
- Português do Brasil.
