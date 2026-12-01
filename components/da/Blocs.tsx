import { useTranslations } from "next-intl";
import { Link } from "../../i18n/navigation";
import { CALENDLY_URL } from "../../lib/metiers";

/* Blocs communs des pages refaites (serveur). */

export function Appel({ titre, texte, cta }: { titre: string; texte: string; cta?: string }) {
  const t = useTranslations("da.commun");
  return (
    <section className="section section-table" aria-labelledby="appel-titre">
      <div className="conteneur" style={{ maxWidth: 880 }}>
        <h2 id="appel-titre" className="t-titre">{titre}</h2>
        <p className="t-chapeau" style={{ marginTop: 16 }}>{texte}</p>
        <div style={{ marginTop: 28 }}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton">{cta ?? t("cta")}</a>
          <p className="t-legende" style={{ marginTop: 10 }}>{t("ctaNote")}</p>
        </div>
      </div>
    </section>
  );
}

export function Confiance({ titre }: { titre: string }) {
  const t = useTranslations("da.accueil");
  const tc = useTranslations("da.commun");
  return (
    <section className="section" aria-labelledby="confiance-titre">
      <div className="conteneur grid gap-8 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:gap-16">
        <div>
          <h2 id="confiance-titre" className="t-titre">{titre}</h2>
          <p className="t-sous-titre" style={{ marginTop: 20 }}>{tc("nonLivre")}</p>
          <p className="t-chapeau" style={{ marginTop: 12 }}>{t("confianceTexte")}</p>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, alignSelf: "end" }}>
          {[t("c1"), t("c2"), t("c3")].map((c) => (
            <li key={c} className="flex gap-3" style={{ padding: "16px 0", borderTop: "1px solid var(--ligne)", fontSize: "1.0625rem" }}>
              <span aria-hidden="true" style={{ flex: "none", width: 8, height: 8, borderRadius: 2, background: "var(--or)", marginTop: "0.6em" }} />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Frise d'état du projet en cours (reprise du site précédent, sans date de
   démonstration). Le carré or marque l'étape en cours. */
export function Frise() {
  const t = useTranslations("da.surMesure");
  const etapes: [string, string, "fait" | "encours" | "avenir"][] = [
    [t("fDemo"), t("fDemoEtat"), "fait"],
    [t("fCadrage"), t("fCadrageEtat"), "encours"],
    [t("fConstruction"), t("fConstructionEtat"), "avenir"],
    [t("fService"), t("fServiceEtat"), "avenir"],
  ];
  return (
    <div>
      <h3 className="t-legende" style={{ fontWeight: 600, color: "var(--encre)" }}>{t("frise")}</h3>
      <ol style={{ listStyle: "none", padding: 0, margin: "12px 0 0" }} className="grid gap-0 min-[900px]:grid-cols-4">
        {etapes.map(([nom, etat, k]) => (
          <li key={nom} style={{ padding: "14px 0", borderTop: `2px solid ${k === "avenir" ? "var(--ligne)" : "var(--encre)"}` }} aria-current={k === "encours" ? "step" : undefined}>
            <span className="flex items-center gap-2" style={{ fontWeight: 600 }}>
              {k === "encours" && <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 2, background: "var(--or)" }} />}
              {nom}
            </span>
            <span className="t-legende" style={{ display: "block", marginTop: 2 }}>{etat}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function LienSec({ href, children, externe }: { href: string; children: React.ReactNode; externe?: boolean }) {
  if (externe) return <a href={href} target="_blank" rel="noopener noreferrer" className="lien-sec">{children}</a>;
  return <Link href={href} className="lien-sec">{children}</Link>;
}
