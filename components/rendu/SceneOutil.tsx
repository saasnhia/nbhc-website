"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import PasserAnimation from "@/components/immersif/PasserAnimation";
import { abonnerMode, modeCourant, progression, segment, fenetre, doux, amortir, type Mode } from "@/components/immersif/moteur";
import { PieceDevis, PieceEnvoi, PieceFiche, PieceMessage } from "./PiecesOutil";
import { NEUTRE, couchee, melange, ombrageDe, projeter, transformDe, type Pose } from "./pose";

/* LA SCÈNE DE L'ACCUEIL : « L'ATELIER » DEVIENT LA MAQUETTE DE L'OUTIL, EN VOLUME
   (passe 12, R5 ; §2.B du prompt). Le film du bureau sort ; les quatre pièces
   de F5, redessinées en HTML, sont posées dans l'espace.
   - Ce que le client doit en retenir : « une demande écrite comme on parle
     devient un devis à mes prix ; je relis et j'envoie ».
   - Premier écran, à l'arrêt : le texte à gauche ; à droite, le message
     devant, la fiche et le devis derrière, le fil d'or qui les relie.
   - Au défilement, quatre paliers (la demande, la fiche, le devis, l'envoi).
     À chaque palier, la pièce lue est de face, échelle 1, sans rotation
     (pose NEUTRE) ; le mouvement se fait entre les paliers. Ce qui se remplit
     (surlignages, champs, lignes, validation) part au passage d'un seuil, en
     transition CSS (transform et opacity).
   - La course : 300 vh, soit 150 vh pour les quatre paliers (moins de 0,5
     hauteur d'écran par palier) et 50 vh tenus à la fin, pendant que la feuille
     du projet en cours monte. Le défilement reste natif ; un seul rAF, amorti.
   - Téléphone : les quatre pièces à plat, l'une sous l'autre, à leur état
     final, chacune sous son titre. Mouvement réduit : la même chose, en deux
     colonnes sur ordinateur. Sans script : l'état du premier écran, puis les
     cartes (le CSS du mode immersif laisse tout lisible). */

export type TextesOutil = {
  surtitre: string;
  titre: string;
  chapeau: string;
  cta: { href: string; texte: string };
  cta2?: { href: string; texte: string };
  note: string;
  cartes: { titre: string; texte: string }[]; // la demande, la fiche, les prix
  fin: string[];       // « L'outil prépare. » « Vous validez. »
  legende: string;
  description: string; // les pièces, pour les lecteurs d'écran
  passer: string;
  invente: string;     // « Exemple inventé. », sous chaque pièce à plat
};

type Nom = "message" | "fiche" | "devis" | "envoi";
const NOMS: Nom[] = ["message", "fiche", "devis", "envoi"];
type Cle = { p: number; pose: Pose };

/* Les poses. Au repos, les pièces sont couchées sur une table, l'une derrière
   l'autre (le message devant, puis la fiche, le devis, l'envoi), reliées par
   le fil d'or. À son palier, une pièce se lève face au lecteur (NEUTRE), puis
   se recouche à sa place pendant que la suivante se lève : la plus proche
   descend vite, la suivante monte ensuite, pour qu'elles ne se croisent pas. */
const TABLE: Record<Nom, [number, number]> = { message: [-0.17, 0.6], fiche: [0, 0], devis: [0.17, -0.6], envoi: [0.34, -1.2] };
const C = (n: Nom, o = 1) => couchee(TABLE[n][0], TABLE[n][1], o);

