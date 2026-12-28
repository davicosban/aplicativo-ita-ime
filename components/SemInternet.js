"use client";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

const base = process.env.NEXT_PUBLIC_BASE;
const assinar = (f) => {
  addEventListener("online", f);
  addEventListener("offline", f);
  return () => {
    removeEventListener("online", f);
    removeEventListener("offline", f);
  };
};

// As páginas já abertas continuam abrindo sem internet (public/sw.js). Aqui: liga isso e avisa quando a rede cai.
export function SemInternet() {
  const aqui = usePathname();
  const ligada = useSyncExternalStore(assinar, () => navigator.onLine, () => true);
  useEffect(() => {
    // só no site publicado: em desenvolvimento, guardar páginas atrapalha
    if (!base || !navigator.serviceWorker || aqui.startsWith("/admin")) return;
    navigator.serviceWorker.register(`${base}/sw.js`, { updateViaCache: "none" })
      .then(() => navigator.serviceWorker.ready)
      .then((r) => r.active?.postMessage({ guardar: location.pathname }))
      .catch(() => {});
  }, [aqui]);
  return <p role="status" className="sem-internet">{!ligada && "Sem internet. As páginas que você já abriu continuam funcionando; os vídeos, não."}</p>;
}
