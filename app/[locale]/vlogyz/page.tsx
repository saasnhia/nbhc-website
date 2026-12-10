import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Film from "@/components/da/Film";
import { breadcrumbSchema } from "@/lib/schema";
import { metaPage } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "da.vlogyz" });
  return metaPage(locale, "/vlogyz", t("metaTitre"), t("metaDescription"));
}

export default async function PageVlogyz({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.vlogyz" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });
  const etapes = [1, 2, 3, 4] as const;

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        {/* Direction immersive §4 : F4 en grand dès le haut, avec le titre ; aucune mention d'IA à côté du film. */}
        <section className="section vlogyz-haut" style={{ paddingTop: 40 }}>
          <div className="conteneur">
            <p className="etat">{t("etat")}</p>
            <h1 className="t-display" style={{ marginTop: 14, maxWidth: "18em" }}>{t("titre")}</h1>
            <figure className="vlogyz-film" style={{ margin: "32px 0 0" }}>
              <Film nom="F4" vertical={false} description={t("film")} pause={tc("pause")} lire={tc("lire")} son={{ activer: tc("sonActiver"), couper: tc("sonCouper"), legende: t("filmLegende") }} eager />
            </figure>
            <div className="grid gap-6 min-[900px]:grid-cols-[1.3fr_1fr] min-[900px]:gap-14" style={{ marginTop: 40 }}>
              <p className="t-chapeau">{t("chapeau")}</p>
              <div>
                <a href="https://vlogyz.com/waitlist" target="_blank" rel="noopener noreferrer" className="bouton">{t("cta")}</a>
                <p className="t-legende" style={{ marginTop: 10 }}>{t("statut")}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-table" aria-labelledby="etapes">
          <div className="conteneur">
            <h2 id="etapes" className="t-titre">{t("etapesTitre")}</h2>
            <ol className="grid gap-0 min-[900px]:grid-cols-4 min-[900px]:gap-6" style={{ listStyle: "none", padding: 0, margin: "32px 0 0" }}>
              {etapes.map((n) => (
                <li key={n} style={{ borderTop: "2px solid var(--encre)", padding: "16px 0 20px" }}>
                  <h3 style={{ fontWeight: 600, fontSize: "1.125rem" }}>{t(`v${n}Titre`)}</h3>
                  <p style={{ marginTop: 6, color: "var(--doux)" }}>{t(`v${n}Texte`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="ouverture">
          <div className="conteneur" style={{ maxWidth: 880 }}>
            <h2 id="ouverture" className="t-titre">{t("appelTitre")}</h2>
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("appelTexte")}</p>
            <div style={{ marginTop: 24 }}>
              <a href="https://vlogyz.com/waitlist" target="_blank" rel="noopener noreferrer" className="bouton">{t("cta")}</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={[breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: "Vlogyz", url: `https://www.nbhc.fr/${locale}/vlogyz` }])]} />
    </>
  );
}