const CLES: Record<Nom, Cle[]> = {
  message: [{ p: 0.06, pose: C("message") }, { p: 0.14, pose: NEUTRE }, { p: 0.30, pose: NEUTRE }, { p: 0.35, pose: C("message") }, { p: 0.39, pose: C("message", 0) }],
  fiche: [{ p: 0.06, pose: C("fiche") }, { p: 0.11, pose: C("fiche", 0) }, { p: 0.31, pose: C("fiche", 0) }, { p: 0.33, pose: C("fiche") }, { p: 0.40, pose: NEUTRE }, { p: 0.56, pose: NEUTRE }, { p: 0.61, pose: C("fiche") }, { p: 0.65, pose: C("fiche", 0) }],
  devis: [{ p: 0.06, pose: C("devis") }, { p: 0.11, pose: C("devis", 0) }, { p: 0.57, pose: C("devis", 0) }, { p: 0.59, pose: C("devis") }, { p: 0.66, pose: NEUTRE }, { p: 0.80, pose: NEUTRE }, { p: 0.85, pose: C("devis") }, { p: 0.89, pose: C("devis", 0) }],
  envoi: [{ p: 0.06, pose: C("envoi", 0) }, { p: 0.81, pose: C("envoi", 0) }, { p: 0.83, pose: C("envoi") }, { p: 0.90, pose: NEUTRE }],
};

function poseA(cles: Cle[], p: number): Pose {
  if (p <= cles[0].p) return cles[0].pose;
  for (let i = 1; i < cles.length; i++) {
    if (p <= cles[i].p) return melange(cles[i - 1].pose, cles[i].pose, doux(segment(p, cles[i - 1].p, cles[i].p)));
  }
  return cles[cles.length - 1].pose;
}

/* Les seuils de ce qui se remplit. Au repos, la fiche et le devis sont pleins
   (la demande devient un devis, sans défiler) ; ils se vident pendant qu'ils
   sont cachés, puis se remplissent à leur palier. */
const SEUILS: Record<string, (p: number) => boolean> = {
  ...Object.fromEntries([0, 1, 2, 3, 4].map((k) => [`surl-${k}`, (p: number) => p >= 0.12 + 0.025 * k])),
  ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`champ-${i}`, (p: number) => p < 0.10 || p >= 0.36 + 0.02 * i])),
  circuit: (p) => p < 0.10 || p >= 0.60,
  ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`ligne-${i}`, (p: number) => p < 0.10 || p >= 0.64 + 0.015 * i])),
  total: (p) => p < 0.10 || p >= 0.72,
  relu: (p) => p >= 0.87,
  envoye: (p) => p >= 0.90,
  pdf: (p) => p >= 0.93,
};

/* Le fil d'or : des segments droits, posés par transformation seule. Qui relie quoi, et quand. */
type Lien = { de: [Nom, string]; vers: [Nom, string]; quand: (p: number) => number };
const LIENS: Lien[] = [
  // au repos, sur la table : la demande, la fiche, le devis
  { de: ["message", "haut"], vers: ["fiche", "bas"], quand: (p) => 1 - segment(p, 0.02, 0.06) },
  { de: ["fiche", "haut"], vers: ["devis", "bas"], quand: (p) => 1 - segment(p, 0.02, 0.06) },
  // à chaque passage de main, la pièce qui se couche vers celle qui se lève (un fil, pas un faisceau :
  // la planche jugée trouvait les cinq fils croisés sur le message illisibles)
  { de: ["message", "haut"], vers: ["fiche", "bas"], quand: (p) => fenetre(p, 0.33, 0.37, 0.02) },
  { de: ["fiche", "haut"], vers: ["devis", "bas"], quand: (p) => fenetre(p, 0.59, 0.63, 0.02) },
  { de: ["devis", "haut"], vers: ["envoi", "bas"], quand: (p) => fenetre(p, 0.83, 0.87, 0.02) },
];
const NB_FILS = 5;

type Ancre = { u: number; v: number; ud: number };

