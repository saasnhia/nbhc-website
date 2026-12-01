"use client";

import { useEffect, useRef } from "react";

/* RÉCIT COLLANT (≥ 900 px) : le visuel reste à l'écran, l'étape lue s'allume
   et la vue correspondante s'affiche. Le JavaScript ne fait que poser
   `data-actif` ; sans lui (ou sous 900 px), toutes les étapes et leurs visuels
   sont lisibles l'un sous l'autre, rien n'est caché. */
export default function Recit({ children }: { children: React.ReactNode }) {
  const racine = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = racine.current;
    if (!r) return;
    const etapes = Array.from(r.querySelectorAll<HTMLElement>(".recit-etape"));
    const vues = Array.from(r.querySelectorAll<HTMLElement>("[data-vue]"));
    const activer = (i: number) => {
      etapes.forEach((e, k) => (k === i ? e.setAttribute("data-actif", "") : e.removeAttribute("data-actif")));
      vues.forEach((v) => (v.dataset.vue === String(i) ? v.setAttribute("data-actif", "") : v.removeAttribute("data-actif")));
    };
    activer(0);
    const io = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) activer(etapes.indexOf(e.target as HTMLElement));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    etapes.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return <div ref={racine} className="recit">{children}</div>;
}
