import { CALENDLY_URL } from "@/lib/metiers";
import { RIEN } from "./moteur";
import TitreLignes from "./TitreLignes";

/* LA SCÈNE 6 : L'APPEL (DIRECTION_IMMERSIVE_NBHC.md §3, scène 6).
   Le fond est la première image de « L'atelier » (déjà en cache), en plein
   écran ; le texte tient dans les 55 % de gauche, sous le voile de papier. La
   page se referme sur le bureau où elle a commencé. Au téléphone : l'image
   en haut (la version portrait), le texte dessous. Aucun mouvement, hors du
   titre par lignes. */

type Props = { titre: string; texte: string; cta: string; note: string; legende: string };

export default function AppelAtelier({ titre, texte, cta, note, legende }: Props) {
  return (
    <section className="appel-atelier" aria-labelledby="appel-titre">
      <picture className="aa-fond">
        <source media="(max-width: 899px)" srcSet={RIEN} width={1} height={1} />
        <img src="/da/atelier-1920-debut.webp" width={1920} height={1080} alt="" loading="lazy" decoding="async" />
      </picture>
      <span className="aa-voile" aria-hidden="true" />
      <div className="aa-texte">
        <TitreLignes id="appel-titre" className="t-display" lignes={[titre]} />
        <p className="t-chapeau" style={{ marginTop: 18 }}>{texte}</p>
        <div style={{ marginTop: 28 }}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton">{cta}</a>
          <p className="t-legende" style={{ marginTop: 10 }}>{note}</p>
        </div>
      </div>
      <p className="t-legende aa-legende">{legende}</p>
    </section>
  );
}
