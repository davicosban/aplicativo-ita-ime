import { Legal, documentos } from "@/components/paginas/Legal";
import { cartas } from "@/data/cartas";
import { legal } from "@/data/legal";

export const dynamicParams = false;
export const generateStaticParams = () => documentos.map((doc) => ({ legal: doc }));
export const generateMetadata = async ({ params }) => ({ title: legal[(await params).legal]?.titulo });

export default async function Pagina({ params }) {
  const { carta, legal: doc } = await params;
  return <Legal carta={cartas[carta]} doc={doc} />;
}
