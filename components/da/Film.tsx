"use client";

import { useEffect, useRef, useState } from "react";

/* UN FILM DU SITE.
   - Pas de lecteur visible (H13, 08/12/2026, demande écrite du fondateur) :
     aucun bouton dessiné sur ni sous le film. Tous les films se jouent seuls,
     muets, en boucle, dans la page, y compris en mouvement réduit et avec
     l'économiseur de données : c'est la décision du fondateur (sur un Windows
     aux animations désactivées, `prefers-reduced-motion` vaut `reduce`, et les
     films restaient sur leur affiche).
   - Rien ne se charge avant l'approche : seule l'affiche (WebP) est dans la
     page ; la source vidéo est posée quand la page est chargée et que le film
     arrive à proximité. Hors écran, le film s'arrête. L'affiche reste
     l'élément peint d'abord (LCP) ; `eager` la charge tout de suite quand elle
     est l'élément le plus grand (héros, pages métier).
   - La pause reste, invisible (WCAG 2.2.2, niveau A, animation de plus de
     5 s) : un clic ou un toucher sur le film le met en pause ou le relance.
     Au clavier, un bouton transparent couvre le film ; il ne se voit qu'au
     focus clavier (un contour, `:focus-visible`). Un film mis en pause par la
     personne ne repart pas seul quand il revient à l'écran.
   - Aucune mention d'IA dans les légendes ni dans les films (08/12/2026) ; la
     provenance C2PA reste dans les fichiers (H2).
   - Le texte incrusté : les démonstrations par métier
     `exemple-*` (H12 : les cartes de l'exemple sont le sujet du film, le même
     texte est dans la description lue par les lecteurs d'écran et, sur les
     pages métier, en liste HTML), F1 et F5 (des écrans redessinés de Devizly
     et de la maquette de l'outil de l'agence). F6 (H11) n'est plus servi depuis la passe 10.
   - `son` (servait à F4, retiré du site à la passe 11 par R3, « Anonyme partout » ; plus aucun film ne l'emploie) : la lecture
     automatique reste muette, parce que les navigateurs bloquent le son sans
     geste. Le son passe par un bouton texte dans la légende HTML, sous le
     film, en dehors de l'image : « Écouter avec le son » reprend le film au
     début, avec le son, sans boucle ; « Couper le son » le rend muet ; à la
     fin, le film repart muet en boucle et le bouton revient. Avec `son`, le
     composant rend aussi la légende (`legende`), pour y placer ce bouton.
   - `vertical` : 9:16 sous 900 px (cadrage pensé pour le téléphone), 16:9 au-delà. */
type Props = {
  nom: "F1" | "F2" | "F5" | `exemple-${string}`;
  description: string;
  pause: string;
  lire: string;
  vertical?: boolean;
  eager?: boolean;
  son?: { activer: string; couper: string; legende: string };
};

export default function Film({ nom, description, pause, lire, vertical = true, eager = false, son }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const cadre = useRef<HTMLDivElement>(null);
  const arretVoulu = useRef(false);
  const [joue, setJoue] = useState(false);
  const [visible, setVisible] = useState(false);
  const [sonActif, setSonActif] = useState(false);

  const source = () => {
    const telephone = vertical && window.matchMedia("(max-width: 899px)").matches;
    return `/da/${nom}-${telephone ? "916" : "169"}.mp4`;
  };

  useEffect(() => {
    const v = video.current;
    const c = cadre.current;
    if (!v || !c) return;
    const telephone = vertical && window.matchMedia("(max-width: 899px)").matches;
    const src = `/da/${nom}-${telephone ? "916" : "169"}.mp4`;

    /* Aucune vidéo ne se charge avant que la page soit chargée et l'affiche
       peinte : l'affiche reste l'élément le plus grand, et le film ne retarde
       rien (LCP). Ensuite seulement, la vidéo suit l'approche de l'écran. */
    let pret = false;
    let aVue = false;
    const lancer = () => {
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
    /* Fin d'une lecture avec le son (seul cas sans boucle) : retour au muet. */
    const surFin = () => {
      v.muted = true;
      v.loop = true;
      setSonActif(false);
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    v.addEventListener("playing", surLecture);
    v.addEventListener("pause", surPause);
    v.addEventListener("ended", surFin);
    return () => {
      window.clearTimeout(minuteur);
      window.removeEventListener("load", armer);
      io.disconnect();
      v.removeEventListener("playing", surLecture);
      v.removeEventListener("pause", surPause);
      v.removeEventListener("ended", surFin);
    };
  }, [nom, vertical]);

  const basculerSon = () => {
    const v = video.current;
    if (!v) return;
    if (sonActif) {
      v.muted = true;
      v.loop = true;
      setSonActif(false);
      return;
    }
    if (!v.getAttribute("src")) { v.setAttribute("src", source()); v.load(); }
    arretVoulu.current = false;
    v.loop = false;
    v.muted = false;
    v.currentTime = 0;
    setSonActif(true);
    v.play().catch(() => {
      /* Lecture refusée : on revient à l'état muet, sans rien prétendre. */
      v.muted = true;
      v.loop = true;
      setSonActif(false);
    });
  };

  const basculer = () => {
    const v = video.current;
    if (!v) return;
    if (joue) {
      arretVoulu.current = true;
      v.pause();
    } else {
      arretVoulu.current = false;
      if (!v.getAttribute("src")) { v.setAttribute("src", source()); v.load(); }
      v.play().catch(() => {});
    }
  };

  const film = (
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
      {/* La pause, invisible : toute la surface du film ; un contour au focus clavier seulement. */}
      <button type="button" className="film-toucher" onClick={basculer} aria-label={joue ? pause : lire} />
    </div>
  );

  if (!son) return film;
  return (
    <>
      {film}
      <figcaption className="t-legende" style={{ marginTop: 10 }}>
        {son.legende}{" "}
        <button type="button" className="film-son-texte" onClick={basculerSon} aria-pressed={sonActif}>
          {sonActif ? son.couper : son.activer}
        </button>
      </figcaption>
    </>
  );
}
