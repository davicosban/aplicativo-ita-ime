// Arquivo de agenda (.ics, RFC 5545) com uma linha por semana do plano e o dia da prova.
import { somar } from "./plano";

const limpo = (t) => t.replace(/\\/g, "\\\\").replace(/([;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
const dia = (iso) => iso.replaceAll("-", "");

// cada linha vai até 75 bytes; o resto continua na seguinte, depois de um espaço
function dobrar(linha) {
  const bytes = (c) => new TextEncoder().encode(c).length;
  let saida = "", conta = 0;
  for (const c of linha) {
    if (conta + bytes(c) > 74) {
      saida += "\r\n ";
      conta = 1;
    }
    saida += c;
    conta += bytes(c);
  }
  return saida;
}

export function agendaDoPlano({ carta, nome, plano, semanas, endereco, agora = new Date() }) {
  const carimbo = `${agora.toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`;
  const evento = (chave, de, ate, titulo, texto) => [
    "BEGIN:VEVENT", `UID:${carta}-${dia(plano.prova)}-${chave}@cartas-de-estudo`, `DTSTAMP:${carimbo}`,
    `DTSTART;VALUE=DATE:${dia(de)}`, `DTEND;VALUE=DATE:${dia(somar(ate, 1))}`, // o fim não entra no evento
    `SUMMARY:${limpo(titulo)}`, `DESCRIPTION:${limpo(texto)}`, `URL:${endereco}`, "TRANSP:TRANSPARENT", "END:VEVENT",
  ];
  const linhas = semanas.flatMap((s) => evento(s.n, s.de, s.ate, `Estudo, semana ${s.n}: ${s.revisao ? "provas antigas" : [...new Set(s.blocos.map((b) => b.materia.nome))].join(", ")}`,
    `${s.blocos.map((b) => `${b.topico.titulo} (${b.materia.nome}): ${b.videos.length} ${b.videos.length === 1 ? "aula" : "aulas"}`).join("\n") || "Faça uma prova antiga com o relógio e volte aos tópicos em que errou."}\n${endereco}`));
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cartas de estudo//Plano//PT-BR", "CALSCALE:GREGORIAN", `X-WR-CALNAME:Plano de estudos ${nome}`,
    ...linhas, ...evento("prova", plano.prova, plano.prova, `Prova: ${nome}`, endereco), "END:VCALENDAR"].map(dobrar).join("\r\n") + "\r\n";
}
