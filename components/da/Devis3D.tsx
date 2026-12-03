"use client";

import { useEffect, useRef } from "react";

/* LE DEVIS EN 3D (pilote du plan 3D, 03/12/2026).
   L'objet est une vraie sortie de Devizly : le PDF du devis DEV-0042, rendu à
   4x par pdf.js, puis réduit en WebP. Jamais redessiné, jamais généré.
   La feuille a six faces (recto, verso, quatre tranches) : de face, de trois
   quarts, de côté (l'épaisseur), de dos et de dessus sont de vraies vues.
   Le mouvement est du CSS 3D piloté par la position de défilement : aucun
   moteur 3D, aucune bibliothèque. Sous 900 px ou en mouvement réduit, rien ne
   bouge : la page montre l'image finale fixe et les gros plans, lisibles. */

type Cle = {
  p: number;   // position dans le récit, de 0 à 1
  rx: number; ry: number; rz: number; // rotation de la « caméra », en degrés
  s: number;   // échelle (1,9 en gros plan : la largeur utile tient dans le cadre, corps de 9 pt ≈ 12,6 px)
  fx: number; fy: number; // point visé sur la feuille (fractions de la page A4)
  rev: number;  // lignes du devis révélées (0 à 1)
  sig: number;  // le devis signé remplace l'envoyé (0 à 1)
  flip: number; // le devis se retourne et découvre la facture (0 à 180)
  desc: number; // le champ de description (0 à 1)
};

// Points visés, relevés sur la page A4 rendue (fractions de largeur et de hauteur).
const CENTRE = { fx: 0.5, fy: 0.5 };
const LIGNES = { fx: 0.52, fy: 0.46 };
const TOTAL = { fx: 0.6, fy: 0.6 };
const SIGNATURE = { fx: 0.5, fy: 0.71 };
const PAYEE = { fx: 0.5, fy: 0.79 };

const base = { rx: 0, ry: 0, rz: 0, s: 1, ...CENTRE, rev: 1, sig: 0, flip: 0, desc: 0 };
const CLES: Cle[] = [
  // 1. La description : la feuille est encore vide, posée à plat sous le champ (vue de dessus).
  { ...base, p: 0.0, rx: 58, rz: -10, s: 0.82, rev: 0, desc: 1 },
  { ...base, p: 0.12, rx: 52, rz: -8, s: 0.86, rev: 0, desc: 1 },
  { ...base, p: 0.18, rx: 30, rz: -4, s: 0.92, rev: 0.05, desc: 0 },
  // 2. Le devis se rédige : elle se redresse, les lignes apparaissent, puis gros plans.
  { ...base, p: 0.24, rev: 0.15 },
  { ...base, p: 0.33, s: 1.6, ...LIGNES, rev: 1 },
  { ...base, p: 0.42, s: 1.9, ...TOTAL },
  // 3. Envoyé, puis signé : trois quarts gauche, la tranche (de côté), trois quarts droite.
  { ...base, p: 0.5, ry: -34, rx: 6, s: 0.92 },
  { ...base, p: 0.56, ry: -86, s: 0.9 },
  { ...base, p: 0.6, ry: -86, s: 0.9, sig: 1 },
  { ...base, p: 0.66, ry: 30, rx: 4, s: 0.92, sig: 1 },
  { ...base, p: 0.74, s: 1.6, ...SIGNATURE, sig: 1 },
  // 4. La facture suit : le devis se retourne (on voit son dos) et découvre la facture payée.
  { ...base, p: 0.8, s: 0.9, sig: 1, ry: 8 },
  { ...base, p: 0.88, s: 0.86, sig: 1, flip: 180, ry: 8 },
  { ...base, p: 1.0, s: 1.9, ...PAYEE, sig: 1, flip: 180 },
];

// Facteur de mise en page (voir .d3-camera dans globals.css).
const K = 2.5;

const doux = (t: number) => t * t * (3 - 2 * t);

// Accueil : trois quarts droite, puis de face, puis gros plan sur la signature.
const APERCU: Cle[] = [
  { ...base, p: 0.0, ry: 32, rx: 10, rz: -4, s: 0.9, sig: 1 },
  { ...base, p: 0.45, sig: 1 },
  { ...base, p: 0.85, s: 1.8, ...SIGNATURE, sig: 1 },
  { ...base, p: 1.0, s: 1.8, ...SIGNATURE, sig: 1 },
];

function etat(p: number, CLES: Cle[]): Cle {
  if (p <= CLES[0].p) return CLES[0];
  for (let i = 1; i < CLES.length; i++) {
    const b = CLES[i];
    if (p <= b.p) {
      const a = CLES[i - 1];
      const t = doux((p - a.p) / (b.p - a.p));
      const o = { ...b };
      (Object.keys(b) as (keyof Cle)[]).forEach((k) => { o[k] = a[k] + (b[k] - a[k]) * t; });
      return o;
    }
  }
  return CLES[CLES.length - 1];
}

