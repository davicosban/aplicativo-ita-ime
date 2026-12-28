# Carta ITA–IME

Site de estudos para ITA e IME: aulas do YouTube por matéria e resoluções de provas.

```bash
npm install
npm run dev
```

- Playlists: `data/aulas.js`
- Aulas avulsas: `data/videos.js`, `data/militares.js`, `data/fuvest.js` e `data/enem.js`. Ao escolher aulas, dê preferência aos canais de `data/preferidos.js` (Universo Narrado, Universo Narrado Militares, Caio Bianchi, Caio Temponi e Estratégia Militares)
- Resoluções: `data/resolucoes.js` (só mude `publicada` para `true` depois de conferir)
- Plano de estudos: `data/plano.js` e `data/agenda.js`. Fórmulas: `data/formulas.js`. Tabela periódica: `data/elementos.js`. Unidades e constantes: `data/unidades.js`. Linha do tempo: `data/tempo.js`. Treino de redação: `data/redacao.js`. Treino de contas: `data/contas.js`. Treinos de Matemática, Física e Química: `data/problemas*.js`. Balanceamento: `data/balancear.js`. Fichas de memória: `data/baralhos.js` (baralhos prontos) e `data/fichas.js` (revisões). Progresso, resultados, caderno de erros, tempo de estudo, anotações e redações ficam só no navegador da pessoa: `data/resultados.js`, `data/erros.js`, `data/estudo.js` e `data/notas.js` conferem o que está guardado
- Matérias e posição no mapa: `data/materias.js`
- Segurança: `scripts/csp.mjs` põe a Content Security Policy em cada página no `npm run build:pages`; serviço novo precisa ser liberado ali
- Área do autor: `/admin` grava `data/admin.json` direto no main, com uma chave do GitHub (sem a chave, a página não faz nada). As regras ficam em `data/regras.js`. Antes de mexer no código, traga o main: ele pode ter mudanças feitas ali
- Aulas fora do ar: toda segunda, `.github/workflows/aulas.yml` confere os vídeos do site publicado e abre um aviso nas Issues se algum sumiu
- Prévia do link: `public/previa.jpg`. Endereço do site: `data/endereco.js`
- Contexto do produto: `PRODUCT.md`
- Skill de design [impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0) em `.claude/skills/impeccable`

## Antes de vender as resoluções
O site é só de arquivos: não tem servidor, login nem banco. Arquivo pago nunca entra neste repositório (é público) nem em `out/`. A venda precisa de um servidor que:
- confira no servidor, a cada pedido, se a pessoa pagou, e entregue o PDF ou vídeo por um link que expira;
- deixe login e pagamento com um serviço pronto (nada de guardar senha ou cartão), com a sessão em cookie `HttpOnly`, `Secure` e `SameSite`;
- valide todas as entradas, use consultas parametrizadas, limite tentativas, não mostre erro interno e registre os acessos;
- confirme a assinatura do aviso de pagamento e guarde as chaves só nas variáveis do servidor.
