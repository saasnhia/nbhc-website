/* LE MOTEUR DES SCÈNES IMMERSIVES (passe 10, R1 ; DIRECTION_IMMERSIVE_NBHC.md §2).
   Partagé par les sept briques de ce dossier. Aucune bibliothèque : une
   progression lue sur le défilement natif (ni lissé, ni détourné), un amorti
   exponentiel, et des transformations et opacités posées par un seul rAF.

   Les trois modes, les mêmes que le CSS (globals.css, « LES SCÈNES IMMERSIVES ») :
   - immersif : ordinateur (900 px et plus), mouvement permis, 600 px de haut et plus ;
   - fixe : ordinateur en mouvement réduit, ou écran trop bas ; la version fixe
     complète, les mêmes scènes dans l'ordre de lecture ;
   - telephone : moins de 900 px ; aucune vidéo pilotée. */

export const MEDIA_IMMERSIF = "(min-width: 900px) and (prefers-reduced-motion: no-preference) and (min-height: 600px)";
export const MEDIA_TELEPHONE = "(max-width: 899px)";

export type Mode = "immersif" | "fixe" | "telephone";

export function modeCourant(): Mode {
  if (window.matchMedia(MEDIA_IMMERSIF).matches) return "immersif";
  if (window.matchMedia(MEDIA_TELEPHONE).matches) return "telephone";
  return "fixe";
}

/* À brancher sur useSyncExternalStore : le mode suit la fenêtre et la
   préférence de mouvement, sans setState dans un effet. */
export function abonnerMode(rappel: () => void) {
  const mqs = [MEDIA_IMMERSIF, MEDIA_TELEPHONE].map((m) => window.matchMedia(m));
  mqs.forEach((m) => m.addEventListener("change", rappel));
  return () => mqs.forEach((m) => m.removeEventListener("change", rappel));
}

export const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const doux = (t: number) => t * t * (3 - 2 * t);

/* La part d'un segment [a, b] parcourue à la progression p, de 0 à 1. */
export const segment = (p: number, a: number, b: number) => borne((p - a) / Math.max(1e-6, b - a));

/* L'opacité d'un élément présent entre a et b, avec un fondu de f à chaque bord.
   a ≤ 0 : présent dès le début ; b ≥ 1 : jusqu'à la fin. */
export function fenetre(p: number, a: number, b: number, f = 0.02) {
  const entree = a <= 0 ? 1 : segment(p, a - f, a);
  const sortie = b >= 1 ? 1 : 1 - segment(p, b, b + f);
  return doux(Math.min(entree, sortie));
}

/* La progression d'une enveloppe collée : 0 quand son haut touche le haut de
   la fenêtre, 1 quand son bas touche le bas de la fenêtre. */
/* `reserve` : la part de l'enveloppe, en hauteurs d'écran, gardée à la fin,
   pendant laquelle la scène reste figée (la feuille suivante monte dessus). */
export function progression(enveloppe: HTMLElement, reserve = 0) {
  const b = enveloppe.getBoundingClientRect();
  return borne(-b.top / Math.max(1, b.height - window.innerHeight * (1 + reserve)));
}

/* L'amorti : la valeur suivie rattrape la cible en ~0,6 s (95 %), comme un
   `scrub` de 0,6 s. Rend la nouvelle valeur ; `fini` quand l'écart est négligeable. */
export const AMORTI = 0.2;
export function amortir(courant: number, cible: number, dt: number) {
  const k = 1 - Math.exp(-dt / AMORTI);
  const v = courant + (cible - courant) * k;
  return Math.abs(cible - v) < 0.0004 ? cible : v;
}
