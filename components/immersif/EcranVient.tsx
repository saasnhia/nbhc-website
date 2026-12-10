"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { abonnerMode, modeCourant, progression, segment, doux, type Mode } from "./moteur";

/* LA BRIQUE 2 : L'ÉCRAN QUI VIENT À VOUS (DIRECTION_IMMERSIVE_NBHC.md §2, geste 2).
   Des écrans réels (captures de Devizly), jamais générés, qui viennent l'un
   après l'autre dans une séquence collée. Chacun :
   - entre petit et incliné (perspective 1200 px, rotateX 12° et rotateY −16°
     vers 0, échelle 0,72 vers 1, ombre qui s'élargit) ;
   - se redresse face au lecteur pendant son palier, avec sa phrase ;
   - puis repart, en montant et en s'effaçant (le dernier reste).
   CSS 3D, transform et opacity seulement, posés par un rAF au défilement.
   Téléphone et mouvement réduit : chaque écran sous sa phrase, fixe, lisible. */

export type Ecran = { src: string; w: number; h: number; alt: string; phrase: string };

type Props = { ecrans: Ecran[]; legende?: string; hauteur?: number /* vh */; tete?: React.ReactNode };

const serveur = (): Mode | null => null;

export default function EcranVient({ ecrans, legende, hauteur = 250, tete }: Props) {
  const env = useRef<HTMLDivElement>(null);
  const mode = useSyncExternalStore<Mode | null>(abonnerMode, modeCourant, serveur);

  useEffect(() => {
    const e = env.current;
    if (!e || mode !== "immersif") return;
    const items = [...e.querySelectorAll<HTMLElement>(".ev-item")];
    const phrases = [...e.querySelectorAll<HTMLElement>(".ev-phrase")];
    const n = items.length;
    let raf = 0;
    const poser = () => {
      raf = 0;
      const p = progression(e);
      items.forEach((it, k) => {
        const q = segment(p, k / n, (k + 1) / n);
        const avant = p < k / n, dernier = k === n - 1;
        const a = doux(segment(q, 0, 0.3));                       // l'entrée
        const x = dernier ? 0 : doux(segment(q, 0.75, 1));        // le départ
        let op = avant ? 0 : a * (1 - x);
        if (!avant && k < n - 1 && p >= (k + 1) / n) op = 0;
        if (k === 0 && p <= 0) op = 1;                            // le premier attend déjà, de trois quarts
        const e0 = k === 0 && p <= 0 ? 0.25 : a;
        const rx = 12 * (1 - e0) - 6 * x, ry = -16 * (1 - e0), s = 0.72 + 0.28 * e0 - 0.06 * x;
        it.style.opacity = op.toFixed(3);
        it.style.visibility = op < 0.01 ? "hidden" : "visible";
        it.style.transform = `translate3d(0, ${(-6 * x).toFixed(2)}vh, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(4)})`;
        it.style.setProperty("--ombre", e0.toFixed(3));
        const ph = phrases[k];
        if (ph) {
          ph.style.opacity = op.toFixed(3);
          ph.style.transform = `translate3d(0, ${(12 * (1 - a) - 12 * x).toFixed(1)}px, 0)`;
        }
      });
    };
    const demander = () => { if (!raf) raf = requestAnimationFrame(poser); };
    poser();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      [...items, ...phrases].forEach((el) => el.removeAttribute("style"));
    };
  }, [mode]);

  return (
    <div ref={env} className="ev" style={{ "--ev-hauteur": `${hauteur}vh` } as React.CSSProperties}>
      <div className="ev-colle">
        {tete && <div className="ev-tete">{tete}</div>}
        <ol className="ev-liste">
          {ecrans.map((c, i) => (
            <li key={c.src} className="ev-etape">
              {/* Une phrase qui revient (deux écrans pour « le devis est rédigé ») ne se répète pas hors du mode immersif. */}
              <p className={`ev-phrase${i > 0 && ecrans[i - 1].phrase === c.phrase ? " ev-phrase-repete" : ""}`}>{c.phrase}</p>
              <div className="ev-scene">
                <figure className="ev-item" style={{ margin: 0 }}>
                  <span className="ev-ombre" aria-hidden="true" />
                  <img src={c.src} width={c.w} height={c.h} alt={c.alt} loading="lazy" decoding="async" className="ev-img" />
                </figure>
              </div>
            </li>
          ))}
        </ol>
        {legende && <p className="t-legende ev-legende">{legende}</p>}
      </div>
    </div>
  );
}
