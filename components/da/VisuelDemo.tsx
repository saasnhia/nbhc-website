import { useTranslations } from "next-intl";
import Film from "./Film";
import { LienSec } from "./Blocs";

/* Un visuel réel pour les pages qui n'en avaient pas (blog, FAQ, contact) :
   une sortie de Devizly, un film, ou la démonstration du projet en cours,
   toujours avec sa mention de démonstration. */
type Sorte = "devizly" | "vlogyz" | "projet" | "film-devizly";

export default function VisuelDemo({ sorte, fr }: { sorte: Sorte; fr: boolean }) {
  const tc = useTranslations("da.commun");
  const ta = useTranslations("da.accueil");
  return (
    <aside className="section-table" style={{ padding: "48px 0" }} aria-label={fr ? "Démonstration" : "Demonstration"}>
      <div className="conteneur grid items-center gap-8 min-[900px]:grid-cols-[1fr_1.2fr] min-[900px]:gap-14" style={{ maxWidth: 1100 }}>
        {sorte === "devizly" && (
          <>
            <div>
              <p className="etat">{ta("devizlyEtat")}</p>
              <p className="t-sous-titre" style={{ marginTop: 10 }}>{ta("devizlyPhrase")}</p>
              <p style={{ marginTop: 8, color: "var(--doux)" }}>{ta("devizlyTexte")}</p>
              <div style={{ marginTop: 12 }}><LienSec href="/devizly">{ta("devizlyLien")}</LienSec></div>
            </div>
            <figure style={{ margin: 0 }}>
              <div className="doc"><img src="/da/devizly-lignes.webp" width={1140} height={620} alt={fr ? "Les lignes d'un devis, mis en page par le modèle de Devizly" : "The lines of a quote, laid out by Devizly's template"} loading="lazy" decoding="async" /></div>
              <figcaption className="t-legende" style={{ marginTop: 8 }}>{tc("demo")} {fr ? "Rendu par le modèle réel de Devizly ; prestations, agence et client inventés." : "Rendered by Devizly's real template; made-up services, agency and client."}</figcaption>
            </figure>
          </>
        )}
        {sorte === "film-devizly" && (
          <>
            <div>
              <p className="etat">{ta("devizlyEtat")}</p>
              <p className="t-sous-titre" style={{ marginTop: 10 }}>{ta("devizlyPhrase")}</p>
              <div style={{ marginTop: 12 }}><LienSec href="/devizly">{ta("devizlyLien")}</LienSec></div>
            </div>
            <figure style={{ margin: 0 }}>
              <Film nom="F1" description={ta("heroFilm")} pause={tc("pause")} lire={tc("lire")} />
              <figcaption className="t-legende" style={{ marginTop: 8 }}>{ta("heroLegende")}</figcaption>
            </figure>
          </>
        )}
        {sorte === "vlogyz" && (
          <>
            <div>
              <p className="etat">{ta("vlogyzEtat")}</p>
              <p className="t-sous-titre" style={{ marginTop: 10 }}>{ta("vlogyzPhrase")}</p>
              <div style={{ marginTop: 12 }}><LienSec href="/vlogyz">{ta("vlogyzLien")}</LienSec></div>
            </div>
            <figure style={{ margin: 0 }}>
              <Film nom="F4" vertical={false} description={ta("vlogyzFilm")} pause={tc("pause")} lire={tc("lire")} son={{ activer: tc("sonActiver"), couper: tc("sonCouper") }} />
              <figcaption className="t-legende" style={{ marginTop: 8 }}>{ta("vlogyzLegende")}</figcaption>
            </figure>
          </>
        )}
        {sorte === "projet" && (
          <>
            <div>
              <p className="etat">{ta("surMesureEtat")}</p>
              <p className="t-sous-titre" style={{ marginTop: 10 }}>{ta("recitTitre")}</p>
              <p style={{ marginTop: 8, color: "var(--doux)" }}>{ta("e2Texte")}</p>
              <div style={{ marginTop: 12 }}><LienSec href="/sur-mesure">{ta("surMesureLien")}</LienSec></div>
            </div>
            <figure style={{ margin: 0 }}>
              <img className="gros-plan" src="/da/projet-champs.webp" width={780} height={760} alt={ta("e2Alt")} loading="lazy" decoding="async" />
              <figcaption className="t-legende" style={{ marginTop: 8 }}>{ta("recitLegende")}</figcaption>
            </figure>
          </>
        )}
      </div>
    </aside>
  );
}
