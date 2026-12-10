import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Devis3D from "@/components/da/Devis3D";
import { LienSec, Prix } from "@/components/da/Blocs";
import SceneAtelier from "@/components/immersif/SceneAtelier";
import MethodeVolume from "@/components/immersif/MethodeVolume";
import EcranVient, { type Ecran } from "@/components/immersif/EcranVient";
import FeuilleMonte from "@/components/immersif/FeuilleMonte";
import TitreLignes from "@/components/immersif/TitreLignes";
import AppelAtelier from "@/components/immersif/AppelAtelier";
import ProjetEnCours from "@/components/immersif/ProjetEnCours";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { CALENDLY_URL, METIERS } from "@/lib/metiers";
import { demoMetier } from "@/lib/exemples";
import ExemplesMetiers, { type ExempleMetier } from "@/components/da/ExemplesMetiers";

const QUESTIONS = [1, 2, 3, 4, 5] as const;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.accueil" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });
  const tm = await getTranslations({ locale, namespace: "da.methode" });
  const tFaq = await getTranslations({ locale, namespace: "faq" });
  const te = await getTranslations({ locale, namespace: "da.exemples" });
  const td = await getTranslations({ locale, namespace: "da.devizly" });
  const ts = await getTranslations({ locale, namespace: "da.surMesure" });
  /* Section 6 : les six métiers de l'accueil (H12), dans l'ordre de METIERS. */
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


  /* Les phrases de Devizly, une par écran : devizlyTexte, coupé à ses virgules et à ses points. */
  const [dDecrit, dRedige, dSigne, dFacture] = t("devizlyTexte").split(/[,.]\s*/).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1) + ".");
  const ecransDevizly: Ecran[] = [
    { src: "/da/devizly-description.webp", w: 900, h: 300, alt: td("p1Alt"), phrase: dDecrit },
    { src: "/da/devizly-lignes.webp", w: 1140, h: 620, alt: td("p2Alt"), phrase: dRedige },
    { src: "/da/devizly-total.webp", w: 960, h: 340, alt: fr ? "Le total d'un devis produit par Devizly : 7 080,00 € TTC" : "The total of a quote produced by Devizly: €7,080.00 incl. VAT", phrase: dRedige },
    { src: "/da/devizly-signe.webp", w: 1100, h: 640, alt: td("p3Alt"), phrase: dSigne },
    { src: "/da/devizly-payee.webp", w: 1100, h: 300, alt: td("p4Alt"), phrase: dFacture },
  ];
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
            finAlt: "",
            etapes: t.raw("filEtapes") as string[],
            legende: t("heroAtelierLegende"),
            description: t("heroAtelierFilm"),
            passer: t("passer"),
            ouvertureAlt: "",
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

        {/* 2. Nos produits, et le vôtre : sur la feuille. */}
        <FeuilleMonte id="produits" className="feuille-produits">
          <section aria-labelledby="offres" className="section">
            <div className="conteneur">
              <TitreLignes id="offres" className="t-titre" lignes={[t("offresTitre")]} />
            </div>
            <EcranVient
              tete={<>
                <p className="etat">{t("devizlyEtat")}</p>
                <h3 className="ev-nom">Devizly <span className="ev-nom-phrase">{t("devizlyPhrase")}</span></h3>
              </>}
              ecrans={ecransDevizly} legende={`${tc("demo")} ${fr ? "Les écrans réels de Devizly ; prestations, agence et client inventés." : "Devizly's real screens; made-up services, agency and client. The screens are in French."}`} />
            <div className="conteneur">
              <figure style={{ margin: "24px 0 0" }}>
                <Devis3D apercu alt={t("d3Alt")} legende="" />
                <figcaption className="t-legende" style={{ marginTop: 10 }}>{tc("demo")} {fr ? "Un devis rendu par le modèle réel de Devizly ; prestations, agence et client inventés." : "A quote rendered by Devizly's real template; made-up services, agency and client."}</figcaption>
              </figure>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2" style={{ marginTop: 28 }}>
                <a href="https://devizly.fr/demo" target="_blank" rel="noopener noreferrer" className="bouton">{t("cta2")}</a>
                <LienSec href="/devizly">{t("devizlyLien")}</LienSec>
              </div>

              <article className="vlogyz-grand" style={{ marginTop: 96 }}>
                <p className="etat">{t("vlogyzEtat")}</p>
                <h3 className="t-titre" style={{ marginTop: 10, fontSize: "clamp(1.75rem, 3.4vw, 2.5rem)" }}>Vlogyz</h3>
                <p className="t-sous-titre" style={{ marginTop: 10 }}>{t("vlogyzPhrase")}</p>
                <p style={{ marginTop: 6, color: "var(--doux)", maxWidth: "40em" }}>{t("vlogyzTexte")}</p>
                {/* Passe 10 : F4 quitte l'accueil (trois juges clients sur trois : hors sujet pour leur métier) ; il reste sur /vlogyz. */}
                <div style={{ marginTop: 12 }}><LienSec href="/vlogyz">{t("vlogyzLien")}</LienSec></div>
              </article>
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

          {/* 4. La méthode : quatre documents qui se posent. */}
          <section aria-labelledby="methode-bref" className="section-methode">
            <MethodeVolume
              etiquette={tm("schema")}
              feuilles={[1, 2, 3, 4].map((n) => ({ n: tm("etape", { n }), titre: tm(`s${n}Titre`), enMain: tm("enMain"), doc: tm(`s${n}Doc`) }))}
              apres={<LienSec href="/methode">{t("methodeLien")}</LienSec>}
            >
              <TitreLignes id="methode-bref" className="t-titre" lignes={[t("methodeTitre")]} />
            </MethodeVolume>
          </section>

          {/* 5. Combien ça coûte ? (passe 11, R2) */}
          <Prix />

          {/* 6. Les métiers */}
          <section id="metiers" className="section section-table" aria-labelledby="metiers-titre">
            <div className="conteneur">
              <TitreLignes id="metiers-titre" className="t-titre" lignes={[t("metiersTitre")]} />
              <p className="t-chapeau" style={{ marginTop: 14 }}>{t("metiersChapeau")}</p>
              <ExemplesMetiers metiers={exemples} legende={te("legende")} etiquette={t("metiersOnglets")} pause={tc("pause")} lire={tc("lire")} />
            </div>
          </section>
          <FAQ />
        </FeuilleMonte>

        {/* 6. L'appel : la page se referme sur le bureau où elle a commencé. */}
        <AppelAtelier titre={t("appelTitre")} texte={t("appelTexte")} cta={tc("cta")} note={tc("ctaNote")} legende={t("heroAtelierLegende")} />
      </main>
      <Footer />
      <JsonLd data={[webPageSchema, faqSchema, breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: homeUrl }])]} />
    </>
  );
}
