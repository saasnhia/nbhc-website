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
     Une exception, F4 (Vlogyz) : ses sous-titres mot à mot sont incrustés,
     parce que pour un produit de sous-titres ils sont le sujet du film.
     Depuis le 07/12/2026 (H10 réécrite), F4 est la vidéo d'introduction du
     guide, en version site, montée avec Claude (pas par Vlogyz) : le fondateur,
     face caméra dans une rue de Tokyo, pas détouré, jamais sur le fond de sa
     pièce. 16:9 seulement. Sa légende HTML le dit.
   - F6 (H11, 07/12/2026) : le film du héros de l'accueil, généré par Higgsfield,
     abstrait (une pièce dorée, un bloc blanc), sans texte. 16:9 seulement. Sa
     légende dit qu'il est généré par une IA ; sa provenance C2PA suit H2.
     Une autre exception, les démonstrations par métier `exemple-*` (H12,
     07/12/2026) : un décor généré par Higgsfield et, par-dessus, un panneau
     mis en page (« Exemple », trois étapes, la validation, « Exemple illustré ·
     décor généré par IA »). Les étapes sont le sujet du film ; le même texte
     est dans la description lue par les lecteurs d'écran et, sur les pages
     métier, en liste HTML. 9:16 sous 900 px, 16:9 au-delà ; un fichier par
     langue (`exemple-<métier>` en français, `…-en` en anglais).
   - `son` (F4 seulement) : la lecture automatique reste muette et en boucle,
     parce que les navigateurs bloquent le son sans geste. Le son ne part que
     sur un geste : « Activer le son » reprend le film au début, avec le son,
     sans boucle ; à la fin, le film repart muet en boucle (en mode sobre, il
     s'arrête) et le bouton revient à « Activer le son ». En mode sobre, « Lire »
     lance le film au début avec le son, puisque c'est un geste.
   - `vertical` : 9:16 sous 900 px (cadrage pensé pour le téléphone), 16:9 au-delà. */
type Props = {
  nom: "F1" | "F2" | "F4" | "F5" | "F6" | `exemple-${string}`;
  description: string;
  pause: string;
  lire: string;
  vertical?: boolean;
  eager?: boolean;
  son?: { activer: string; couper: string };
};

type NavigatorEco = Navigator & { connection?: { saveData?: boolean } };

export default function Film({ nom, description, pause, lire, vertical = true, eager = false, son }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const cadre = useRef<HTMLDivElement>(null);
  const arretVoulu = useRef(false);
  const sobreRef = useRef(false);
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
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const eco = (navigator as NavigatorEco).connection?.saveData === true;
    const sobre = reduit || eco;
    sobreRef.current = sobre;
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
    /* Fin d'une lecture avec le son (seul cas sans boucle) : retour au muet. */
    const surFin = () => {
      v.muted = true;
      v.loop = true;
      setSonActif(false);
      v.currentTime = 0;
      if (sobre) arretVoulu.current = true;
      else v.play().catch(() => {});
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

  const avecSon = () => {
    const v = video.current;
    if (!v) return;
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

  const basculerSon = () => {
    const v = video.current;
    if (!v) return;
    if (sonActif) {
      v.muted = true;
      v.loop = true;
      setSonActif(false);
    } else {
      avecSon();
    }
  };

  const basculer = () => {
    const v = video.current;
    if (!v) return;
    if (joue) {
      arretVoulu.current = true;
      v.pause();
    } else if (son && sobreRef.current && !sonActif) {
      avecSon();
    } else {
      arretVoulu.current = false;
      if (!v.getAttribute("src")) { v.setAttribute("src", source()); v.load(); }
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
      {son && (
        <button
          type="button"
          className="film-bouton film-bouton-son"
          onClick={basculerSon}
          aria-pressed={sonActif}
          aria-label={sonActif ? son.couper : son.activer}
        >
          {sonActif ? (
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor" /><path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor" /><path d="M10.5 6l4 4M14.5 6l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
          )}
        </button>
      )}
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
