import { aulas } from "./aulas";
import { videos } from "./videos";

export const graus = [
  { id: "base", nome: "Base", descricao: "Para começar do zero ou rever o ensino médio." },
  { id: "vestibular", nome: "Vestibular", descricao: "Aprofundamento e exercícios de vestibular." },
  { id: "ita", nome: "ITA e IME", descricao: "Voltadas para ITA, IME e outras provas militares." },
];

export const slug = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const topicos = (materia) =>
  aulas[materia].map((t) => ({ ...t, slug: slug(t.titulo), videos: videos[materia]?.[t.titulo] ?? [] }));
