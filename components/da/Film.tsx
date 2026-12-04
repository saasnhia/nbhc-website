"use client";

import { useEffect, useRef, useState } from "react";

/* UN FILM DU SITE.
   - Rien ne se charge avant l'approche : seule l'affiche (WebP) est dans la
     page ; la source vidéo est posée quand le film arrive à un demi-écran.
   - Muet, en boucle, lecture dans la page, bouton pause visible et atteignable
     au clavier (WCAG 2.2.2). Hors écran, le film s'arrête.
   - Mouvement réduit ou économiseur de données : pas de lecture automatique,
     l'affiche reste et le bouton propose « Lire ».
   - Aucun texte n'est incrusté dans les films : la légende est en HTML, à côté.
     Une exception, F4 (Vlogyz) : ses sous-titres sont incrustés, parce que pour
     un produit de sous-titres ils sont le sujet du film. Depuis le 04/12/2026,
     F4 est un extrait d'un vrai montage fait avec l'IA (pas par Vlogyz), sans
     visage ni voix ; sa légende HTML le dit.
   - `vertical` : 9:16 sous 900 px (cadrage pensé pour le téléphone), 16:9 au-delà. */
type Props = {
  nom: "F1" | "F2" | "F4" | "F5";
  description: string;
  pause: string;
  lire: string;
  vertical?: boolean;
  eager?: boolean;
};

type NavigatorEco = Navigator & { connection?: { saveData?: boolean } };

export default function Film({ nom, description, pause, lire, vertical = true, eager = false }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const cadre = useRef<HTMLDivElement>(null);
  const arretVoulu = useRef(false);
  const [joue, setJoue] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const v = video.current;
    const c = cadre.current;
    if (!v || !c) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const eco = (navigator as NavigatorEco).connection?.saveData === true;
    const sobre = reduit || eco;
    if (sobre) arretVoulu.current = true;
    const telephone = vertical && window.matchMedia("(max-width: 899px)").matches;
    const src = `/da/${nom}-${telephone ? "916" : "169"}.mp4`;

    /* Aucune vidéo ne se charge avant que la page soit chargée et l'affiche
       peinte : l'affiche reste l'élément le plus grand, et le film ne retarde
       rien (LCP). Ensuite seulement, la vidéo suit l'approche de l'écran. */
    let pret = false;
    let aVue = false;
    const lancer = () => {
      if (sobre && !v.getAttribute("src")) return;
      if (!v.getAttribute("src")) { v.setAttribute("src", src); v.load(); }
      if (!arretVoulu.current) v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([e]) => {
        aVue = e.isIntersecting;
        if (e.isIntersecting) { if (pret) lancer(); }
        else v.pause();
      },
      { rootMargin: "0px 0px 160px 0px" }
    );
    io.observe(c);
    let minuteur = 0;
    const armer = () => { minuteur = window.setTimeout(() => { pret = true; if (aVue) lancer(); }, 1500); };
    if (document.readyState === "complete") armer();
    else window.addEventListener("load", armer, { once: true });
    const surLecture = () => { setJoue(true); setVisible(true); };
    const surPause = () => setJoue(false);
    v.addEventListener("playing", surLecture);
    v.addEventListener("pause", surPause);
    return () => {
      window.clearTimeout(minuteur);
      window.removeEventListener("load", armer);
      io.disconnect();
      v.removeEventListener("playing", surLecture);
      v.removeEventListener("pause", surPause);
    };
  }, [nom, vertical]);

  const basculer = () => {
    const v = video.current;
    if (!v) return;
    if (joue) {
      arretVoulu.current = true;
      v.pause();
    } else {
      arretVoulu.current = false;
      if (!v.getAttribute("src")) {
        const telephone = vertical && window.matchMedia("(max-width: 899px)").matches;
        v.setAttribute("src", `/da/${nom}-${telephone ? "916" : "169"}.mp4`);
        v.load();
      }
      v.play().catch(() => {});
    }
  };

  return (
    <div ref={cadre} className={`film ${vertical ? "film-vertical" : ""}`}>
      <picture>
        {vertical && <source media="(max-width: 899px)" srcSet={`/da/${nom}-916.webp`} />}
        <img
          src={`/da/${nom}-169.webp`}
          alt=""
          className="film-affiche"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
        />
      </picture>
      <video
        ref={video}
        className="film-video"
        style={{ opacity: visible ? 1 : 0 }}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="sr-only">{description}</span>
      <button type="button" className="film-bouton" onClick={basculer} aria-label={joue ? pause : lire}>
        {joue ? (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11a.5.5 0 0 0 .77.42l8.5-5.5a.5.5 0 0 0 0-.84l-8.5-5.5A.5.5 0 0 0 3 1.5Z" fill="currentColor" /></svg>
        )}
      </button>
    </div>
  );
}
