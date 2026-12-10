"use client";

import { useEffect, useRef } from "react";

/* LA MÉTHODE, « QUATRE ÉTAPES. À CHACUNE, UN DOCUMENT. » (passe 11, §2.H).
   Quatre feuilles à plat : côte à côte sur ordinateur, l'une sous l'autre au
   téléphone. Texte de 16 px au moins, contraste AA ; chaque feuille garde son
   numéro, son titre, ce qu'elle dit et « Ce que vous avez en main ».
   La passe 10 les posait penchées sur un bureau en CSS 3D, dans une séquence
   collée de 300 vh : petites, grises, illisibles (constat du fondateur).
   Le mouvement : une entrée en montée et fondu, une fois, quand les feuilles
   arrivent dans la fenêtre, avec 100 ms de décalage d'une feuille à l'autre.
   Sans JavaScript, déjà à l'écran ou en mouvement réduit : rien n'est caché. */

type Feuille = { n: string; titre: string; texte?: string; enMain: string; doc: string };

export default function MethodeVolume({ feuilles, etiquette, children, apres }: { feuilles: Feuille[]; etiquette: string; children?: React.ReactNode; apres?: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    if (b.top < window.innerHeight * 0.9 && b.bottom > 0) return;
    el.setAttribute("data-mv", "attente");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.setAttribute("data-mv", "vu"); io.disconnect(); }
    }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="mv">
      <div className="conteneur mv-tete">{children}</div>
      <div className="conteneur">
        <ol ref={ref} className="mv-bureau" aria-label={etiquette}>
          {feuilles.map((f, i) => (
            <li key={f.titre} className={`mv-feuille${i === 1 ? " mv-feuille-prix" : ""}`} style={{ transitionDelay: `${i * 100}ms` }}>
              <p className="mv-n">{f.n}</p>
              <h3 className="mv-titre">{f.titre}</h3>
              {f.texte && <p className="mv-texte">{f.texte}</p>}
              <p className="mv-enmain">{f.enMain}</p>
              <p className="mv-doc">{f.doc}</p>
            </li>
          ))}
        </ol>
      </div>
      {apres && <div className="conteneur mv-pied">{apres}</div>}
    </div>
  );
}
