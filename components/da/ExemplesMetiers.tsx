"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@/i18n/navigation";
import Film from "./Film";

/* LES MÉTIERS DE L'ACCUEIL (passe 6, H12).
   Motif d'onglets WAI-ARIA : un `tablist` de six métiers, un seul `tabpanel`
   rempli à la fois. Flèches, Début et Fin déplacent le choix (activation
   automatique). Le film du métier choisi est remonté à chaque changement
   (`key`) : un seul film se charge, les autres panneaux n'ont ni vidéo ni
   affiche. Le cadre du film a sa hauteur fixée par son rapport d'image :
   changer de métier ne fait pas bouger la page. */
export type ExempleMetier = {
  slug: string;
  nom: string;
  film: `exemple-${string}`;
  description: string;
  lien: string;
};

type Props = {
  metiers: ExempleMetier[];
  legende: string;
  etiquette: string;
  pause: string;
  lire: string;
};

export default function ExemplesMetiers({ metiers, legende, etiquette, pause, lire }: Props) {
  const [choisi, setChoisi] = useState(0);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);

  const aller = (i: number) => {
    const n = (i + metiers.length) % metiers.length;
    setChoisi(n);
    const b = onglets.current[n];
    b?.focus();
    b?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const clavier = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowDown") aller(choisi + 1);
    else if (k === "ArrowLeft" || k === "ArrowUp") aller(choisi - 1);
    else if (k === "Home") aller(0);
    else if (k === "End") aller(metiers.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="metiers-exemples">
      <div role="tablist" aria-label={etiquette} className="metiers-onglets" onKeyDown={clavier}>
        {metiers.map((m, i) => (
          <button
            key={m.slug}
            ref={(el) => { onglets.current[i] = el; }}
            type="button"
            role="tab"
            id={`metier-onglet-${m.slug}`}
            aria-selected={i === choisi}
            aria-controls={`metier-panneau-${m.slug}`}
            tabIndex={i === choisi ? 0 : -1}
            className="metiers-onglet"
            onClick={() => setChoisi(i)}
          >
            {m.nom}
          </button>
        ))}
      </div>
      <div className="metiers-panneaux">
        {metiers.map((m, i) => (
          <div
            key={m.slug}
            role="tabpanel"
            id={`metier-panneau-${m.slug}`}
            aria-labelledby={`metier-onglet-${m.slug}`}
            hidden={i !== choisi}
            tabIndex={i === choisi ? 0 : undefined}
          >
            {i === choisi && (
              <figure style={{ margin: 0 }}>
                <Film key={m.film} nom={m.film} description={m.description} pause={pause} lire={lire} />
                <figcaption className="t-legende" style={{ marginTop: 10 }}>{legende}</figcaption>
                <div style={{ marginTop: 12 }}>
                  <Link href={`/${m.slug}`} className="lien-sec">{m.lien}</Link>
                </div>
              </figure>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
