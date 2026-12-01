import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Film from "@/components/da/Film";
import { Appel, Confiance, Frise } from "@/components/da/Blocs";
import { breadcrumbSchema } from "@/lib/schema";
import { metaPage } from "@/lib/meta";
import { CALENDLY_URL } from "@/lib/metiers";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "da.surMesure" });
  return metaPage(locale, "/sur-mesure", t("metaTitre"), t("metaDescription"));
}

export default async function PageSurMesure({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.surMesure" });
  const ta = await getTranslations({ locale, namespace: "da.accueil" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });

  const montrer = [
    { titre: t("m1Titre"), texte: t("m1Texte"), img: "/da/projet-demande.webp", alt: ta("e1Alt"), w: 780, h: 700 },
    { titre: t("m2Titre"), texte: t("m2Texte"), img: "/da/projet-voyageurs.webp", alt: t("m2Alt"), w: 780, h: 1000 },
    { titre: t("m3Titre"), texte: t("m3Texte"), img: "/da/projet-manque.webp", alt: ta("e3Alt"), w: 780, h: 1000 },
  ];

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="conteneur" style={{ maxWidth: 980 }}>
            <p className="etat">{t("etat")}</p>
            <h1 className="t-display" style={{ marginTop: 14 }}>{t("titre")}</h1>
            <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
            <div style={{ marginTop: 28 }}>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton">{tc("cta")}</a>
              <p className="t-legende" style={{ marginTop: 10 }}>{tc("ctaNote")}</p>
            </div>
          </div>
        </section>

        <section id="projet" className="section section-table" aria-labelledby="projet-titre">
          <div className="conteneur">
            <p className="etat">{t("projetEtat")}</p>
            <h2 id="projet-titre" className="t-titre" style={{ marginTop: 12, maxWidth: "18em" }}>{t("projetTitre")}</h2>
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("projetTexte")}</p>
            <div style={{ marginTop: 28 }}><Frise /></div>
            <figure style={{ margin: "40px 0 0" }}>
              <Film nom="F5" description={t("film")} pause={tc("pause")} lire={tc("lire")} />
              <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("filmLegende")}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" aria-labelledby="montrer">
          <div className="conteneur">
            <h2 id="montrer" className="t-titre">{t("montrerTitre")}</h2>
            <div className="grid gap-10 min-[900px]:grid-cols-3 min-[900px]:gap-8" style={{ marginTop: 32 }}>
              {montrer.map((m) => (
                <figure key={m.titre} style={{ margin: 0 }}>
                  <h3 className="t-sous-titre">{m.titre}</h3>
                  <p style={{ marginTop: 6, color: "var(--doux)" }}>{m.texte}</p>
                  <img className="gros-plan" src={m.img} width={m.w} height={m.h} alt={m.alt} loading="lazy" decoding="async" style={{ marginTop: 14 }} />
                  <figcaption className="t-legende" style={{ marginTop: 8 }}>{tc("invente")}</figcaption>
                </figure>
              ))}
            </div>
            <p className="t-legende" style={{ marginTop: 24 }}>{t("inventeNote")}</p>
          </div>
        </section>

        <div className="section-table"><Confiance titre={t("confianceTitre")} /></div>
        <Appel titre={t("appelTitre")} texte={t("appelTexte")} />
      </main>
      <Footer />
      <JsonLd data={[breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: fr ? "Sur mesure" : "Custom", url: `https://www.nbhc.fr/${locale}/sur-mesure` }])]} />
    </>
  );
}
