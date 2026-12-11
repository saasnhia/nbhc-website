"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import FilmPilote, { type FilmPiloteHandle } from "./FilmPilote";
import FilOr from "./FilOr";
import PasserAnimation from "./PasserAnimation";
import { entreeEcran, boiteEcran, ECHELLE_MAX, type Coins } from "./entreeEcran";
import { abonnerMode, modeCourant, progression, segment, fenetre, doux, tempsDe, amortir, apresChargement, type Mode, type Palier, RIEN } from "./moteur";

/* LA SCÈNE 1 DE L'ACCUEIL : « L'ATELIER » (DIRECTION_IMMERSIVE_NBHC.md §3, scène 1).
   Le film atelier-1920.mp4 (immersif-v11) en plein écran, collé dans une
   enveloppe d'environ 450 vh ; la progression va de 0 en haut de page à 1 à
   la fin de l'entrée dans l'écran. Le tableau des parts de défilement est
   celui de la direction ; les paliers du film tombent sur les images clés.
   Les boîtes de l'écran viennent de immersif-v11\ecrans.json : aucune carte
   ne les recouvre.
   - Téléphone : les captures de la maquette (projet7-*), une carte par étape ;
     aucune vidéo ni image générée (H2 : ordinateur seulement ; la direction §5
     prévoyait des affiches portrait, retirées à la passe 10).
   - Mouvement réduit (§6) : la version fixe complète, avec l'image de chaque
     palier (atelier-1920-debut, -milieu, -devis, -fin). */

const PALIERS: Palier[] = [[0.10, 0], [0.16, 0.6], [0.26, 0.6], [0.40, 5.0], [0.52, 5.0], [0.64, 8.7], [0.74, 8.7], [0.82, 10.0]];

// immersif-v11\ecrans.json : les boîtes de l'écran à 8,7 s et 10,0 s, et ses coins sur la dernière image.
const BOITE_87 = { gauche: 20.8, haut: 20.6, droite: 80.6, bas: 84.4 };
const BOITE_10 = { gauche: 19.1, haut: 20.0, droite: 80.7, bas: 85.4 };
const COINS_FIN: Coins = [[19.09, 20.03], [80.67, 20.03], [80.67, 85.39], [19.19, 85.38]];
/* Passe 11 : l'image nette de la fin (immersif-v12\net\atelier-ecran-fin.json, boite_pct) :
   la dernière image de F5 redessinée en 2x et 3x, posée sur l'écran du film, marge de
   l'incrustation comprise. COINS_FIN garde son rôle pour l'agrandissement.
   Calage mesuré à 1440 (profils de l'écran, vidéo seule contre image seule) : l'image
   tombait 1 px à gauche ; +0,06 % en x. Le reste de l'écart est local (largeurs de
   texte du redessin à ±2 %), visible seulement pendant le fondu, qui se fait en mouvement. */
const BOITE_NET = { gauche: 19.09, haut: 19.92, droite: 80.79, bas: 85.5 };
const NET_SRCSET = "/da/atelier-ecran-fin-2x.webp 2560w, /da/atelier-ecran-fin-3x.webp 3840w";

export type TextesAtelier = {
  surtitre: string;
  titre: string;
  chapeau: string;
  cta: { href: string; texte: string };
  cta2?: { href: string; texte: string };
  note: string;
  cartes: { titre: string; texte: string; alt: string }[]; // la demande, la fiche, les prix
  fin: string[];       // « Il prépare. » « Vous validez. »
  finAlt: string;
  etapes: string[];    // le fil d'or
  legende: string;
  description: string; // le film, pour les lecteurs d'écran
  passer: string;
  ouvertureAlt: string;
  invente?: string;    // « Exemple inventé. », sous chaque gros plan du téléphone
  intro?: string;      // passe téléphone : ce que montrent les cartes, dit avant elles (la légende du décor y est cachée)
};

const serveur = (): Mode | null => null;

