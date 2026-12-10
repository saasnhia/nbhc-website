"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { apresChargement, economie } from "./moteur";

/* LA BRIQUE 1 : LE FILM PILOTÉ (passe 10, R1 ; DIRECTION_IMMERSIVE_NBHC.md §2, geste 1).
   Le temps du film suit la scène qui le porte : elle appelle `aller(t)` à
   chaque image, avec un temps déjà amorti et passé par ses paliers. Aucun
   play(), aucun lecteur, aucun bouton (R1 lève H13 pour ce film).
   - Deux sources (passe 11, encodages v12) : 1920 × 1080 dès que l'image
     rendue dépasse 1280 px de large (largeur × densité de pixels) ; 1280 × 720
     sinon, et quand le navigateur demande d'économiser les données (§7). À
     1440 × 900 en densité 1, c'est donc la 1920 : la 1280, agrandie pour
     couvrir la fenêtre puis par l'entrée dans l'écran, était floue.
   - La source n'est posée qu'après le chargement de la page (jamais avant le
     LCP), et seulement en mode immersif (`actif`).
   - En attendant la vidéo, une affiche par palier (`affiches`) : celle dont
     le temps est le plus proche est montrée. La première affiche, l'élément
     peint d'abord, est rendue par la scène (elle a sa version téléphone).
   - La vidéo prend la place des affiches quand elle montre l'image du temps
     demandé, en opacité seulement : aucun décalage.
   - Version téléphone et mouvement réduit : la scène ne monte pas la vidéo
     (`actif` faux) ; seules les affiches de ses paliers sont lues. */

export type FilmPiloteHandle = { aller: (t: number) => void };

type Props = {
  base: string; // « /da/atelier » → /da/atelier-1920.mp4 et /da/atelier-1280.mp4
  affiches: { src: string; t: number }[]; // les affiches des paliers suivants, avec leur temps
  actif: boolean;
};

const UNE_IMAGE = 1 / 24;

const FilmPilote = forwardRef<FilmPiloteHandle, Props>(function FilmPilote({ base, affiches, actif }, ref) {
  const video = useRef<HTMLVideoElement>(null);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const cible = useRef(0);
  const montre = useRef(false);
  const affichesPosees = useRef(false);

  /* L'affiche la plus proche du temps demandé ; aucune si c'est la première (celle de la scène). */
  const poserAffiche = (t: number) => {
    let i = -1, ecart = t; // écart à la première affiche, au temps 0
    affiches.forEach((a, j) => { const e = Math.abs(a.t - t); if (e < ecart) { ecart = e; i = j; } });
    images.current.forEach((im, j) => { if (im) im.style.opacity = j === i ? "1" : "0"; });
  };

  const chercher = () => {
    const v = video.current;
    if (!v || v.readyState < 1 || v.seeking) return;
    const t = Math.min(cible.current, Math.max(0, v.duration - UNE_IMAGE / 2));
    if (Math.abs(v.currentTime - t) > UNE_IMAGE / 2) v.currentTime = t;
  };

  useImperativeHandle(ref, () => ({
    aller(t: number) {
      cible.current = t;
      /* Les affiches des paliers suivants ne partent qu'au premier défilement. */
      if (t > 0 && !affichesPosees.current) {
        affichesPosees.current = true;
        images.current.forEach((im) => { if (im && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } });
      }
      if (!montre.current) poserAffiche(t);
      chercher();
    },
  }));

  useEffect(() => {
    const v = video.current;
    if (!v || !actif) return;
    const surCale = () => {
      if (v.readyState >= 2 && !v.seeking && Math.abs(v.currentTime - cible.current) <= UNE_IMAGE) {
        if (!montre.current) {
          montre.current = true;
          v.style.opacity = "1";
          // les affiches restent dessous : si la vidéo saute, on ne voit jamais le fond
        }
      }
      chercher(); // la cible a pu changer pendant la recherche
    };
    v.addEventListener("loadedmetadata", chercher);
    v.addEventListener("loadeddata", surCale);
    v.addEventListener("seeked", surCale);
    /* La source part après le LCP, et seulement quand la scène est à moins
       d'une hauteur d'écran : un film plus bas dans la page attend son tour. */
    let charge = false, pret = false, proche = false;
    const charger = () => {
      if (charge || !pret || !proche) return;
      charge = true;
      const large = window.innerWidth * (window.devicePixelRatio || 1) > 1280 && !economie();
      v.preload = "auto";
      v.src = `${base}-${large ? "1920" : "1280"}.mp4`;
      v.load();
    };
    const io = new IntersectionObserver(([e]) => { proche = e.isIntersecting; charger(); }, { rootMargin: "100% 0px 100% 0px" });
    io.observe(v.closest("section") ?? v);
    const annulerAttente = apresChargement(() => { pret = true; charger(); });
    const annuler = () => { annulerAttente(); io.disconnect(); };
    return () => {
      annuler();
      v.removeEventListener("loadedmetadata", chercher);
      v.removeEventListener("loadeddata", surCale);
      v.removeEventListener("seeked", surCale);
      v.removeAttribute("src");
      v.load();
      v.style.opacity = "0";
      montre.current = false;
    };
  }, [actif, base]);

  return (
    <>
      {affiches.map((a, i) => (
        <img key={a.src} ref={(el) => { images.current[i] = el; }} data-src={a.src} alt="" className="fp-affiche" decoding="async" style={{ opacity: 0 }} />
      ))}
      <video ref={video} className="fp-video" style={{ opacity: 0 }} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
    </>
  );
});

export default FilmPilote;
