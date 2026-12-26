// O que a página /admin pode mudar. As mesmas regras valem no formulário e no build: se data/admin.json vier errado,
// o build falha e o site continua na versão anterior.
export const textosInicio = {
  titulo: { nome: "Título", padrao: "Aulas grátis do YouTube, reunidas por tópico", max: 80 },
  frase: { nome: "Frase abaixo do título", padrao: "Para que estudar para o vestibular seja mais simples, para qualquer pessoa.", max: 200 },
  convite: { nome: "Pergunta antes das cartas", padrao: "Qual prova você vai fazer?", max: 60 },
};

const texto = (v, max) => typeof v === "string" && v.trim() !== "" && v.length <= max;
const objeto = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
export const idValido = (id) => typeof id === "string" && /^[\w-]{11}$/.test(id);

// chaves: { "ita/fisica/optica": ["base", "vestibular", "ita"] }, os tópicos que existem e os níveis de cada um
export function conferir(mudancas, chaves) {
  const erros = [];
  if (!objeto(mudancas) || !objeto(mudancas.inicio) || !objeto(mudancas.aulas)) return ["formato inesperado"];
  for (const [campo, valor] of Object.entries(mudancas.inicio))
    if (!Object.hasOwn(textosInicio, campo) || !texto(valor, textosInicio[campo].max)) erros.push(`texto da página inicial: ${campo}`);
  for (const [chave, m] of Object.entries(mudancas.aulas)) {
    const graus = Object.hasOwn(chaves, chave) && chaves[chave];
    if (!graus || !objeto(m)) { erros.push(`tópico que não existe: ${chave}`); continue; }
    const { novas = [], fora = [], grau = {} } = m;
    if (!Array.isArray(novas) || !Array.isArray(fora) || !objeto(grau)) { erros.push(`formato inesperado em ${chave}`); continue; }
    for (const v of novas)
      if (!objeto(v) || !idValido(v.id) || !texto(v.nome, 200) || !texto(v.canal, 100) || !graus.includes(v.grau) || (v.min !== undefined && !(Number.isInteger(v.min) && v.min > 0 && v.min < 6000)))
        erros.push(`aula nova inválida em ${chave}`);
    if (!fora.every(idValido)) erros.push(`aula retirada inválida em ${chave}`);
    if (!Object.entries(grau).every(([id, g]) => idValido(id) && graus.includes(g))) erros.push(`nível inválido em ${chave}`);
  }
  return erros;
}

export function aplicar(videos, m) {
  if (!m) return videos;
  const { novas = [], fora = [], grau = {} } = m;
  const ids = new Set(novas.map((v) => v.id));
  return [...novas, ...videos.filter((v) => !fora.includes(v.id) && !ids.has(v.id)).map((v) => (Object.hasOwn(grau, v.id) ? { ...v, grau: grau[v.id] } : v))];
}
