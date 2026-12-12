"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@/i18n/navigation";
import ExempleScene from "@/components/rendu/ExempleScene";
import type { DemoMetier } from "@/lib/exemples";

/* LES MÉTIERS DE L'ACCUEIL (passe 6, H12).
   Motif d'onglets WAI-ARIA : un `tablist` de six métiers, un seul `tabpanel`
   rempli à la fois. Flèches, Début et Fin déplacent le choix (activation
   automatique). Passe 12 (R5) : le film du métier est remplacé par sa scène
   faite en code (ExempleScene) ; ses pièces se posent à la première ouverture
   de l'onglet, une fois : rouvert, l'onglet montre l'état final. */
export type ExempleMetier = {
  slug: string;
  nom: string;
  demo: DemoMetier;
  lien: string;
};

type Props = {
  metiers: ExempleMetier[];
  legende: string;
  etiquette: string;
};

export default function ExemplesMetiers({ metiers, legende, etiquette }: Props) {
  const [choisi, setChoisi] = useState(0);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);
  // les onglets déjà ouverts : rouverts, ils montrent l'état final
  const [vus, setVus] = useState<ReadonlySet<number>>(() => new Set());
  const choisir = (n: number) => {
    if (n === choisi) return;
    setVus((v) => new Set(v).add(choisi));
    setChoisi(n);
  };

  const aller = (i: number) => {
    const n = (i + metiers.length) % metiers.length;
    choisir(n);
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
            onClick={() => choisir(i)}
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
                <ExempleScene
                  key={m.slug}
                  titre={m.demo.titre}
                  etapes={m.demo.etapes.map((texte, k) => ({ texte, type: m.demo.pieces[k] }))}
                  fin={m.demo.fin}
                  etiquette={m.demo.etiquette}
                  anime={!vus.has(i)}
                  surTitre="h3"
                />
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
