import type { ClePages, Feuille } from "./Pages3D";

/* LE PROJET DE L'AGENCE EN VOLUME (H4, 03/12/2026), au stade de prototype.
   Storyboard : PIPELINE_3D.md §4. Matière : captures du banc de démonstration
   aux données inventées (« Agence Horizon (exemple inventé) »), refaites à 2x
   (viewport 600 px, deviceScaleFactor 2), une feuille par étape. Jamais la
   vraie démonstration, ni une de ses données. */

const F = (nom: string): Feuille => ({
  src: `/da/3d/agence-${nom}-1184.webp`,
  srcSet: `/da/3d/agence-${nom}-600.webp 600w, /da/3d/agence-${nom}-1184.webp 1184w`,
  w: 1184,
  h: 1540,
});

export const MAIL = F("mail");
export const FORMULAIRE = F("formulaire");
export const VOYAGEURS = F("voyageurs");
export const MANQUE = F("manque");

/* Passe 7 (08/12/2026) : les vues de la maquette de l'outil tel qu'il est visé
   (site7\LISEZMOI.md §4), à la place des captures du banc de démonstration.
   780 px de large, hauteurs différentes : la scène prend la plus haute, et les
   plus courtes sont complétées par leur propre fond (#F4F2EE), sans déformation. */
const P = (nom: string, h: number): Feuille => ({ src: `/da/projet7-${nom}.webp`, w: 780, h, fond: "#F4F2EE" });
export const P_MESSAGE = P("message", 510);
export const P_FICHE = P("fiche", 612);
export const P_DEVIS = P("devis", 664);
export const P_ENVOI = P("envoi", 664);

// Points visés sur chaque feuille (fractions), relevés sur les captures.
const VISEES = {
  mail: { fx: 0.5, fy: 0.3 },          // les passages surlignés
  formulaire: { fx: 0.5, fy: 0.36 },   // un champ et sa phrase source
  voyageurs: { fx: 0.5, fy: 0.84 },    // le montant vide (« — ») et sa note
  manque: { fx: 0.5, fy: 0.2 },        // « il manque trois valeurs de votre grille »
  message: { fx: 0.5, fy: 0.42 },      // les passages surlignés du message
  fiche: { fx: 0.5, fy: 0.45 },        // une valeur « citée » et sa phrase
  devis: { fx: 0.5, fy: 0.52 },        // les lignes marquées « grille »
  envoi: { fx: 0.55, fy: 0.84 },       // « Relu par le conseiller », la proposition envoyée
};
type Visee = keyof typeof VISEES;

const face = { rx: 0, ry: 0, rz: 0, s: 1, fx: 0.5, fy: 0.5 };

/* Une étape par feuille : de face, puis gros plan sur ce qui compte (1,4 : la
   largeur de la feuille tient dans le cadre) ; entre deux étapes, la feuille
   glisse de trois quarts et se tourne.
   À la fin, la dernière se pose de dessus, comme un brouillon à relire. */
export function clesProjet(visees: Visee[]): ClePages[] {
  const n = visees.length, c: ClePages[] = [];
  c.push({ ...face, p: 0, page: 0, rx: 8, ry: 24, rz: 1.5, s: 0.9 });
  visees.forEach((v, i) => {
    const a = i / n, l = 1 / n;
    if (i > 0) c.push({ ...face, p: a, page: i - 0.5, rx: 6, ry: i % 2 ? -36 : 30, rz: i % 2 ? -1.5 : 1.5, s: 0.88 });
    c.push({ ...face, p: a + l * 0.28, page: i });
    c.push({ ...face, ...VISEES[v], p: a + l * 0.62, page: i, s: 1.4 });
    if (i === n - 1) c.push({ ...face, ...VISEES[v], p: a + l * 0.8, page: i, s: 1.4 });
  });
  c.push({ ...face, p: 1, page: n - 1, rx: 50, rz: -6, s: 0.84 });
  return c;
}