/* Les images des cartes, hors du mode immersif : au téléphone, un gros plan de
   la maquette ; sur ordinateur en mouvement réduit, l'image du palier.
   Passe téléphone (11/12/2026) : les captures projet7-* (780 px de large pour
   l'écran entier de la maquette) donnaient un texte de 6 à 8 px à 390, illisible
   (DA.md §5 : 11 px au moins). Les gros plans projet-tel-* sont les cartes de F5
   au téléphone (F5-916, 3,9 s, 7,9 s, 12,2 s et 14,9 s), rendues depuis la source
   du film et recadrées sur la carte blanche : le même écran redessiné, à 13 px
   environ à 390. La fiche est celle de la source corrigée (la valeur des étapes
   passait sous la pastille « cité », les citations étaient coupées ; F5-916.mp4
   est refait avec elle). La quatrième ne garde que le total, la relecture et
   l'envoi : le devis est déjà dans la troisième. */
const IMAGES = [
  { tel: "/da/projet-tel-message.webp", tw: 672, th: 736, ord: "/da/atelier-1920-debut.webp" },
  { tel: "/da/projet-tel-fiche.webp", tw: 672, th: 936, ord: "/da/atelier-1920-milieu.webp" },
  { tel: "/da/projet-tel-devis.webp", tw: 672, th: 760, ord: "/da/atelier-1920-devis.webp" },
  { tel: "/da/projet-tel-envoi.webp", tw: 672, th: 292, ord: "/da/atelier-1920-fin.webp" },
];

