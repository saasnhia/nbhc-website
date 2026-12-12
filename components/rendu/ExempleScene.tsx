"use client";

import { useEffect, useRef } from "react";
import { Coche } from "./Feuille";
import { Icone, type TypePiece } from "./Icones";

/* L'EXEMPLE D'UN MÉTIER (passe 12, R5 ; §2.C du prompt). Une seule scène pour
   les onze métiers, à la place des films `exemple-*` : sur une table (--table),
   les trois étapes de da.exemples.<métier>, chacune sur sa pièce, reliées par
   le fil d'or, puis la carte de validation.
   - Ce que le client doit en retenir : « trois choses se font seules, dans
     l'ordre, et la dernière décision est la mienne ».
   - Les mots sont ceux des étapes, en HTML, dans l'ordre : la liste se lit
     elle-même (aucune description de plus pour les lecteurs d'écran). Aucun
     chiffre, aucune heure, aucun prix, aucun nom dans les pièces (H12).
   - Le mouvement : à la première entrée dans l'écran (ou à l'ouverture de
     l'onglet), les pièces se posent l'une après l'autre, puis la validation,
     en 800 ms, une fois. Rien n'est collé. En mouvement réduit, sans script ou
     déjà vu : l'état final.
   - Au téléphone (moins de 900 px) : les pièces à plat, l'une sous l'autre. */

export type EtapeExemple = { type: TypePiece; texte: string };

type Props = {
  titre: string;           // da.exemples.<métier>.titre
  etapes: EtapeExemple[];  // e1, e2, e3, et la pièce choisie pour chacune
  fin: string;             // da.exemples.<métier>.fin
  etiquette: string;       // « Exemple · {metier} »
  anime?: boolean;         // faux : déjà vu (un onglet rouvert), l'état final d'emblée
  surTitre?: "h2" | "h3" | "p";
};

export default function ExempleScene({ titre, etapes, fin, etiquette, anime = true, surTitre = "p" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !anime || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    const dansLEcran = b.top < window.innerHeight * 0.96 && b.bottom > 0;
    el.setAttribute("data-ex", "attente");
    const poser = () => {
      // deux images : l'état « attente » est peint avant la transition
      requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute("data-ex", "pose")));
    };
    if (dansLEcran) { poser(); return () => el.removeAttribute("data-ex"); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { poser(); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => { io.disconnect(); el.removeAttribute("data-ex"); };
  }, [anime]);

  const Titre = surTitre;
  return (
    <div ref={ref} className="ro-exemple">
      <div className="ro-ex-tete">
        <p className="ro-ex-etiquette">{etiquette}</p>
        <Titre className="ro-ex-titre">{titre}</Titre>
      </div>
      <div className="ro-ex-rang">
      <span className="ro-ex-fil" aria-hidden="true" />
      <ol className="ro-ex-pieces">
        {etapes.map((e, i) => (
          <li key={i} className="ro-feuille ro-ex-piece" style={{ "--k": i } as React.CSSProperties}>
            <Icone type={e.type} className="ro-ex-dessin" />
            <p className="ro-ex-texte">{e.texte}</p>
            <span className="ro-ombrage" aria-hidden="true" />
          </li>
        ))}
        <li className="ro-feuille ro-ex-piece ro-ex-valider" style={{ "--k": etapes.length } as React.CSSProperties}>
          <span className="ro-ex-case" aria-hidden="true"><Coche /></span>
          <p className="ro-ex-texte">{fin}</p>
          <span className="ro-ombrage" aria-hidden="true" />
        </li>
      </ol>
      </div>
    </div>
  );
}
