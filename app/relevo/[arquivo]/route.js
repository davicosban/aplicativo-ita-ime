import { claro, desenhar, escuro } from "@/components/desenho";
import { FAIXAS } from "@/components/relevo";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => ["claro", "escuro"].flatMap((tom) => Array.from({ length: FAIXAS }, (_, n) => ({ arquivo: `${tom}-${n}.svg` })));

export async function GET(_, { params }) {
  const [tom, n] = (await params).arquivo.replace(".svg", "").split("-");
  return desenhar(tom === "claro" ? claro : escuro, Number(n));
}