export default function SceneOutil({ t, vers, titreId = "accueil-titre", cartesTelephone = true }: { t: TextesOutil; vers: string; titreId?: string; cartesTelephone?: boolean }) {
  const env = useRef<HTMLElement>(null);
  const mode = useSyncExternalStore<Mode | null>(abonnerMode, modeCourant, () => null);
  const actif = mode === "immersif";

  useEffect(() => {
    const e = env.current;
    if (!e || !actif) return;
    const plan = e.querySelector<HTMLElement>(".ro-plan")!;
    const un = e.querySelector<HTMLElement>(".at-un")!;
    const cartes = [...e.querySelectorAll<HTMLElement>(".at-carte")];
    const bas = e.querySelector<HTMLElement>(".passer-bas");
    const pieces = Object.fromEntries(NOMS.map((n) => [n, plan.querySelector<HTMLElement>(`[data-piece="${n}"]`)!])) as Record<Nom, HTMLElement>;
    const ombrages = Object.fromEntries(NOMS.map((n) => [n, pieces[n].querySelector<HTMLElement>(":scope > .ro-ombrage")!])) as Record<Nom, HTMLElement>;
    const pas = [...plan.querySelectorAll<HTMLElement>("[data-pas]")];
    const fils = [...e.querySelectorAll<HTMLElement>(".ro-fil")];
    const bouts = [...e.querySelectorAll<HTMLElement>(".ro-fil-bout")];

    /* Les ancres du fil : en px depuis le centre de chaque pièce, mesurées hors transformation. */
    let ancres: Record<string, Ancre> = {};
    let cx = 0, cy = 0, lp = 0;
    const decalage = (el: HTMLElement, piece: HTMLElement) => {
      let x = 0, y = 0, n: HTMLElement | null = el;
      while (n && n !== piece) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
      return { x, y };
    };
    const mesurer = () => {
      lp = pieces.message.offsetWidth;
      cx = plan.clientWidth / 2; cy = plan.clientHeight / 2;
      ancres = {};
      NOMS.forEach((n) => {
        const pc = pieces[n], w = pc.offsetWidth, h = pc.offsetHeight;
        pc.querySelectorAll<HTMLElement>("[data-passage]").forEach((s) => {
          const mots = s.querySelectorAll<HTMLElement>(".ro-mot");
          const f = mots[mots.length - 1]; const d = decalage(f, pc);
          const u = d.x + f.offsetWidth + 4 - w / 2;
          ancres[`${n}:passage-${s.dataset.passage}`] = { u, ud: u, v: d.y + f.offsetHeight / 2 - h / 2 };
        });
        pc.querySelectorAll<HTMLElement>("[data-ancre]").forEach((a) => {
          const d = decalage(a, pc);
          // en arrivée, le bord gauche ; au départ, le bord droit
          ancres[`${n}:${a.dataset.ancre}`] = { u: -w / 2 + 2, ud: w / 2 - 2, v: d.y + Math.min(a.offsetHeight / 2, 16) - h / 2 };
        });
        ancres[`${n}:haut`] = { u: 0, ud: 0, v: -h / 2 + 2 };
        ancres[`${n}:bas`] = { u: 0, ud: 0, v: h / 2 - 2 };
      });
    };

    const opacite = (el: HTMLElement, o: number, dy = 0) => {
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
      el.style.transform = dy ? `translate3d(0, ${dy.toFixed(1)}px, 0)` : "";
    };

    const etats = new Map<HTMLElement, boolean>();
    let ordre = "";
    const poser = (p: number) => {
      const poses = {} as Record<Nom, Pose>;
      NOMS.forEach((n) => {
        const ps = (poses[n] = poseA(CLES[n], p));
        const el = pieces[n];
        el.style.transform = transformDe(ps, lp);
        el.style.opacity = ps.o.toFixed(3);
        el.style.visibility = ps.o < 0.01 ? "hidden" : "visible";
        ombrages[n].style.opacity = ombrageDe(ps).toFixed(3);
      });
      // la plus proche passe devant
      const o = [...NOMS].sort((a, b) => poses[a].z - poses[b].z).join(",");
      if (o !== ordre) { ordre = o; o.split(",").forEach((n, i) => { pieces[n as Nom].style.zIndex = String(i + 1); }); }
      // ce qui se remplit
      pas.forEach((el) => {
        const on = SEUILS[el.dataset.pas!]?.(p) ?? true;
        if (etats.get(el) !== on) { etats.set(el, on); el.toggleAttribute("data-off", !on); }
      });
      // le fil d'or
      let k = 0;
      for (const l of LIENS) {
        const q = l.quand(p);
        if (q <= 0.005 || k >= NB_FILS) continue;
        const a = ancres[`${l.de[0]}:${l.de[1]}`], b = ancres[`${l.vers[0]}:${l.vers[1]}`];
        if (!a || !b) continue;
        const qa = Math.min(poses[l.de[0]].o, 1), qb = Math.min(poses[l.vers[0]].o, 1);
        const [x1, y1] = projeter(poses[l.de[0]], a.ud, a.v, lp);
        const [x2, y2] = projeter(poses[l.vers[0]], b.u, b.v, lp);
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
        const f = fils[k], bt = bouts[k];
        f.style.transform = `translate3d(${(cx + x1).toFixed(1)}px, ${(cy + y1).toFixed(1)}px, 0) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${len.toFixed(1)})`;
        bt.style.transform = `translate3d(${(cx + x2 - 4).toFixed(1)}px, ${(cy + y2 - 4).toFixed(1)}px, 0)`;
        const op = (q * Math.min(qa, qb)).toFixed(3);
        f.style.opacity = op; bt.style.opacity = op;
        k++;
      }
      for (; k < NB_FILS; k++) { fils[k].style.opacity = "0"; bouts[k].style.opacity = "0"; }
      // le texte
      const sortieUn = doux(segment(p, 0.05, 0.11));
      opacite(un, 1 - sortieUn, -28 * sortieUn);
      // les titres se relaient sans trou : l'un sort pendant que la pièce change, l'autre entre aussitôt
      const oc = [fenetre(p, 0.13, 0.342, 0.008), fenetre(p, 0.358, 0.602, 0.008), fenetre(p, 0.618, 0.842, 0.008), fenetre(p, 0.858, 1, 0.008)];
      cartes.forEach((c, i) => opacite(c, oc[i], 10 * (1 - oc[i])));
      if (bas) opacite(bas, 1 - segment(p, 0.97, 1));
    };

    let cible = progression(e, 0.5), courant = cible, raf = 0, avant = 0;
    const pas_ = (ts: number) => {
      const dt = avant ? Math.min(0.1, (ts - avant) / 1000) : 1 / 60;
      avant = ts;
      courant = amortir(courant, cible, dt);
      poser(courant);
      if (courant !== cible) raf = requestAnimationFrame(pas_);
      else { raf = 0; avant = 0; }
    };
    const demander = () => { cible = progression(e, 0.5); if (!raf) raf = requestAnimationFrame(pas_); };
    const redimensionner = () => { mesurer(); poser(courant); demander(); };
    /* will-change à l'entrée de la scène, retiré à sa sortie (§2.A). */
    const io = new IntersectionObserver(([x]) => {
      NOMS.forEach((n) => { pieces[n].style.willChange = x.isIntersecting ? "transform, opacity" : ""; });
    });
    io.observe(e);
    const polices = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready ?? Promise.resolve();
    mesurer(); poser(courant);
    polices.then(() => { mesurer(); poser(courant); }); // les ancres bougent quand Fraunces et Geist arrivent
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", redimensionner);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", redimensionner);
      [un, ...cartes, bas, ...fils, ...bouts].forEach((el) => el?.removeAttribute("style"));
      NOMS.forEach((n) => { pieces[n].style.cssText = REPOS_STYLE[n]; ombrages[n].removeAttribute("style"); });
      pas.forEach((el) => el.removeAttribute("data-off"));
    };
  }, [actif]);

  /* Au téléphone, le seul mouvement : l'entrée de chaque carte, en opacité et
     12 px de montée, une fois. Les cartes déjà à l'écran ne sont pas cachées. */
  useEffect(() => {
    const e = env.current;
    if (!e || mode !== "telephone" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cartes = [...e.querySelectorAll<HTMLElement>(".at-carte")].filter((c) => c.getBoundingClientRect().top > window.innerHeight);
    cartes.forEach((c) => c.setAttribute("data-attente", ""));
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.removeAttribute("data-attente"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -10% 0px" });
    cartes.forEach((c) => io.observe(c));
    return () => { io.disconnect(); cartes.forEach((c) => c.removeAttribute("data-attente")); };
  }, [mode]);

  const plates = [<PieceMessage key="m" />, <PieceFiche key="f" />, <PieceDevis key="d" />, <PieceEnvoi key="e" />];

  return (
    <section ref={env} className={cartesTelephone ? "atelier ro-atelier" : "atelier ro-atelier at-sans-cartes-tel"} aria-labelledby={titreId}>
      <PasserAnimation vers={vers} texte={t.passer} position="haut" />
      <div className="at-colle">
        <div className="ro-haut">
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
        </div>

        {/* La scène en volume (ordinateur, mouvement permis). Les pièces sont du HTML ; pour les lecteurs d'écran, la description. */}
        <figure className="ro-scene" style={{ margin: 0 }}>
          <div className="ro-plan" aria-hidden="true">
            <PieceMessage className="ro-p" data-piece="message" style={STYLES.message} />
            <PieceFiche className="ro-p" data-piece="fiche" style={STYLES.fiche} />
            <PieceDevis className="ro-p" data-piece="devis" style={STYLES.devis} />
            <PieceEnvoi className="ro-p" data-piece="envoi" style={STYLES.envoi} />
          </div>
          <div className="ro-fils" aria-hidden="true">
            {Array.from({ length: NB_FILS }, (_, i) => <span key={i} className="ro-fil" />)}
            {Array.from({ length: NB_FILS }, (_, i) => <span key={i} className="ro-fil-bout" />)}
          </div>
          <figcaption className="sr-only">{t.description}</figcaption>
        </figure>
        </div>

        <p className="t-legende ro-legende">{t.legende}</p>
        <ol className="at-cartes">
          {t.cartes.map((c, i) => (
            <li key={c.titre} className={`at-carte at-carte-${i + 1}`}>
              <div className="at-carte-texte">
                <p className="at-carte-n" aria-hidden="true">{i + 1} / 4</p>
                <h2 className="at-carte-titre">{c.titre}</h2>
                <p className="at-carte-corps">{c.texte}</p>
              </div>
              <div className="at-carte-visuel" aria-hidden="true">
                {plates[i]}
                <p className="t-legende at-carte-invente">{t.invente}</p>
              </div>
            </li>
          ))}
          <li className="at-carte at-carte-4">
            <div className="at-carte-texte">
              <p className="at-carte-n" aria-hidden="true">4 / 4</p>
              <h2 className="at-carte-titre">{t.fin.map((l, i) => <span key={l} className="at-ligne">{l}{i < t.fin.length - 1 ? " " : ""}</span>)}</h2>
            </div>
            <div className="at-carte-visuel" aria-hidden="true">
              {plates[3]}
              <p className="t-legende at-carte-invente">{t.invente}</p>
            </div>
          </li>
        </ol>
        <PasserAnimation vers={vers} texte={t.passer} position="bas" />
      </div>
    </section>
  );
}

/* La pose de repos, écrite dans le HTML servi : le premier écran est juste avant tout script. */
const REPOS = Object.fromEntries(NOMS.map((n) => [n, CLES[n][0].pose])) as Record<Nom, Pose>;
const ORDRE_REPOS: Record<Nom, number> = { message: 4, fiche: 3, devis: 2, envoi: 1 };
const STYLES = Object.fromEntries(NOMS.map((n) => [n, {
  transform: transformDe(REPOS[n]), opacity: REPOS[n].o, visibility: REPOS[n].o < 0.01 ? "hidden" : "visible", zIndex: ORDRE_REPOS[n],
} as React.CSSProperties])) as Record<Nom, React.CSSProperties>;
const REPOS_STYLE = Object.fromEntries(NOMS.map((n) => [n,
  `transform: ${transformDe(REPOS[n])}; opacity: ${REPOS[n].o}; visibility: ${REPOS[n].o < 0.01 ? "hidden" : "visible"}; z-index: ${ORDRE_REPOS[n]};`,
])) as Record<Nom, string>;
