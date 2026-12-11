import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import FAQ from "@/components/FAQ";
import { QUESTIONS } from "@/lib/faq";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { LienSec, Prix } from "@/components/da/Blocs";
import SceneAtelier from "@/components/immersif/SceneAtelier";
import MethodeVolume from "@/components/immersif/MethodeVolume";
import FeuilleMonte from "@/components/immersif/FeuilleMonte";
import TitreLignes from "@/components/immersif/TitreLignes";
import AppelAtelier from "@/components/immersif/AppelAtelier";
import ProjetEnCours from "@/components/immersif/ProjetEnCours";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { CALENDLY_URL, METIERS } from "@/lib/metiers";
import { demoMetier } from "@/lib/exemples";
import ExemplesMetiers, { type ExempleMetier } from "@/components/da/ExemplesMetiers";


export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.accueil" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });
  const tm = await getTranslations({ locale, namespace: "da.methode" });
  const tFaq = await getTranslations({ locale, namespace: "faq" });
  const te = await getTranslations({ locale, namespace: "da.exemples" });
  const ts = await getTranslations({ locale, namespace: "da.surMesure" });
  /* Les sept métiers de l'accueil (H12 ; le salon de coiffure entre à la passe 11), dans l'ordre de METIERS ; le garage est ouvert d'office. */
  const exemples: ExempleMetier[] = await Promise.all(
    METIERS.filter((m) => m.accueil).map(async (m) => {
      const d = await demoMetier(locale, m.slug);
      return { slug: m.slug, nom: d.nom, film: d.film, description: d.description, lien: t("metiersVoir", { metier: d.nom }) };
    })
  );

  const homeUrl = `https://www.nbhc.fr/${locale}`;
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${homeUrl}#webpage`,
    url: homeUrl,
    name: fr ? "NBHC, logiciels métier et outils sur mesure" : "NBHC, business software and custom tools",
    description: t("chapeau"),
    inLanguage: fr ? "fr-FR" : "en-US",
    isPartOf: { "@id": "https://www.nbhc.fr/#website" },
    about: { "@id": "https://www.nbhc.fr/#organization" },
    primaryImageOfPage: { "@type": "ImageObject", url: "https://www.nbhc.fr/og-image.png" },
  };
  const faqSchema = faqPageSchema(QUESTIONS.map((n) => ({ question: tFaq(`q${n}`), answer: tFaq(`a${n}`) })));


  /* « L'outil prépare. Vous validez. » : les deux dernières phrases de recitTitre. */
  const fin = t("recitTitre").split(/(?<=\.)\s+/).slice(-2);

  return (
    <>
      <Nav />
      <main className="main-immersif">
        {/* 1. « L'atelier » (R1, DIRECTION_IMMERSIVE_NBHC.md §3, scène 1). */}
        <SceneAtelier
          vers="projet"
          t={{
            surtitre: t("surtitre"),
            titre: t("titre"),
            chapeau: t("chapeau"),
            cta: { href: CALENDLY_URL, texte: tc("cta") },
            cta2: { href: "#projet", texte: t("recitLien") }, // passe 11 : le visiteur reste sur l'histoire qu'il vient de voir
            note: tc("ctaNote"),
            cartes: [
              { titre: t("e1Titre"), texte: t("e1Texte"), alt: t("e1Alt") },
              { titre: t("e2Titre"), texte: t("e2Texte"), alt: t("e2Alt") },
              { titre: t("e3Titre") + ".", texte: t("e3Texte"), alt: t("e3Alt") },
            ],
            fin,
            finAlt: ts("m3Alt"), // passe téléphone : le gros plan de la relecture et de l'envoi dit quelque chose
            etapes: t.raw("filEtapes") as string[],
            legende: t("heroAtelierLegende"),
            description: t("heroAtelierFilm"),
            passer: t("passer"),
            ouvertureAlt: "",
            invente: tc("invente"),
            // Passe téléphone : le juge client lisait « 1 / 4 » sans savoir que c'était l'exemple d'une agence de voyage.
            intro: t("surMesureTexte"),
          }}
        />

        {/* 2. Le projet en cours (passe 11, R4 : à la place de F7). Juste après la plongée, sur la feuille qui monte. */}
        <FeuilleMonte id="projet" chevauche className="feuille-projet">
          <section aria-labelledby="projet-titre" className="section section-projet">
            <div className="conteneur">
              <p className="etat">{ts("projetEtat")}</p>
              <TitreLignes id="projet-titre" className="t-titre" style={{ marginTop: 12, maxWidth: "18em" }} lignes={[ts("projetTitre")]} />
              <p className="t-chapeau" style={{ marginTop: 16, maxWidth: "40em" }}>{ts("projetTexte")}</p>
              <ProjetEnCours
                etiquette={ts("frise")}
                etats={[
                  { nom: ts("fDemo"), etat: ts("fDemoEtat"), atteint: true },
                  { nom: ts("fCadrage"), etat: ts("fCadrageEtat"), atteint: true, courant: true },
                  { nom: ts("fConstruction"), etat: ts("fConstructionEtat"), atteint: false },
                  { nom: ts("fService"), etat: ts("fServiceEtat"), atteint: false },
                ]}
              />
              <p className="t-legende" style={{ marginTop: 20 }}>{t("projetConfidentiel")}</p>
              <div style={{ marginTop: 16 }}><LienSec href="/sur-mesure">{t("projetLien")}</LienSec></div>
            </div>
          </section>
        </FeuilleMonte>

        {/* 3. Où nous en sommes, sans détour (passe 11, §2.E) : la franchise reste, elle n'est plus le premier mot (commun.nonLivre est dans la FAQ). */}
        <FeuilleMonte className="feuille-confiance">
          <section className="section" aria-labelledby="confiance-titre">
            <div className="conteneur">
              <TitreLignes id="confiance-titre" className="t-titre" lignes={[t("confianceTitre")]} />
              <ul className="confiance-phrases">
                {[t("c1"), t("c2"), t("c3"), t("c4")].map((c) => (
                  <li key={c}><TitreLignes as="p" className="confiance-phrase" lignes={[c]} /></li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. La méthode : quatre feuilles à plat (passe 11, §2.H). */}
          <section aria-labelledby="methode-bref" className="section-methode">
            <MethodeVolume
              etiquette={tm("schema")}
              feuilles={[1, 2, 3, 4].map((n) => ({ n: tm("etape", { n }), titre: tm(`s${n}Titre`), texte: tm(`s${n}Texte`), enMain: tm("enMain"), doc: tm(`s${n}Doc`) }))}
              apres={<LienSec href="/methode">{t("methodeLien")}</LienSec>}
            >
              <TitreLignes id="methode-bref" className="t-titre" lignes={[t("methodeTitre")]} />
            </MethodeVolume>
          </section>

          {/* 5. Combien ça coûte ? (passe 11, R2) */}
          <Prix />

          {/* 6. Les métiers : sept onglets, le garage ouvert d'office. */}
          <section id="metiers" className="section section-table" aria-labelledby="metiers-titre">
            <div className="conteneur">
              <TitreLignes id="metiers-titre" className="t-titre" lignes={[t("metiersTitre")]} />
              <p className="t-chapeau" style={{ marginTop: 14 }}>{t("metiersChapeau")}</p>
              <ExemplesMetiers metiers={exemples} legende={te("legende")} etiquette={t("metiersOnglets")} pause={tc("pause")} lire={tc("lire")} />
            </div>
          </section>
        </FeuilleMonte>

        {/* 7. Devizly, en un bloc net (passe 11, §2.G) : une seule grande image, le haut d'un vrai devis (le PDF réel rendu à 4x). Vlogyz quitte l'accueil (navigation et pied de page). */}
        <FeuilleMonte id="devizly" className="feuille-devizly">
          <section aria-labelledby="devizly-titre" className="section section-table">
            <div className="conteneur">
              {/* Relecture de finition : le titre sur toute la largeur, les boutons sous le paragraphe (ils flottaient à droite au-dessus du devis). */}
              <p className="etat">{t("devizlyEtat")}</p>
              <TitreLignes id="devizly-titre" className="t-titre" style={{ marginTop: 12 }} lignes={[t("devizlyTitre")]} />
              <p className="t-chapeau" style={{ marginTop: 16 }}>{t("devizlyTexte")}</p>
              <div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3" style={{ marginTop: 24 }}>
                  <a href="https://devizly.fr/demo" target="_blank" rel="noopener noreferrer" className="bouton">{t("cta2")}</a>
                  <LienSec href="/devizly">{t("devizlyLien")}</LienSec>
                </div>
              </div>
              <figure style={{ margin: "36px 0 0" }}>
                <div className="doc devizly-devis">
                  <img src="/da/devizly-devis-1x.webp" srcSet="/da/devizly-devis-1x.webp 1x, /da/devizly-devis-2x.webp 2x" width={1200} height={819} alt={t("devizlyAlt")} loading="lazy" decoding="async" />
                </div>
                <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("devizlyLegende")}</figcaption>
              </figure>
            </div>
          </section>
        </FeuilleMonte>

        {/* 8. La FAQ */}
        <FeuilleMonte className="feuille-faq">
          <FAQ />
        </FeuilleMonte>

        {/* 9. L'appel : la page se referme sur le bureau où elle a commencé. Ordre de la passe 11, §2.L. */}
        <AppelAtelier titre={t("appelTitre")} texte={t("appelTexte")} cta={tc("cta")} note={tc("ctaNote")} legende={t("heroAtelierLegende")} />
      </main>
      <Footer />
      <JsonLd data={[webPageSchema, faqSchema, breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: homeUrl }])]} />
    </>
  );
}
