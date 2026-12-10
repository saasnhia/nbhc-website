import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Film from "@/components/da/Film";
import Devis3D from "@/components/da/Devis3D";
import { LienSec } from "@/components/da/Blocs";
import EcranVient, { type Ecran } from "@/components/immersif/EcranVient";
import FeuilleMonte from "@/components/immersif/FeuilleMonte";
import { breadcrumbSchema } from "@/lib/schema";
import { metaPage } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "da.devizly" });
  return metaPage(locale, "/devizly", t("metaTitre"), t("metaDescription"));
}

export default async function PageDevizly({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.devizly" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });
  const url = `https://www.nbhc.fr/${locale}/devizly`;

  const etapes = [
    { titre: t("p1Titre"), texte: t("p1Texte"), img: "/da/devizly-description.webp", alt: t("p1Alt"), w: 900, h: 300, ecran: true },
    { titre: t("p2Titre"), texte: t("p2Texte"), img: "/da/devizly-lignes.webp", alt: t("p2Alt"), w: 1140, h: 620 },
    { titre: t("p3Titre"), texte: t("p3Texte"), img: "/da/devizly-signe.webp", alt: t("p3Alt"), w: 1100, h: 640 },
    { titre: t("p4Titre"), texte: t("p4Texte"), img: "/da/devizly-payee.webp", alt: t("p4Alt"), w: 1100, h: 300 },
  ];
  /* La séquence des vrais écrans (direction immersive §4) : celle de l'accueil, en plus long. */
  const ecrans: Ecran[] = [
    { src: "/da/devizly-description.webp", w: 900, h: 300, alt: t("p1Alt"), phrase: t("p1Titre") },
    { src: "/da/devizly-lignes.webp", w: 1140, h: 620, alt: t("p2Alt"), phrase: t("p2Titre") },
    { src: "/da/devizly-total.webp", w: 960, h: 340, alt: fr ? "Le total d'un devis produit par Devizly : 7 080,00 € TTC" : "The total of a quote produced by Devizly: €7,080.00 incl. VAT", phrase: t("p2Titre") },
    { src: "/da/devizly-signe.webp", w: 1100, h: 640, alt: t("p3Alt"), phrase: t("p3Titre") },
    { src: "/da/devizly-payee.webp", w: 1100, h: 300, alt: t("p4Alt"), phrase: t("p4Titre") },
  ];
  const fonctions = ["f1", "f2", "f3", "f4", "f5", "f6"] as const;

  const produit = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Devizly",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://devizly.fr",
    description: t("chapeau"),
    publisher: { "@id": "https://www.nbhc.fr/#organization" },
  };

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="conteneur">
            <div className="hero-texte">
            <p className="etat">{t("etat")}</p>
            <h1 className="t-display" style={{ marginTop: 14, maxWidth: "16em" }}>{t("titre")}</h1>
            <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2" style={{ marginTop: 28 }}>
              <a href="https://devizly.fr/demo" target="_blank" rel="noopener noreferrer" className="bouton">{t("cta")}</a>
              <LienSec href="https://devizly.fr" externe>{t("cta2")}</LienSec>
            </div>
            </div>
          </div>
        </section>

        <section className="section devizly-ecrans" aria-label={t("parcoursTitre")} style={{ paddingTop: 0 }}>
          <EcranVient ecrans={ecrans} hauteur={350} legende={`${tc("demo")} ${fr ? "Les écrans réels de Devizly ; prestations, agence et client inventés." : "Devizly's real screens; made-up services, agency and client. The screens are in French."}`} />
        </section>

        <section className="section section-table" aria-labelledby="parcours">
          <div className="conteneur">
            <h2 id="parcours" className="t-titre">{t("parcoursTitre")}</h2>
            <div style={{ marginTop: 40 }}>
              <Devis3D alt={t("d3Alt")} legende={t("parcoursLegende")}>
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {etapes.map((e, i) => (
                    <li key={e.titre} className="d3-etape">
                      <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{i + 1} / 4</p>
                      <h3 className="t-sous-titre" style={{ marginTop: 6, fontSize: "1.5rem" }}>{e.titre}</h3>
                      <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "32em" }}>{e.texte}</p>
                      <figure className="d3-mobile" style={{ margin: "16px 0 0" }}>
                        <div className={e.ecran ? "ecran" : "doc"}><img src={e.img} width={e.w} height={e.h} alt={e.alt} loading="lazy" decoding="async" /></div>
                        <figcaption className="t-legende" style={{ marginTop: 8 }}>{tc("demo")}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </Devis3D>
            </div>
          </div>
        </section>

        <FeuilleMonte>
        <section className="section" aria-label={t("film1")} style={{ paddingTop: 72 }}>
          <div className="conteneur">
            <figure style={{ margin: 0 }}>
              <Film nom="F1" description={t("film1")} pause={tc("pause")} lire={tc("lire")} />
              <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("film1Legende")}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" aria-labelledby="signe">
          <div className="conteneur grid items-center gap-8 min-[900px]:grid-cols-[1fr_1.2fr] min-[900px]:gap-14">
            <div>
              <h2 id="signe" className="t-titre">{t("p3Titre")}</h2>
              <p className="t-chapeau" style={{ marginTop: 14 }}>{t("p3Texte")}</p>
            </div>
            <figure style={{ margin: 0 }}>
              <Film nom="F2" description={t("film2")} pause={tc("pause")} lire={tc("lire")} />
              <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("filmLegende")}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section section-table" aria-labelledby="fonctions">
          <div className="conteneur grid gap-10 min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:gap-16">
            <div>
              <h2 id="fonctions" className="t-titre">{t("fonctionsTitre")}</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: "24px 0 0" }}>
                {fonctions.map((f) => (
                  <li key={f} className="flex gap-3" style={{ padding: "14px 0", borderTop: "1px solid var(--ligne-forte)", fontSize: "1.0625rem" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: 8, height: 8, borderRadius: 2, background: "var(--or)", marginTop: "0.6em" }} />
                    {t(f)}
                  </li>
                ))}
              </ul>
              <p className="t-legende" style={{ marginTop: 14 }}>{t("fonctionsNote")}</p>
            </div>
            <section aria-labelledby="pourquoi" style={{ alignSelf: "start", background: "var(--feuille)", borderRadius: 12, padding: 24, border: "1px solid var(--ligne)" }}>
              <h2 id="pourquoi" className="t-sous-titre">{t("pourquoiTitre")}</h2>
              <p style={{ marginTop: 10, fontSize: "1.0625rem" }}>{t("pourquoiTexte")}</p>
              <p className="t-legende" style={{ marginTop: 10 }}>
                <a href={t("pourquoiUrl")} target="_blank" rel="noopener noreferrer" className="lien-or">{t("pourquoiSource")}</a>
              </p>
            </section>
          </div>
        </section>

        <section className="section" aria-labelledby="essai">
          <div className="conteneur" style={{ maxWidth: 880 }}>
            <h2 id="essai" className="t-titre">{t("appelTitre")}</h2>
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("appelTexte")}</p>
            <div style={{ marginTop: 24 }}>
              <a href="https://devizly.fr/demo" target="_blank" rel="noopener noreferrer" className="bouton">{t("cta")}</a>
            </div>
          </div>
        </section>
        </FeuilleMonte>
      </main>
      <Footer />
      <JsonLd data={[produit, breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: "Devizly", url }])]} />
    </>
  );
}
