/* LA BRIQUE 7 : « PASSER L'ANIMATION » (DIRECTION_IMMERSIVE_NBHC.md §3, scène 1).
   Deux liens vers la scène suivante : l'un en tête de la scène, visible
   seulement au focus clavier (comme le lien d'évitement) ; l'autre, discret,
   au bas de la scène collée. Hors du mode immersif, ils n'ont pas lieu d'être
   (la page se lit d'un trait) : le CSS les retire. */

export default function PasserAnimation({ vers, texte, position }: { vers: string; texte: string; position: "haut" | "bas" }) {
  return <a href={`#${vers}`} className={`passer passer-${position}`}>{texte}</a>;
}
