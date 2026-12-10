import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MethodeVolume from "@/components/immersif/MethodeVolume";
import FeuilleMonte from "@/components/immersif/FeuilleMonte";
import { Prix } from "@/components/da/Blocs";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { metaPage } from "@/lib/meta";
import { CALENDLY_URL } from "@/lib/metiers";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "da.methode" });
  return metaPage(locale, "/methode", t("metaTitre"), t("metaDescription"));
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
      <main className="main-immersif">
        {/* Direction immersive §4 : les quatre documents en volume, en séquence collée ; puis chaque document s'ouvre sur son texte. */}
        <section className="section methode-haut" aria-labelledby="methode-titre" style={{ paddingTop: 40 }}>
          <MethodeVolume
            etiquette={t("schema")}
            feuilles={n4.map((n) => ({ n: t("etape", { n }), titre: t(`s${n}Titre`), enMain: t("enMain"), doc: t(`s${n}Doc`) }))}
          >
            <h1 id="methode-titre" className="t-titre">{t("titre")}</h1>
            <p className="t-chapeau" style={{ marginTop: 12 }}>{t("chapeau")}</p>
          </MethodeVolume>
        </section>

        <FeuilleMonte>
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
        <div className="section-table"><Prix /></div>
        </FeuilleMonte>
      </main>
      <Footer />
      <JsonLd data={[breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: fr ? "Méthode" : "Method", url: `https://www.nbhc.fr/${locale}/methode` }])]} />
    </>
  );
}
