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
        /* q : la part de l'écran k, non bornée (négative avant son tour, au-delà de 1 après).
           L'entrée du suivant et le départ du précédent se recouvrent autour de la frontière :
           jamais de scène vide entre deux écrans (relecture du mouvement, passe 10). */
        const q = (p - k / n) * n;
        const dernier = k === n - 1;
        const a = k === 0 ? 1 : doux(segment(q, -0.12, 0.22));    // l'entrée (le premier est déjà là quand la scène se colle)
        const x = dernier ? 0 : doux(segment(q, 0.88, 1.12));     // le départ
        /* Le sortant reste plein SOUS l'entrant (l'ordre du DOM empile le suivant au-dessus)
           jusqu'à ce que l'entrant soit plein : la somme des deux ne creuse jamais (relecture t2).
           Le mouvement de l'entrant (redressement) garde sa rampe lente, a. */
        /* L'opacité, elle, passe vite (−0,04 à 0,06 de la part, ~3 vh) : deux écrans superposés
           se lisaient l'un dans l'autre (juges t3, « les lignes du devis se chevauchent »). */
        const ao = k === 0 ? 1 : doux(segment(q, -0.04, 0.06));
        const op = ao * (dernier || q < 1.06 ? 1 : 0);
        const e0 = a;
        const rx = 12 * (1 - e0) - 6 * x, ry = -16 * (1 - e0), s = 0.72 + 0.28 * e0 - 0.06 * x;
        it.style.opacity = op.toFixed(3);
        it.style.visibility = op < 0.01 ? "hidden" : "visible";
        it.style.transform = `translate3d(0, ${(-6 * x).toFixed(2)}vh, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(4)})`;
        it.style.setProperty("--ombre", e0.toFixed(3));
        const ph = phrases[k];
        if (ph) {
          /* Une phrase identique d'un écran au suivant reste posée : l'une prend le relais de l'autre à la frontière. */
          const memeAvant = k > 0 && phrases[k - 1]?.textContent === ph.textContent;
          const memeApres = !dernier && phrases[k + 1]?.textContent === ph.textContent;
          /* Les phrases, elles, ne se croisent jamais : l'une sort avant que l'autre n'entre. */
          const pa = memeAvant ? (q >= 0 ? 1 : 0) : (k === 0 ? 1 : doux(segment(q, 0.02, 0.16)));
          const px = memeApres ? (q >= 1 ? 1 : 0) : (dernier ? 0 : doux(segment(q, 0.84, 0.98)));
          ph.style.opacity = (pa * (1 - px)).toFixed(3);
          ph.style.transform = `translate3d(0, ${(12 * (1 - pa) - 12 * px).toFixed(1)}px, 0)`;
        }
      });
    };
    const demander = () => { if (!raf) raf = requestAnimationFrame(poser); };
    /* Les captures sont décodées avant d'entrer en scène, pas au premier affichage (relecture : 136 ms). */
    const io = new IntersectionObserver(([v]) => {
      if (!v.isIntersecting) return;
      io.disconnect();
      e.querySelectorAll<HTMLImageElement>(".ev-img").forEach((im) => { im.loading = "eager"; im.decode().catch(() => {}); });
    }, { rootMargin: "150% 0px 150% 0px" });
    io.observe(e);
    poser();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      io.disconnect();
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
