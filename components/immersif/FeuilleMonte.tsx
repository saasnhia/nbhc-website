/* LA BRIQUE 3 : LA FEUILLE QUI MONTE (DIRECTION_IMMERSIVE_NBHC.md §2, geste 3).
   Du papier (--papier) qui monte par-dessus un film collé, comme une page
   qu'on tourne, avec une ombre douce sur son bord haut. Aucun script : la
   feuille passe au-dessus (z-index) et, avec `chevauche`, commence une hauteur
   d'écran avant la fin de l'enveloppe du film, qui reste collé dessous
   pendant qu'elle monte. Téléphone et mouvement réduit : une section comme
   une autre, sans chevauchement (CSS). */

export default function FeuilleMonte({ children, chevauche = false, id, className = "" }: { children: React.ReactNode; chevauche?: boolean; id?: string; className?: string }) {
  return <div id={id} className={`feuille${chevauche ? " feuille-chevauche" : ""} ${className}`}>{children}</div>;
}
