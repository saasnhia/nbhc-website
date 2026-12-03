import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Film from "@/components/da/Film";
import Telephone3D from "@/components/da/Telephone3D";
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
  const ecrans = (["karaoke", "word_highlight", "dynamic_island", "bilingual"] as const).map((s) => ({
    src: `/da/3d/vlogyz-${s}-600.webp`,
    alt: t("t3Alt", { style: s }),
  }));

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="conteneur grid items-center gap-10 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:gap-14">
            <div className="hero-texte">
              <p className="etat">{t("etat")}</p>
              <h1 className="t-display" style={{ marginTop: 14 }}>{t("titre")}</h1>
              <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
              <div style={{ marginTop: 28 }}>
                <a href="https://vlogyz.com/waitlist" target="_blank" rel="noopener noreferrer" className="bouton">{t("cta")}</a>
                <p className="t-legende" style={{ marginTop: 10 }}>{t("statut")}</p>
              </div>
            </div>
            <figure style={{ margin: 0 }}>
              <Film nom="F4" description={t("film")} pause={tc("pause")} lire={tc("lire")} eager />
              <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("filmLegende")}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section section-table" aria-labelledby="etapes">
          <div className="conteneur">
            <h2 id="etapes" className="t-titre">{t("etapesTitre")}</h2>
            <div style={{ marginTop: 40 }}>
              <Telephone3D ecrans={ecrans} legende={t("t3Legende")}>
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {etapes.map((n, i) => (
                    <li key={n} className="d3-etape">
                      <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{i + 1} / 4</p>
                      <h3 className="t-sous-titre" style={{ marginTop: 6, fontSize: "1.5rem" }}>{t(`v${n}Titre`)}</h3>
                      <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "32em" }}>{t(`v${n}Texte`)}</p>
                    </li>
                  ))}
                </ol>
              </Telephone3D>
            </div>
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
