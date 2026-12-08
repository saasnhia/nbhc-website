import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Pages3D from "@/components/da/Pages3D";
import { P_MESSAGE, P_FICHE, P_DEVIS, P_ENVOI, clesProjet } from "@/components/da/projet3d";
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

  // H4 (03/12/2026) : le storyboard du projet en volume, quatre étapes.
  const montrer = [
    { titre: t("m1Titre"), texte: t("m1Texte"), img: "/da/projet7-message.webp", alt: ta("e1Alt"), w: 780, h: 510 },
    { titre: ta("e2Titre"), texte: ta("e2Texte"), img: "/da/projet7-fiche.webp", alt: ta("e2Alt"), w: 780, h: 612 },
    { titre: t("m2Titre"), texte: t("m2Texte"), img: "/da/projet7-devis.webp", alt: t("m2Alt"), w: 780, h: 664 },
    { titre: t("m3Titre"), texte: t("m3Texte"), img: "/da/projet7-envoi.webp", alt: t("m3Alt"), w: 780, h: 664 },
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
            <div style={{ marginTop: 32 }}>
              <Pages3D
                feuilles={[P_MESSAGE, P_FICHE, P_DEVIS, P_ENVOI]}
                cles={clesProjet(["message", "fiche", "devis", "envoi"])}
                alt={fr ? "Quatre vues de la maquette de l'outil tel qu'il est visé, sur une demande inventée, posées comme des feuilles : le message, la fiche de demande remplie, le devis calculé avec la grille, puis la proposition relue et envoyée en PDF" : "Four views of the mock-up of the tool as intended, on a made-up request, laid out as sheets: the message, the filled-in request form, the quote priced with the rates, then the proposal reviewed and sent as a PDF"}
                legende={ta("recitLegende")}
              >
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {montrer.map((m, i) => (
                    <li key={m.titre} className="d3-etape">
                      <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{i + 1} / {montrer.length}</p>
                      <h3 className="t-sous-titre" style={{ marginTop: 6, fontSize: "1.5rem" }}>{m.titre}</h3>
                      <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "32em" }}>{m.texte}</p>
                      <figure className="d3-mobile" style={{ margin: "16px 0 0" }}>
                        <img className="gros-plan" src={m.img} width={m.w} height={m.h} alt={m.alt} loading="lazy" decoding="async" />
                        <figcaption className="t-legende" style={{ marginTop: 8 }}>{tc("invente")}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </Pages3D>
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
