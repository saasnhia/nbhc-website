"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/* LE FILM DU HÉROS DE L'ACCUEIL (H11, H13, H14).
   Trois cas, décidés par le média, jamais par un réglage :
   - « defilement » : ordinateur (900 px et plus), mouvement permis, écran assez
     haut (SEUIL_HAUTEUR). Le héros reste collé le temps d'une hauteur d'écran
     (CSS : .heros, .heros-colle) et le film F6d avance avec le défilement
     (H14). Aucun lecteur, aucun bouton, aucun play() : la vidéo ne bouge que
     quand la page défile, et le défilement n'est ni lissé ni détourné.
     currentTime = progression × (durée − 1/24), avec un amorti d'environ
     0,5 s (une boucle requestAnimationFrame qui ne tourne que tant que
     l'image n'a pas rejoint la position).
   - « film » : ordinateur en mouvement réduit, ou écran trop bas pour coller
     le héros : F6, comme avant (H13) : lecture seule, muette, en boucle, pause
     invisible au clic et au clavier.
   - « affiche » : téléphone (moins de 900 px) : l'affiche de F6, aucune vidéo
     chargée (réponse du fondateur du 10/12/2026, question 7 de la passe 7c).
   L'affiche est l'élément peint d'abord : <picture> choisit F6d ou F6 par le
   même média que le CSS, avant tout JavaScript. La source vidéo n'est posée
   qu'après le chargement de la page. L'affiche reste jusqu'à ce que la vidéo
   montre l'image de la position courante ; la vidéo prend alors sa place, en
   opacité seulement (aucun décalage). */

/* Même valeur que dans app/globals.css (.heros, .heros-colle) : à changer ensemble. */
export const MEDIA_DEFILEMENT = "(min-width: 900px) and (prefers-reduced-motion: no-preference) and (min-height: 600px)";
const MEDIA_ORDINATEUR = "(min-width: 900px)";
const AMORTI = 0.17; // constante de temps (s) : l'image rejoint la position à 95 % en 0,5 s

type Mode = "defilement" | "film" | "affiche";
type Props = { descriptionF6: string; descriptionF6d: string; pause: string; lire: string };

const quelMode = (): Mode =>
  window.matchMedia(MEDIA_DEFILEMENT).matches ? "defilement" : window.matchMedia(MEDIA_ORDINATEUR).matches ? "film" : "affiche";

/* Le mode, lu dans le média et suivi à chaque changement (largeur, hauteur,
   mouvement réduit) ; côté serveur : inconnu (null). */
const abonner = (signaler: () => void) => {
  const listes = [MEDIA_DEFILEMENT, MEDIA_ORDINATEUR].map((m) => window.matchMedia(m));
  listes.forEach((l) => l.addEventListener("change", signaler));
  return () => listes.forEach((l) => l.removeEventListener("change", signaler));
};

const apresChargement = (f: () => void) => {
  if (document.readyState === "complete") { const id = window.setTimeout(f, 0); return () => window.clearTimeout(id); }
  window.addEventListener("load", f, { once: true });
  return () => window.removeEventListener("load", f);
};

