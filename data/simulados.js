import { provas, site, provasIme, siteIme } from "./provas";
import { enem as e, fuvest as f, militares } from "./exames";

// Provas que cada carta oferece no simulado: { vestibular: { pagina, anos: [{ ano, provas, gabaritos }] } }.
// horas: duração da prova. arquivo: PDF oficial. Sem arquivo, o simulado manda para "pagina", a página oficial de provas.
// Militares e Fuvest: durações e endereços vieram de busca (os sites não abriram no ambiente em que foram anotados).
const comRelogio = (lista, origem) => lista
  .map((a) => ({
    ano: a.ano,
    provas: a.provas.filter((p) => p.horas).map((p) => ({ ...p, arquivo: origem + p.arquivo })),
    gabaritos: a.gabaritos.map((g) => ({ ...g, arquivo: origem + g.arquivo })),
  }))
  .filter((a) => a.provas.length);

const pagina = (id) => militares.find((e) => e.id === id).provas;
const fab = "https://www.fab.mil.br/ingresso/arquivos/";
const ciaga = "https://assets.marinha.mil.br/ciaga/sites/www.marinha.mil.br.ciaga/files/Processos%20Seletivos/";
const inscricao = "https://www.inscricao.marinha.mil.br/marinha/";
const usp = "https://www.fuvest.br/wp-content/uploads/";
const gab = (arquivo, nome = "Gabarito oficial") => [{ nome, arquivo }];

const afa = (ano, arquivo) => ({ ano, provas: [{ id: "unica", nome: "Prova completa com redação", horas: 16 / 3 }], gabaritos: gab(fab + arquivo) });
const efomm = (ano, dia2, gabaritos) => ({
  ano,
  provas: [
    { id: "dia1", nome: "1º dia: Português, Inglês e Redação", horas: 4 },
    { id: "dia2", nome: "2º dia: Matemática e Física", horas: 4, arquivo: dia2 },
  ],
  gabaritos,
});
const naval = (ano, arquivo, nome) => ({
  ano,
  provas: [
    { id: "dia1", nome: "1º dia: Matemática e Inglês", horas: 5 },
    { id: "dia2", nome: "2º dia: Física, Português e Redação", horas: 5 },
  ],
  gabaritos: gab(inscricao + arquivo, nome),
});
const espcex = (ano) => ({
  ano,
  provas: [
    { id: "dia1", nome: "1º dia: Português, Redação, Física e Química", horas: 4.5 },
    { id: "dia2", nome: "2º dia: Matemática, Geografia, História e Inglês", horas: 4.5 },
  ],
  gabaritos: [],
});

// caderno azul, aplicação regular: o 1 no primeiro dia e o 7 no segundo
const inep = "https://download.inep.gov.br/enem/provas_e_gabaritos/";
const caderno = (ano) => ({
  ano,
  provas: [
    { id: "dia1", nome: "1º dia: Linguagens, Humanas e Redação", horas: 5.5, arquivo: `${inep}${ano}_PV_impresso_D1_CD1.pdf` },
    { id: "dia2", nome: "2º dia: Natureza e Matemática", horas: 5, arquivo: `${inep}${ano}_PV_impresso_D2_CD7.pdf` },
  ],
  gabaritos: [
    { nome: "Gabarito oficial do 1º dia (caderno azul)", arquivo: `${inep}${ano}_GB_impresso_D1_CD1.pdf`, de: "dia1" },
    { nome: "Gabarito oficial do 2º dia (caderno azul)", arquivo: `${inep}${ano}_GB_impresso_D2_CD7.pdf`, de: "dia2" },
  ],
});

export const simulados = {
  enem: { Enem: { pagina: e.acervo, anos: [2026, 2025, 2024].map(caderno) } },
  ita: {
    ITA: { pagina: site, anos: comRelogio(provas, site) },
    IME: { pagina: siteIme, anos: comRelogio(provasIme, siteIme) },
  },
  militares: {
    AFA: {
      pagina: pagina("afa"),
      anos: [
        afa(2026, "2025/afa/afa2026-P1-gabarito-oficial.pdf"),
        afa(2025, "2024/afa/afa2025_gab_oficial.pdf"),
        afa(2024, "2023/afa2024_gabarito_oficial.pdf"),
        afa(2023, "provas/afa2023_gab_oficial.pdf"),
        afa(2022, "2021/afa2022_gab_oficial.pdf"),
      ],
    },
    EFOMM: {
      pagina: pagina("efomm"),
      anos: [
        efomm(2027, undefined, gab(`${ciaga}Gabaritos%20PRELIMINARES%20EFOMM%202027%20oficial.pdf`, "Gabarito preliminar")),
        efomm(2026, `${ciaga}PROVA%20BRANCA%202%20DIA.pdf`, gab(`${ciaga}PS%20EFOMM%202026%20-%20GABARITO%20definitivo.pdf`, "Gabarito definitivo (prova branca)")),
      ],
    },
    "Escola Naval": {
      pagina: pagina("en"),
      anos: [
        naval(2025, "GabFINAL_CPAEN-2025.pdf?id_file=9040", "Gabarito final"),
        naval(2024, "CPAEN-2024_gab_final.pdf?id_file=8320", "Gabarito final"),
        naval(2023, "GabFINAL_CPAEN%202023.pdf?id_file=7645", "Gabarito final"),
      ],
    },
    EsPCEx: { pagina: pagina("espcex"), anos: [espcex(2026), espcex(2025)] },
  },
  fuvest: {
    Fuvest: {
      pagina: f.acervo,
      anos: [
        {
          ano: 2027,
          provas: [
            { id: "fase1", nome: "1ª fase (prova V1)", horas: 5, arquivo: `${usp}fuvest2027-fase1-prova-V1.pdf` },
            { id: "dia1", nome: "2ª fase, 1º dia", horas: 4 },
            { id: "dia2", nome: "2ª fase, 2º dia", horas: 4 },
          ],
          gabaritos: [
            { nome: "Gabarito da 1ª fase", arquivo: `${usp}fuvest2027-fase1-gabarito-retificado.pdf`, de: "fase1" },
            { nome: "Respostas esperadas, 1º dia", arquivo: `${usp}fuvest2027-fase2-dia1-enunciados-e-abordagens-esperadas.pdf`, de: "dia1" },
            { nome: "Respostas esperadas, 2º dia", arquivo: `${usp}fuvest2027-fase2-dia2-enunciados-e-abordagens-esperadas.pdf`, de: "dia2" },
          ],
        },
        { ano: 2026, provas: [{ id: "fase1", nome: "1ª fase (prova V1)", horas: 5, arquivo: `${usp}fuvest2026-fase1-prova-V1.pdf` }], gabaritos: gab(`${usp}fuvest2026-fase1-gabarito.pdf`) },
        { ano: 2025, provas: [{ id: "fase1", nome: "1ª fase (prova V1)", horas: 5, arquivo: `${usp}fuvest2025_primeira_fase_prova_V1.pdf` }], gabaritos: gab(`${usp}fuvest2025_gabarito_primeira_fase.pdf`) },
      ],
    },
  },
};