function ImageCarte({ i, alt, invente }: { i: number; alt: string; invente?: string }) {
  const m = IMAGES[i];
  return (
    <div className="at-carte-visuel">
      <picture className="at-carte-image">
        <source media="(max-width: 899px)" srcSet={m.tel} width={m.tw} height={m.th} />
        {/* La première carte est dans le premier écran du téléphone : c'est son LCP. */}
        <img src={m.ord} width={1920} height={1080} alt={alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
      </picture>
      {/* Au téléphone, la légende du décor (« Mise en scène… ») est cachée avec le décor :
          chaque gros plan dit lui-même que la demande est inventée (comme sur /sur-mesure). */}
      {invente && <p className="t-legende at-carte-invente">{invente}</p>}
    </div>
  );
}

export default function SceneAtelier({ t, vers, titreId = "accueil-titre", cartesTelephone = true }: { t: TextesAtelier; vers: string; titreId?: string; cartesTelephone?: boolean }) {
  const env = useRef<HTMLElement>(null);
  const film = useRef<FilmPiloteHandle>(null);
  const mode = useSyncExternalStore<Mode | null>(abonnerMode, modeCourant, serveur);
  const actif = mode === "immersif";

  useEffect(() => {
    const e = env.current;
    if (!e || !actif) return;
    const scene = e.querySelector<HTMLElement>(".at-colle")!;
    const plateau = e.querySelector<HTMLElement>(".at-plateau")!;
    const un = e.querySelector<HTMLElement>(".at-un")!;
    const cartes = [...e.querySelectorAll<HTMLElement>(".at-carte")];
    const legende = e.querySelector<HTMLElement>(".at-legende")!;
    const voileG = e.querySelector<HTMLElement>(".at-voile-gauche")!;
    const voileH = e.querySelector<HTMLElement>(".at-voile-haut")!;
    const papier = e.querySelector<HTMLElement>(".at-papier")!;
    const fil = e.querySelector<HTMLElement>(".fil")!;
    const bas = e.querySelector<HTMLElement>(".passer-bas");
    const net = e.querySelector<HTMLImageElement>(".at-ecran-net");

    let l = 0, h = 0;
    const mesurer = () => {
      l = scene.clientWidth; h = scene.clientHeight;
      const b87 = boiteEcran(l, h, BOITE_87), b10 = boiteEcran(l, h, BOITE_10);
      scene.style.setProperty("--b87-haut", `${b87.y1.toFixed(0)}px`);
      scene.style.setProperty("--b87-bas", `${(h - b87.y2).toFixed(0)}px`);
      scene.style.setProperty("--b10-haut", `${b10.y1.toFixed(0)}px`);
      if (net) {
        const bn = boiteEcran(l, h, BOITE_NET);
        net.style.left = `${bn.x1.toFixed(2)}px`;
        net.style.top = `${bn.y1.toFixed(2)}px`;
        net.style.width = `${(bn.x2 - bn.x1).toFixed(2)}px`;
        net.style.height = `${(bn.y2 - bn.y1).toFixed(2)}px`;
        // la taille qu'elle atteint à la fin de l'agrandissement : le navigateur choisit la 2x ou la 3x
        net.sizes = `${Math.ceil((bn.x2 - bn.x1) * ECHELLE_MAX)}px`;
      }
    };

    const opacite = (el: HTMLElement, o: number, dy = 0) => {
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
      el.style.transform = dy ? `translate3d(0, ${dy.toFixed(1)}px, 0)` : "";
    };

    const poser = (p: number) => {
      film.current?.aller(tempsDe(p, PALIERS));
      const sortieUn = doux(segment(p, 0.09, 0.135));
      opacite(un, 1 - sortieUn, -28 * sortieUn);
      scene.toggleAttribute("data-respire", p < 0.10);
      const o = [fenetre(p, 0.16, 0.26), fenetre(p, 0.40, 0.52), fenetre(p, 0.64, 0.74), fenetre(p, 0.82, 0.90)];
      cartes.forEach((c, i) => opacite(c, o[i], 10 * (1 - o[i])));
      opacite(legende, fenetre(p, 0, 0.26));
      voileG.style.opacity = Math.max(1 - sortieUn, fenetre(p, 0.16, 0.52)).toFixed(3); // continu des cartes 1 à 2 (relecture du mouvement : il s'éteignait entre les deux)
      voileH.style.opacity = Math.max(o[2], o[3]).toFixed(3);
      const of = fenetre(p, 0.12, 0.88);
      fil.style.opacity = of.toFixed(3);
      fil.style.setProperty("--fil", segment(p, 0.16, 0.82).toFixed(4));
      fil.setAttribute("data-etape", String(p < 0.33 ? 0 : p < 0.58 ? 1 : p < 0.78 ? 2 : 3));
      const z = doux(segment(p, 0.90, 0.96)); // posé à 0,96, puis tenu : la feuille ne monte qu'après (relecture du mouvement)
      const en = entreeEcran(l, h, COINS_FIN, z, 64); // 64 : la barre de navigation
      plateau.style.transformOrigin = en.origine;
      plateau.style.transform = z > 0 ? en.transform : "";
      if (net) net.style.opacity = doux(segment(p, 0.92, 0.95)).toFixed(3); // au milieu de l'agrandissement, quand il va le plus vite
      papier.style.opacity = "0"; // aucun voile : l'écran reste net, la feuille suivante monte dessus (juges t2 : « délavé »)
      if (bas) opacite(bas, 1 - z); // opacite() cache aussi (visibility) : invisible, il n'est plus cliquable sur l'écran
    };

    let cible = progression(e, 1), courant = cible, raf = 0, avant = 0;
    const pas = (ts: number) => {
      const dt = avant ? Math.min(0.1, (ts - avant) / 1000) : 1 / 60;
      avant = ts;
      courant = amortir(courant, cible, dt);
      poser(courant);
      if (courant !== cible) raf = requestAnimationFrame(pas);
      else { raf = 0; avant = 0; }
    };
    const demander = () => { cible = progression(e, 1); if (!raf) raf = requestAnimationFrame(pas); };
    const redimensionner = () => { mesurer(); poser(courant); demander(); };
    mesurer();
    poser(courant);
    /* L'image nette part avec le film : après le LCP (moteur.apresChargement), décodée avant d'être montrée. */
    const annulerNet = apresChargement(() => { if (net && !net.srcset) { net.srcset = NET_SRCSET; net.decode?.().catch(() => {}); } });
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", redimensionner);
    return () => {
      cancelAnimationFrame(raf);
      annulerNet();
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", redimensionner);
      [net, un, legende, voileG, voileH, papier, fil, plateau, ...cartes, bas].forEach((el) => el?.removeAttribute("style"));
      scene.removeAttribute("data-respire");
    };
  }, [actif]);

  /* Au téléphone, le seul mouvement : l'entrée de chaque carte, en opacité et
     12 px de montée, une fois (§5). Les cartes déjà à l'écran ne sont pas cachées. */
  useEffect(() => {
    const e = env.current;
    if (!e || mode !== "telephone" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cartes = [...e.querySelectorAll<HTMLElement>(".at-carte")].filter((c) => c.getBoundingClientRect().top > window.innerHeight);
    cartes.forEach((c) => c.setAttribute("data-attente", ""));
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.removeAttribute("data-attente"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -10% 0px" });
    cartes.forEach((c) => io.observe(c));
    return () => { io.disconnect(); cartes.forEach((c) => c.removeAttribute("data-attente")); };
  }, [mode]);

  return (
    <section ref={env} className={cartesTelephone ? "atelier" : "atelier at-sans-cartes-tel"} aria-labelledby={titreId}>
      <PasserAnimation vers={vers} texte={t.passer} position="haut" />
      <div className="at-colle" data-respire="">
        <div className="at-ouverture">
          <figure className="at-plateau" style={{ margin: 0 }}>
            <div className="at-respire">
              <picture>
                <source media="(max-width: 899px)" srcSet={RIEN} width={1} height={1} />
                <img className="at-affiche" src="/da/atelier-1920-debut.webp" width={1920} height={1080} alt={t.ouvertureAlt} loading="eager" fetchPriority="high" decoding="async" />
              </picture>
              {actif && (
                <FilmPilote
                  ref={film}
                  base="/da/atelier"
                  actif={actif}
                  affiches={[
                    { src: "/da/atelier-1920-milieu.webp", t: 5.0 },
                    { src: "/da/atelier-1920-devis.webp", t: 8.7 },
                    { src: "/da/atelier-1920-fin.webp", t: 10.0 },
                  ]}
                />
              )}
              {actif && <img className="at-ecran-net" alt="" width={2560} height={1530} decoding="async" style={{ opacity: 0 }} />}
            </div>
            <figcaption className="sr-only">{t.description}</figcaption>
          </figure>
          <span className="at-voile-gauche" aria-hidden="true" />
          <span className="at-voile-haut" aria-hidden="true" />
          <div className="at-un">
            <p className="surtitre">{t.surtitre}</p>
            <h1 id={titreId} className="t-display at-titre">{t.titre}</h1>
            <p className="t-chapeau at-chapeau">{t.chapeau}</p>
            <div className="at-boutons">
              <a href={t.cta.href} target="_blank" rel="noopener noreferrer" className="bouton">{t.cta.texte}</a>
              {t.cta2 && (t.cta2.href.startsWith("#")
                ? <a href={t.cta2.href} className="lien-sec">{t.cta2.texte}</a>
                : <a href={t.cta2.href} target="_blank" rel="noopener noreferrer" className="lien-sec">{t.cta2.texte}</a>)}
            </div>
            <p className="t-legende at-note">{t.note}</p>
            <span className="at-invite" aria-hidden="true" />
          </div>
        </div>
        <p className="t-legende at-legende">{t.legende}</p>
        <FilOr etapes={t.etapes} />
        {t.intro && <p className="etat at-intro">{t.intro}</p>}
        <ol className="at-cartes">
          {t.cartes.map((c, i) => (
            <li key={c.titre} className={`at-carte at-carte-${i + 1}`}>
              <div className="at-carte-texte">
                <p className="at-carte-n" aria-hidden="true">{i + 1} / 4</p>
                <h2 className="at-carte-titre">{c.titre}</h2>
                <p className="at-carte-corps">{c.texte}</p>
              </div>
              <ImageCarte i={i} alt={c.alt} invente={t.invente} />
            </li>
          ))}
          <li className="at-carte at-carte-4">
            <div className="at-carte-texte">
              <p className="at-carte-n" aria-hidden="true">4 / 4</p>
              <h2 className="at-carte-titre">{t.fin.map((l, i) => <span key={l} className="at-ligne">{l}{i < t.fin.length - 1 ? " " : ""}</span>)}</h2>
            </div>
            <ImageCarte i={3} alt={t.finAlt} invente={t.invente} />
          </li>
        </ol>
        <span className="at-papier" aria-hidden="true" />
        <PasserAnimation vers={vers} texte={t.passer} position="bas" />
      </div>
    </section>
  );
}
