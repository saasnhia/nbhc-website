"use client";

import { useEffect, useRef } from "react";
import { etat, cadrer, lumieres, eclairer, ombrer, type Camera } from "./volume";

/* UNE PILE DE FEUILLES EN VOLUME (H3 et H4, 03/12/2026). Le moteur du devis
   (volume.ts) appliqué à des captures réelles : chaque feuille est une
   capture existante (le guide, ou le banc de démonstration aux données
   inventées), jamais redessinée ni générée. À chaque étape, la feuille du
   dessus se tourne comme une page et découvre la suivante. Sous 900 px ou en
   mouvement réduit, rien ne bouge : chaque étape montre sa capture, lisible.
   Depuis la passe 7 (08/12/2026), le projet de l'agence montre les vues de la
   maquette de l'outil tel qu'il est visé (`projet7-*`, écrans redessinés,
   données inventées), et sa légende le dit. */

export type Feuille = { src: string; srcSet?: string; w: number; h: number; fond?: string };
export type ClePages = Camera & { page: number }; // page : 0 = la première ; 1,5 = la première à mi-tour de la deuxième

type Props = {
  feuilles: Feuille[];
  cles: ClePages[];
  alt: string;
  legende: string;
  children?: React.ReactNode; // les étapes (texte), à droite
};

export default function Pages3D({ feuilles, cles, alt, legende, children }: Props) {
  const racine = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  /* La scène prend la feuille la plus haute ; une feuille plus courte qui a un
     `fond` est posée en haut et complétée par ce fond, sans déformation. */
  const ratio = Math.max(...feuilles.map((f) => f.h / f.w));

  useEffect(() => {
    const r = racine.current, sc = scene.current;
    if (!r || !sc) return;
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const camera = sc.querySelector<HTMLElement>(".d3-camera");
    const pages = [...sc.querySelectorAll<HTMLElement>(".d3-feuille")];
    if (!camera || !pages.length) return;
    const lum = lumieres(sc);
    const etapes = [...r.querySelectorAll<HTMLElement>(".d3-etape")];
    const n = pages.length;
    let raf = 0;

    const poser = () => {
      raf = 0;
      // La position suit l'étape lue : 0 quand le haut de la première étape
      // passe au milieu de l'écran, 1 quand le bas de la dernière y passe.
      const premiere = etapes[0]?.getBoundingClientRect(), derniere = etapes[etapes.length - 1]?.getBoundingClientRect();
      const b = r.getBoundingClientRect(), mi = window.innerHeight / 2;
      const p = premiere && derniere
        ? Math.min(1, Math.max(0, (mi - premiere.top) / Math.max(1, derniere.bottom - premiere.top)))
        : Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - window.innerHeight)));
      const e = etat(p, cles);
      const { tx, ty } = cadrer(camera, pages[0], ratio, e);
      pages.forEach((pg, i) => {
        const f = Math.min(1, Math.max(0, e.page - i)); // 0 : à plat ; 1 : tournée
        const z = (n - 1 - i) * 14 + Math.sin(f * Math.PI) * 60;
        pg.style.transform = `translateZ(${z.toFixed(1)}px) rotateY(${(-180 * f).toFixed(1)}deg)`;
        // une feuille tournée sort du cadre ; celles d'en dessous attendent leur tour
        // (visibility et non opacity : une opacité < 1 aplatirait la feuille)
        pg.style.visibility = f > 0.97 || i > Math.floor(e.page) + 1 ? "hidden" : "visible";
        eclairer(lum, i, e.rx, e.ry - 180 * f);
      });
      ombrer(lum, e, tx, ty);
    };
    const demander = () => { if (!raf) raf = requestAnimationFrame(poser); };
    const brancher = () => {
      if (mq.matches) {
        window.addEventListener("scroll", demander, { passive: true });
        window.addEventListener("resize", demander);
        sc.setAttribute("data-anime", "");
        poser();
      } else {
        window.removeEventListener("scroll", demander);
        window.removeEventListener("resize", demander);
        sc.removeAttribute("data-anime");
        [camera, ...pages, ...lum.ombrage, ...lum.ombrageDos, ...lum.reflet, lum.ombre].forEach((el) => el?.removeAttribute("style"));
      }
    };
    brancher();
    mq.addEventListener("change", brancher);
    return () => {
      mq.removeEventListener("change", brancher);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [cles, ratio]);

  return (
    <div ref={racine} className="d3 v-pages">
      <figure className="d3-figure" style={{ margin: 0 }}>
        <div ref={scene} className="d3-scene" role="img" aria-label={alt} style={{ "--ratio": `1 / ${ratio.toFixed(4)}` } as React.CSSProperties}>
          <span className="v-ombre" aria-hidden="true" />
          <div className="d3-camera">
            {feuilles.map((f) => (
              <div key={f.src} className="d3-feuille">
                <div className="d3-recto">
                  <img src={f.src} srcSet={f.srcSet} sizes="(min-width: 900px) 1200px, 1px" width={f.w} height={f.h} alt="" loading="lazy" decoding="async" style={f.fond ? { objectFit: "contain", objectPosition: "50% 0", background: f.fond } : undefined} />
                  <span className="v-ombrage" /><span className="v-reflet" />
                </div>
                <div className="d3-dos"><span className="v-ombrage-dos" /></div>
                <div className="d3-tranche d3-haut" />
                <div className="d3-tranche d3-bas" />
                <div className="d3-tranche d3-gauche" />
                <div className="d3-tranche d3-droite" />
              </div>
            ))}
          </div>
        </div>
        {legende && <figcaption className="t-legende" style={{ marginTop: 10 }}>{legende}</figcaption>}
      </figure>
      {children}
    </div>
  );
}
