import { Admin } from "@/components/Admin";
import "./admin.css";

export const metadata = { title: { absolute: "Área do autor" }, robots: { index: false, follow: false }, referrer: "no-referrer" };

export default function Pagina() {
  return <Admin />;
}
