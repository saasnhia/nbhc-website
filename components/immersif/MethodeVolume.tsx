"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { abonnerMode, modeCourant, progression, segment, doux, type Mode } from "./moteur";

/* LA SCÈNE 4 : LA MÉTHODE, « QUATRE ÉTAPES. À CHACUNE, UN DOCUMENT. »
   (DIRECTION_IMMERSIVE_NBHC.md §3, scène 4 ; geste 6, les documents en volume).
   Quatre feuilles en CSS 3D se posent l'une après l'autre sur le bureau,
   légèrement décalées ; chacune porte son numéro, son titre et son document.
   La deuxième (le périmètre et le prix, l'argument de confiance) se redresse
   face au lecteur un temps de plus avant de se reposer.
   Séquence collée d'environ 300 vh ; transform et opacity seulement.
   Téléphone et mouvement réduit : les quatre feuilles à plat, dans l'ordre. */

type Feuille = { n: string; titre: string; enMain: string; doc: string };

// Quand chaque feuille arrive (part de la séquence), et sa place posée sur le bureau.
// La première est déjà posée quand la scène se colle : le bureau n'entre jamais vide.
const ARRIVEES = [-0.2, 0.18, 0.58, 0.76];
const POSES = [
  { x: -27, y: -3, rz: -4 },
  { x: -9, y: 2, rz: 2.5 },
  { x: 9, y: -2, rz: -1.5 },
  { x: 27, y: 3, rz: 3.5 },
];
const DUREE = 0.14; // la descente d'une feuille
const COUCHE = 36;  // l'inclinaison du bureau vu de face (rotateX, degrés)

const serveur = (): Mode | null => null;

export default function MethodeVolume({ feuilles, etiquette, children, apres }: { feuilles: Feuille[]; etiquette: string; children?: React.ReactNode; apres?: React.ReactNode }) {
  const env = useRef<HTMLDivElement>(null);
  const mode = useSyncExternalStore<Mode | null>(abonnerMode, modeCourant, serveur);

  useEffect(() => {
    const e = env.current;
    if (!e || mode !== "immersif") return;
    const fs = [...e.querySelectorAll<HTMLElement>(".mv-feuille")];
    let raf = 0;
    const poser = () => {
      raf = 0;
      const p = progression(e);
      // La feuille 2 se redresse entre 0,36 et 0,54, puis se repose.
      const leve = doux(segment(p, 0.36, 0.42)) * (1 - doux(segment(p, 0.50, 0.56)));
      fs.forEach((f, i) => {
        const a = doux(segment(p, ARRIVEES[i], ARRIVEES[i] + DUREE));
        const pose = POSES[i];
        const l = i === 1 ? leve : 0;
        const y = -(1 - a) * 24 + pose.y * (1 - l); // elles descendent d'au-dessus : aucune ne passe sur le pied
        const x = pose.x * (1 - l);
        const rx = COUCHE * (1 - l) + 18 * (1 - a);
        const rz = pose.rz * (1 - l) + (1 - a) * (i % 2 ? 8 : -8);
        const s = 1 + 0.18 * l;
        f.style.opacity = Math.min(1, a * 1.6).toFixed(3);
        f.style.visibility = a < 0.005 ? "hidden" : "visible";
        f.style.zIndex = String(i === 1 && l > 0.01 ? 10 : i + 1);
        f.style.transform = `translate3d(${x.toFixed(2)}vw, ${y.toFixed(2)}vh, ${(i * 2 + l * 120).toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${s.toFixed(4)})`;
        f.style.setProperty("--ombre", (0.4 + 0.6 * a).toFixed(3));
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
      fs.forEach((f) => f.removeAttribute("style"));
    };
  }, [mode]);

  return (
    <div ref={env} className="mv">
      <div className="mv-colle">
        <div className="conteneur mv-tete">{children}</div>
        <ol className="mv-bureau" aria-label={etiquette}>
          {feuilles.map((f, i) => (
            <li key={f.titre} className={`mv-feuille${i === 1 ? " mv-feuille-prix" : ""}`}>
              <p className="mv-n">{f.n}</p>
              <h3 className="mv-titre">{f.titre}</h3>
              <p className="mv-enmain">{f.enMain}</p>
              <p className="mv-doc">{f.doc}</p>
            </li>
          ))}
        </ol>
        <div className="conteneur mv-pied">{apres}</div>
      </div>
    </div>
  );
}
