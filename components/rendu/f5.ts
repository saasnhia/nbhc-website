/* LES DONNÉES DE F5, LA MAQUETTE DE L'OUTIL DE DEVIS DE L'AGENCE (passe 12, R5).
   Recopiées de outil-stage\telephone\f5\f5.py (MSG, SURL, FICHE, LIGNES, TOTAL,
   et les textes des panneaux) : mêmes textes, mêmes données inventées, même
   ordre, rien d'ajouté. La destination est l'Écosse : aucun lieu du pays de
   l'agence réelle (H9). Les pièces restent en français, dans les deux langues
   du site : c'est la maquette de l'outil d'une agence française (la légende le
   dit en anglais).
   Typographie : les espaces fines insécables de typo() (f5.py) sont écrites ici. */

export type Morceau = { texte: string; passage?: number };

/* Les cinq passages utiles du message, dans l'ordre où ils se surlignent. */
export const PASSAGES = [
  "Nous sommes deux adultes",
  "fin mars ou en avril 2027",
  "pour 10 jours sur place",
  "Édimbourg, les Highlands et l’île de Mull",
  "hôtels de charme",
] as const;

const PARAGRAPHES = [
  "Bonjour,",
  "Nous sommes deux adultes, mon mari et moi, jeunes retraités, et nous rêvons de l’Écosse depuis longtemps. Nous pensons partir fin mars ou en avril 2027, pour 10 jours sur place.",
  "Nous aimerions voir Édimbourg, les Highlands et l’île de Mull, en dormant dans des hôtels de charme plutôt que dans de grandes chaînes.",
  "Pourriez-vous nous faire une proposition ?",
  "Claire",
];

/* Chaque paragraphe découpé en morceaux : le texte courant, et les passages utiles. */
export const MESSAGE: Morceau[][] = PARAGRAPHES.map((p) => {
  const reperes = PASSAGES.map((s, k) => ({ k, i: p.indexOf(s), s })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i);
  const out: Morceau[] = [];
  let pos = 0;
  for (const r of reperes) {
    if (r.i > pos) out.push({ texte: p.slice(pos, r.i) });
    out.push({ texte: r.s, passage: r.k });
    pos = r.i + r.s.length;
  }
  if (pos < p.length) out.push({ texte: p.slice(pos) });
  return out;
});

export const ENTETE = {
  initiale: "C",
  nom: "Claire D.",
  adresse: "claire.d@example.com",
  heure: "Aujourd’hui, 9 h 14",
  objet: "Voyage en Écosse au printemps",
};

export const FICHE = {
  titre: "Fiche de demande",
  sous: "remplie depuis le message",
  cite: "cité",
  vide: "vide",
  champs: [
    { nom: "Voyageurs", valeur: "2 adultes", citation: "« Nous sommes deux adultes »", passage: 0 },
    { nom: "Période", valeur: "Fin mars ou avril 2027", citation: "« fin mars ou en avril 2027 »", passage: 1 },
    { nom: "Durée", valeur: "10 jours sur place", citation: "« pour 10 jours sur place »", passage: 2 },
    { nom: "Étapes", valeur: "Édimbourg · Highlands · île de Mull", citation: "« Édimbourg, les Highlands et l’île de Mull »", passage: 3 },
    { nom: "Hébergement", valeur: "Hôtels de charme", citation: "« en dormant dans des hôtels de charme »", passage: 4 },
    { nom: "Budget", valeur: "Non précisé", citation: "Le client ne l’a pas dit : le champ reste vide.", passage: -1 },
  ],
};

export const DEVIS = {
  titre: "Proposition et devis",
  sous: "avec vos circuits et votre grille",
  circuitTete: "Parmi vos circuits",
  circuit: "Édimbourg, Highlands et île de Mull · 10 jours",
  criteres: ["Durée", "Étapes", "Période", "Hébergement"],
  grille: "grille",
  lignes: [
    { libelle: "Hôtels de charme · 9 nuits, chambre double", prix: "1 485 €" },
    { libelle: "Voiture de location · 10 jours", prix: "520 €" },
    { libelle: "Ferry pour l’île de Mull · aller-retour", prix: "196 €" },
    { libelle: "Journée guidée dans les Highlands", prix: "190 €" },
    { libelle: "Frais de dossier", prix: "60 €" },
  ],
  total: { libelle: "Total pour 2 personnes, hors vols", prix: "2 451 €" },
};

export const ENVOI = {
  relu: "Relu par le conseiller",
  envoyer: "Envoyer la proposition",
  envoyee: "Proposition envoyée",
  pdf: "PDF",
  pdfTitre: "Proposition — Écosse, 10 jours",
  pdfSous: "envoyée à Claire D. avec le devis détaillé",
};
