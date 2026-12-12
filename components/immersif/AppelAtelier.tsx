import { CALENDLY_URL } from "@/lib/metiers";
import TitreLignes from "./TitreLignes";

/* L'APPEL FINAL DE L'ACCUEIL (DIRECTION_IMMERSIVE_NBHC.md §3, scène 6).
   Passe 12 (R5) : le fond généré (la première image de « L'atelier ») et sa
   légende sortent ; l'appel se pose sur le papier. Aucun mouvement, hors du
   titre par lignes. */

type Props = { titre: string; texte: string; cta: string; note: string };

export default function AppelAtelier({ titre, texte, cta, note }: Props) {
  return (
    <section className="appel-atelier" aria-labelledby="appel-titre">
      <div className="aa-texte">
        <TitreLignes id="appel-titre" className="t-display" lignes={[titre]} />
        <p className="t-chapeau" style={{ marginTop: 18 }}>{texte}</p>
        <div style={{ marginTop: 28 }}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton">{cta}</a>
          <p className="t-legende" style={{ marginTop: 10 }}>{note}</p>
        </div>
      </div>
    </section>
  );
}
