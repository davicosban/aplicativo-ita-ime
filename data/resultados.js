// Resultados de simulado anotados pela pessoa. Ficam no navegador e podem ter sido mexidos: confere antes de usar.
import { feitasValidas } from "./balancear";
import { contasValidas } from "./contas";
import { desafiosValidos } from "./desafio";
import { fichasValidas } from "./fichas";
import { errosValidos } from "./erros";
import { estudosValidos } from "./estudo";
import { notasValidas } from "./notas";
import { diagnosticosValidos } from "./nivel";
import { nomes } from "./nomes";
import { respostasValidas } from "./provasresolvidas";
import { redacoesValidas } from "./redacao";
import { valido as planoValido } from "./plano";

const curto = (x) => typeof x === "string" && x.length > 0 && x.length <= 120;
const inteiro = (x, max) => Number.isInteger(x) && x >= 0 && x <= max;

// o IME conta a edição por dois anos: "2025-2026"
const edicao = (x) => inteiro(x, 2100) || (typeof x === "string" && /^\d{4}-\d{4}$/.test(x));

const resultadoValido = (r) => !!r && typeof r === "object" && nomes.some((c) => c.id === r.carta) && curto(r.vest) && curto(r.prova) && edicao(r.ano)
  && inteiro(r.dia, 1e14) && inteiro(r.gasto, 1e5) && inteiro(r.total, 500) && r.total > 0 && inteiro(r.acertos, r.total);

export const conferidos = (lista) => (Array.isArray(lista) ? lista.filter(resultadoValido) : []).sort((a, b) => b.dia - a.dia);

const aula = (x) => typeof x === "string" && /^[\w-]{11,64}$/.test(x);
export const vistosValidos = (lista) => (Array.isArray(lista) ? [...new Set(lista.filter(aula))].slice(0, 20000) : []);

// cópia para levar a outro aparelho
export const planosDe = (ler) => Object.fromEntries(nomes.map((c) => [`plano-${c.id}`, ler(`plano-${c.id}`)]).filter(([, p]) => planoValido(p)));

export function abrirCopia(texto) {
  let c;
  try {
    c = JSON.parse(texto);
  } catch {
    return null;
  }
  if (c?.site !== "cartas-de-estudo" || typeof c.dados !== "object" || !c.dados) return null;
  return { vistos: vistosValidos(c.dados.vistos), resultados: conferidos(c.dados.resultados), erros: errosValidos(c.dados.erros), estudo: estudosValidos(c.dados.estudo), notas: notasValidas(c.dados.notas), redacoes: redacoesValidas(c.dados.redacoes), contas: contasValidas(c.dados.contas), desafio: desafiosValidos(c.dados.desafio), fichas: fichasValidas(c.dados.fichas), balanceadas: feitasValidas(c.dados.balanceadas), diagnostico: diagnosticosValidos(c.dados.diagnostico), provas: respostasValidas(c.dados.provas), planos: planosDe((k) => c.dados[k]) };
}

export const juntar = (a, b) => conferidos([...new Map([...a, ...b].map((r) => [`${r.carta}|${r.dia}`, r])).values()]);
