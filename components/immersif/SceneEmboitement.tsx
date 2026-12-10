"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import FilmPilote, { type FilmPiloteHandle } from "./FilmPilote";
import { abonnerMode, modeCourant, progression, fenetre, tempsDe, amortir, type Mode, type Palier , RIEN } from "./moteur";

/* LA SCÈNE 2 BIS : « CONSTRUIT AUTOUR DE VOS RÈGLES » (DIRECTION_IMMERSIVE_NBHC.md §3).
   Le seul retour de F7 : son emboîtement (5 s), la pièce dorée au-dessus de
   son creux, puis emboîtée. Paliers : 0 s, « Votre logiciel. » ; 5,0 s,
   « Construit autour de vos règles. », avec le lien vers /sur-mesure.
   L'enveloppe (360 vh, CSS .emb) se glisse sous la fin de la feuille qui la
   précède (60 vh : la feuille monte et découvre le film collé) et sous le
   début de celle qui la suit (100 vh : la feuille suivante le recouvre). Le
   film est pleinement visible de p = 0,23 à 0,615 : il avance entre 0,30 et 0,52.
   Téléphone : le texte seul, aucune image générée (H2). Mouvement réduit : F7-1920-creux et -fin. */

const PALIERS: Palier[] = [[0.30, 0], [0.52, 5.0]];

type Props = {
  etat: string;
  nom: string;     // « Votre logiciel. »
  phrase: string;  // « Construit autour de vos règles. »
  texte: string;
  lien: { href: string; texte: string };
  description: string;
  altCreux: string;
  altFin: string;
  titreId: string;
};

const serveur = (): Mode | null => null;

export default function SceneEmboitement(p: Props) {
  const env = useRef<HTMLElement>(null);
  const film = useRef<FilmPiloteHandle>(null);
  const mode = useSyncExternalStore<Mode | null>(abonnerMode, modeCourant, serveur);
  const actif = mode === "immersif";

  useEffect(() => {
    const e = env.current;
    if (!e || !actif) return;
    const un = e.querySelector<HTMLElement>(".emb-un")!;
    const deux = e.querySelector<HTMLElement>(".emb-deux")!;
    const voile = e.querySelector<HTMLElement>(".emb-voile")!;
    const op = (el: HTMLElement, o: number) => {
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
      el.style.transform = `translate3d(0, ${(10 * (1 - o)).toFixed(1)}px, 0)`;
    };
    const poser = (q: number) => {
      film.current?.aller(tempsDe(q, PALIERS));
      const a = fenetre(q, 0.12, 0.46, 0.04), b = fenetre(q, 0.52, 1, 0.04);
      op(un, a); op(deux, b);
      voile.style.opacity = Math.max(a, b).toFixed(3);
    };
    let cible = progression(e), courant = cible, raf = 0, avant = 0;
    const pas = (ts: number) => {
      const dt = avant ? Math.min(0.1, (ts - avant) / 1000) : 1 / 60;
      avant = ts;
      courant = amortir(courant, cible, dt);
      poser(courant);
      if (courant !== cible) raf = requestAnimationFrame(pas);
      else { raf = 0; avant = 0; }
    };
    const demander = () => { cible = progression(e); if (!raf) raf = requestAnimationFrame(pas); };
    poser(courant);
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      [un, deux, voile].forEach((el) => el.removeAttribute("style"));
    };
  }, [actif]);

  return (
    <section ref={env} className="emb" aria-labelledby={p.titreId}>
      <div className="emb-colle">
        <figure className="emb-plateau" style={{ margin: 0 }}>
          <picture>
            <source media="(max-width: 899px)" srcSet={RIEN} width={1} height={1} />
            <img className="emb-affiche" src="/da/F7-1920-creux.webp" width={1920} height={1080} alt={p.altCreux} loading="lazy" decoding="async" />
          </picture>
          {actif && <FilmPilote ref={film} base="/da/F7-emboitement" actif={actif} affiches={[{ src: "/da/F7-1920-fin.webp", t: 5.0 }]} />}
          <figcaption className="sr-only">{p.description}</figcaption>
        </figure>
        <span className="emb-voile" aria-hidden="true" />
        <div className="emb-un">
          <p className="etat">{p.etat}</p>
          <h2 id={p.titreId} className="t-display emb-titre">{p.nom}</h2>
          <p className="t-chapeau emb-texte">{p.texte}</p>
        </div>
        <div className="emb-deux">
          <picture className="emb-fin-image">
            <source media="(max-width: 899px)" srcSet={RIEN} width={1} height={1} />
            <img src="/da/F7-1920-fin.webp" width={1920} height={1080} alt={p.altFin} loading="lazy" decoding="async" />
          </picture>
          <p className="t-display emb-titre emb-phrase">{p.phrase}</p>
          <p style={{ marginTop: 14 }}><a href={p.lien.href} className="lien-sec">{p.lien.texte}</a></p>
        </div>
      </div>
    </section>
  );
}
