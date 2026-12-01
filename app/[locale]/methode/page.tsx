import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { metaPage } from "@/lib/meta";
import { CALENDLY_URL } from "@/lib/metiers";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "da.methode" });
  return metaPage(locale, "/methode", t("metaTitre"), t("metaDescription"));
}

/* Le schéma de la méthode (type c : dessiné dans le système de design) :
   quatre feuilles, chacune nomme le document qu'on a en main à la fin de
   l'étape. Fixe : aucun mouvement n'aiderait à le comprendre. */
function Feuille({ n, titre, doc, label }: { n: number; titre: string; doc: string; label: string }) {
  return (
    <div className="doc" style={{ padding: 20, minHeight: 168, display: "flex", flexDirection: "column", gap: 10 }}>
      <span className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{label.replace("{n}", String(n))}</span>
      <span aria-hidden="true" style={{ display: "grid", gap: 5 }}>
        {[0.9, 0.7, 0.8].map((w, i) => <span key={i} style={{ height: 4, width: `${w * 100}%`, background: "var(--ligne)", borderRadius: 2 }} />)}
      </span>
      <span style={{ fontWeight: 600, marginTop: "auto" }}>{doc}</span>
      <span className="sr-only">{titre}</span>
    </div>
  );
}

export default async function PageMethode({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.methode" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });
  const n4 = [1, 2, 3, 4] as const;

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="conteneur" style={{ maxWidth: 980 }}>
            <h1 className="t-display">{t("titre")}</h1>
            <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
          </div>
        </section>

        <section className="section section-table" data-visuel="schema" aria-label={t("schema")} style={{ paddingTop: 48, paddingBottom: 48 }}>
          <div className="conteneur">
            <ol className="grid gap-4 min-[600px]:grid-cols-2 min-[900px]:grid-cols-4" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {n4.map((n) => (
                <li key={n}><Feuille n={n} titre={t(`s${n}Titre`)} doc={t(`s${n}Doc`)} label={t("etape", { n: "{n}" })} /></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-label={fr ? "Les quatre étapes" : "The four steps"}>
          <div className="conteneur" style={{ maxWidth: 980 }}>
            <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {n4.map((n) => (
                <li key={n} className="grid gap-4 min-[900px]:grid-cols-[180px_1fr]" style={{ borderTop: "1px solid var(--ligne-forte)", padding: "28px 0" }}>
                  <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{t("etape", { n })}</p>
                  <div>
                    <h2 className="t-sous-titre" style={{ fontSize: "1.5rem" }}>{t(`s${n}Titre`)}</h2>
                    <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "36em" }}>{t(`s${n}Texte`)}</p>
                    <p className="t-legende" style={{ marginTop: 14 }}>{t("enMain")}</p>
                    <p style={{ marginTop: 2, fontWeight: 600 }}>{t(`s${n}Doc`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 24 }}>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton">{t("cta")}</a>
              <p className="t-legende" style={{ marginTop: 10 }}>{tc("ctaNote")}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={[breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: fr ? "Méthode" : "Method", url: `https://www.nbhc.fr/${locale}/methode` }])]} />
    </>
  );
}