type Props = {
  alt: string;           // décrit ce que montre l'objet, pour les lecteurs d'écran
  legende: string;
  apercu?: boolean;      // accueil : un seul mouvement court, de trois quarts à face
  children?: React.ReactNode; // les étapes du récit (texte), à droite
};

const IMG = (nom: string) => ({
  src: `/da/3d/${nom}-900.webp`,
  srcSet: `/da/3d/${nom}-900.webp 900w, /da/3d/${nom}-1800.webp 1800w`,
});

export default function Devis3D({ alt, legende, apercu = false, children }: Props) {
  const racine = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = apercu ? scene.current : racine.current, sc = scene.current;
    if (!r || !sc) return;
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const camera = sc.querySelector<HTMLElement>(".d3-camera");
    const devis = sc.querySelector<HTMLElement>(".d3-devis");
    const feuille = sc.querySelector<HTMLElement>(".d3-feuille");
    if (!camera || !devis || !feuille) return;
    const signe = sc.querySelector<HTMLElement>(".d3-signe");
    const cache = sc.querySelector<HTMLElement>(".d3-cache");
    const desc = sc.querySelector<HTMLElement>(".d3-desc");
    const facture = sc.querySelector<HTMLElement>(".d3-facture");

    const poser = () => {
      raf = 0;
      const b = r.getBoundingClientRect();
      const vh = window.innerHeight;
      // Récit : de l'arrivée du haut de la section en haut de l'écran jusqu'à sa fin.
      // Accueil : de l'entrée de la figure dans l'écran jusqu'à ce qu'elle en sorte par le haut.
      const p = apercu
        ? Math.min(1, Math.max(0, (vh - b.top) / (vh + b.height * 0.4)))
        : Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - vh)));
      const e = etat(p, apercu ? APERCU : CLES);
      const fh = feuille.offsetHeight;
      const fw = fh / 1.4146;
      const tx = (0.5 - e.fx) * fw * (e.s / K), ty = (0.5 - e.fy) * fh * (e.s / K);
      camera.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${(e.s / K).toFixed(4)}) rotateX(${e.rx.toFixed(2)}deg) rotateY(${e.ry.toFixed(2)}deg) rotateZ(${e.rz.toFixed(2)}deg)`;
      devis.style.transform = `translateZ(${(e.flip > 0 ? 2 + e.flip / 6 : 2).toFixed(1)}px) rotateY(${(-e.flip).toFixed(1)}deg)`;
      if (signe) signe.style.opacity = e.sig.toFixed(3);
      if (cache) cache.style.transform = `scaleY(${(1 - e.rev).toFixed(3)})`;
      if (desc) desc.style.opacity = e.desc.toFixed(3);
      if (facture) facture.style.opacity = e.flip > 1 ? "1" : "0";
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
        [camera, devis, signe, cache, desc, facture].forEach((el) => el?.removeAttribute("style"));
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
  }, [apercu]);

  const sizes = "(min-width: 900px) 1400px, 1px";
  const feuille = (classe: string, faces: React.ReactNode) => (
    <div className={`d3-feuille ${classe}`}>
      {faces}
      <div className="d3-dos" />
      <div className="d3-tranche d3-haut" />
      <div className="d3-tranche d3-bas" />
      <div className="d3-tranche d3-gauche" />
      <div className="d3-tranche d3-droite" />
    </div>
  );

  return (
    <div ref={racine} className={apercu ? "d3 d3-apercu" : "d3"}>
      <figure className="d3-figure" style={{ margin: 0 }}>
        <div ref={scene} className="d3-scene" role="img" aria-label={alt}>
          <div className="d3-camera">
            {!apercu && feuille("d3-facture", <img className="d3-recto" {...IMG("facture-payee")} sizes={sizes} width={900} height={1273} alt="" loading="lazy" decoding="async" />)}
            {feuille("d3-devis", (
              <div className="d3-recto">
                {!apercu && <img {...IMG("devis-envoye")} sizes={sizes} width={900} height={1273} alt="" loading="lazy" decoding="async" />}
                <img className="d3-signe" {...IMG("devis-signe")} sizes={sizes} width={900} height={1273} alt="" loading="lazy" decoding="async" />
                {!apercu && <span className="d3-cache" />}
              </div>
            ))}
          </div>
          {!apercu && (
            <div className="d3-desc ecran" aria-hidden="true">
              <img src="/da/devizly-description.webp" width={900} height={300} alt="" loading="lazy" decoding="async" />
            </div>
          )}
        </div>
        {legende && <figcaption className="t-legende" style={{ marginTop: 10 }}>{legende}</figcaption>}
      </figure>
      {children}
    </div>
  );
}
