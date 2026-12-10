/* LA BRIQUE 5 : LE FIL D'OR (DIRECTION_IMMERSIVE_NBHC.md §2, geste 5).
   Une ligne fine --or, en haut à gauche, qui se trace avec le film ; quatre
   points pour ses quatre étapes (celles que F5 affiche en haut de son écran) ;
   le point courant porte son nom. La scène pose --fil (0 à 1, la part tracée),
   data-etape (0 à 3) et l'opacité. C'est une aide de lecture visuelle : les
   cartes du film portent le même contenu en texte, d'où aria-hidden.
   Téléphone et mouvement réduit : la scène ne l'affiche pas (CSS). */

export default function FilOr({ etapes }: { etapes: string[] }) {
  return (
    <div className="fil" aria-hidden="true" data-etape="0">
      <span className="fil-rail"><span className="fil-trace" /></span>
      <ol className="fil-points">
        {etapes.map((e, i) => (
          <li key={e} className="fil-point" style={{ left: `${(i / (etapes.length - 1)) * 100}%` }} data-i={i}>
            <span className="fil-nom">{e}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