export default function HerosFilm({ descriptionF6, descriptionF6d, pause, lire }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const cadre = useRef<HTMLDivElement>(null);
  const arretVoulu = useRef(false);
  const mode = useSyncExternalStore<Mode | null>(abonner, quelMode, () => null);
  const [visible, setVisible] = useState(false);
  const [joue, setJoue] = useState(false);
  const [fin, setFin] = useState(false);

  useEffect(() => {
    const v = video.current;
    const c = cadre.current;
    if (!v || !c || !mode || mode === "affiche") return;
    /* En quittant un mode : plus de source, l'affiche revient. */
    const vider = () => {
      v.pause();
      v.removeAttribute("src");
      v.load();
      v.style.transition = "";
      setVisible(false);
      setFin(false);
    };

    if (mode === "film") {
      /* F6 comme avant (H13) : la source à l'approche, après le chargement. */
      let pret = false;
      let aVue = false;
      const lancer = () => {
        if (!v.getAttribute("src")) { v.loop = true; v.setAttribute("src", "/da/F6-169.mp4"); v.load(); }
        if (!arretVoulu.current) v.play().catch(() => {});
      };
      const io = new IntersectionObserver(([e]) => {
        aVue = e.isIntersecting;
        if (aVue) { if (pret) lancer(); } else v.pause();
      }, { rootMargin: "0px 0px 160px 0px" });
      io.observe(c);
      let minuteur = 0;
      const annuler = apresChargement(() => { minuteur = window.setTimeout(() => { pret = true; if (aVue) lancer(); }, 1500); });
      const surLecture = () => { setJoue(true); setVisible(true); };
      const surPause = () => setJoue(false);
      v.addEventListener("playing", surLecture);
      v.addEventListener("pause", surPause);
      return () => {
        annuler();
        window.clearTimeout(minuteur);
        io.disconnect();
        v.removeEventListener("playing", surLecture);
        v.removeEventListener("pause", surPause);
        vider();
      };
    }

    /* mode === "defilement" (H14) */
    const enveloppe = c.closest<HTMLElement>(".heros");
    const colle = c.closest<HTMLElement>(".heros-colle");
    if (!enveloppe || !colle) return vider;
    const progression = () => {
      const r = enveloppe.getBoundingClientRect();
      const haut = parseFloat(getComputedStyle(colle).top) || 0;
      const course = r.height - colle.offsetHeight;
      return course > 0 ? Math.min(1, Math.max(0, (haut - r.top) / course)) : 0;
    };
    /* Page ouverte déjà défilée (retour, ancre) : la dernière image en
       attendant la vidéo, si on est plus près de la fin que du début. */
    const premier = requestAnimationFrame(() => { if (progression() >= 0.5 && v.readyState < 2) setFin(true); });

    let cible = progression();
    let courant = -1;
    let raf = 0;
    let avant = 0;
    const temps = (p: number) => p * Math.max(0, v.duration - 1 / 24);
    const pas = (t: number) => {
      const dt = avant ? Math.min(0.1, (t - avant) / 1000) : 1 / 60;
      avant = t;
      courant = courant < 0 ? cible : courant + (cible - courant) * (1 - Math.exp(-dt / AMORTI));
      if (Math.abs(cible - courant) < 0.0005) courant = cible;
      if (v.readyState >= 1 && !v.seeking) {
        const t2 = temps(courant);
        if (Math.abs(v.currentTime - t2) > 0.5 / 24) v.currentTime = t2;
      }
      if (courant !== cible || v.seeking) raf = requestAnimationFrame(pas);
      else { raf = 0; avant = 0; }
    };
    const demander = () => {
      cible = progression();
      if (!raf) raf = requestAnimationFrame(pas);
    };
    const surPret = () => { courant = -1; demander(); };
    /* La vidéo remplace l'affiche quand elle montre l'image de la position
       courante : après une recherche, ou dès ses premières données si la
       position est déjà la bonne (haut de page). */
    /* On compare à l'image en cours (courant), pas à la cible : pendant un
       défilement continu, l'image en cours suit la cible avec l'amorti, et
       l'affiche ne doit pas rester figée en attendant que le défilement s'arrête. */
    const surCale = () => {
      const pos = courant < 0 ? cible : courant;
      if (v.readyState >= 2 && !v.seeking && Math.abs(v.currentTime - temps(pos)) <= 1 / 24) {
        /* Ailleurs qu'en haut de l'enveloppe, l'affiche montrée (début ou fin)
           n'est pas l'image de la position : un fondu de 200 ms superposait
           deux images différentes. Le fondu est alors ramené à 120 ms. */
        if (pos > 0.02) v.style.transition = "opacity 120ms ease-out";
        setVisible(true);
      }
    };
    v.loop = false;
    v.addEventListener("loadedmetadata", surPret);
    v.addEventListener("seeked", surCale);
    v.addEventListener("loadeddata", surCale);
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    const annuler = apresChargement(() => {
      v.preload = "auto";
      v.setAttribute("src", "/da/F6d-169.mp4");
      v.load();
    });
    return () => {
      annuler();
      cancelAnimationFrame(premier);
      cancelAnimationFrame(raf);
      v.removeEventListener("loadedmetadata", surPret);
      v.removeEventListener("seeked", surCale);
      v.removeEventListener("loadeddata", surCale);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      vider();
    };
  }, [mode]);

  const basculer = () => {
    const v = video.current;
    if (!v) return;
    if (joue) { arretVoulu.current = true; v.pause(); }
    else {
      arretVoulu.current = false;
      if (!v.getAttribute("src")) { v.loop = true; v.setAttribute("src", "/da/F6-169.mp4"); v.load(); }
      v.play().catch(() => {});
    }
  };

  return (
    <div ref={cadre} className="film">
      <picture>
        <source media={MEDIA_DEFILEMENT} srcSet="/da/F6d-169.webp" />
        <img src="/da/F6-169.webp" alt="" className="film-affiche" loading="eager" fetchPriority="high" decoding="async" />
      </picture>
      {fin && !visible && <img src="/da/F6d-169-fin.webp" alt="" className="film-affiche" decoding="async" />}
      <video
        ref={video}
        className="film-video"
        style={{ opacity: visible ? 1 : 0 }}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="sr-only">{mode === "defilement" ? descriptionF6d : descriptionF6}</span>
      {/* La pause invisible de H13, pour F6 seulement : F6d ne bouge qu'avec le défilement. */}
      {mode === "film" && <button type="button" className="film-toucher" onClick={basculer} aria-label={joue ? pause : lire} />}
    </div>
  );
}
