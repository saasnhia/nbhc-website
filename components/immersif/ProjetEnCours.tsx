"use client";

import { useEffect, useRef } from "react";

/* LE PROJET EN COURS, SUR L'ACCUEIL (passe 11, R4 ; PROMPT_CC_NBHC_SITE_11.md §2.D).
   Juste après la plongée dans l'outil : la frise de /sur-mesure, en grand,
   avec ses quatre états tels qu'ils sont dans les messages. L'état atteint est
   en encre, les suivants en gris (--doux, contraste AA).
   Le mouvement : les quatre états entrent l'un après l'autre, une fois, quand la
   frise arrive dans la fenêtre (opacité et 12 px de montée, 100 ms de décalage).
   Rien d'autre ne bouge. Sans JavaScript, déjà à l'écran ou en mouvement
   réduit : rien n'est caché. */

export type EtatProjet = { nom: string; etat: string; atteint: boolean; courant?: boolean };

export default function ProjetEnCours({ etats, etiquette }: { etats: EtatProjet[]; etiquette: string }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    if (b.top < window.innerHeight * 0.9 && b.bottom > 0) return; // déjà lue
    el.setAttribute("data-pe", "attente");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.setAttribute("data-pe", "vu"); io.disconnect(); }
    }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ol ref={ref} className="pe-frise" aria-label={etiquette}>
      {etats.map((e, i) => (
        <li key={e.nom} className={`pe-etat${e.atteint ? " pe-atteint" : ""}`} aria-current={e.courant ? "step" : undefined} style={{ transitionDelay: `${i * 100}ms` }}>
          <span className="pe-nom">
            {e.courant && <span className="pe-point" aria-hidden="true" />}
            {e.nom}
          </span>
          <span className="pe-valeur">{e.etat}</span>
        </li>
      ))}
    </ol>
  );
}
