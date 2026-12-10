import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Film from "@/components/da/Film";
import HerosFilm from "@/components/da/HerosFilm";
import Pages3D from "@/components/da/Pages3D";
import { P_MESSAGE, P_FICHE, P_DEVIS, clesProjet } from "@/components/da/projet3d";
import Devis3D from "@/components/da/Devis3D";
import { Appel, Confiance, LienSec } from "@/components/da/Blocs";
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

  const etapes = [
    { titre: t("e1Titre"), texte: t("e1Texte"), img: "/da/projet7-message.webp", alt: t("e1Alt"), w: 780, h: 510 },
    { titre: t("e2Titre"), texte: t("e2Texte"), img: "/da/projet7-fiche.webp", alt: t("e2Alt"), w: 780, h: 612 },
    { titre: t("e3Titre"), texte: t("e3Texte"), img: "/da/projet7-devis.webp", alt: t("e3Alt"), w: 780, h: 664 },
  ];

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        {/* 1. La position, et le produit au centre. Sur ordinateur, le héros
            reste collé et le film suit le défilement (H14, .heros). */}
        <section className="section heros">
          <div className="heros-colle">
          <div className="conteneur grid items-center gap-10 min-[900px]:grid-cols-[1.05fr_1fr] min-[900px]:gap-14">
            <div className="hero-texte">
              <p className="surtitre">{t("surtitre")}</p>
              <h1 className="t-display" style={{ marginTop: 14 }}>{t("titre")}</h1>
              <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2" style={{ marginTop: 28 }}>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton">{tc("cta")}</a>
                <LienSec href="https://devizly.fr/demo" externe>{t("cta2")}</LienSec>
              </div>
              <p className="t-legende" style={{ marginTop: 10 }}>{tc("ctaNote")}</p>
              <figure className="hero-apercu" style={{ margin: 0 }}>
                <img src="/da/devizly-description.webp" width={900} height={300} alt={fr ? "La prestation décrite dans Devizly : refonte de l'identité visuelle et du site vitrine d'une boulangerie" : "The service described in Devizly: a bakery's new visual identity and showcase website"} loading="eager" decoding="async" />
                <figcaption className="t-legende" style={{ marginTop: 6 }}>{tc("demo")} {fr ? "Une prestation inventée, décrite dans Devizly." : "A made-up service, described in Devizly. The screen is in French."}</figcaption>
              </figure>
            </div>
            <figure style={{ margin: 0 }}>
              <HerosFilm descriptionF6={t("heroF6Film")} descriptionF6d={t("heroF6dFilm")} pause={tc("pause")} lire={tc("lire")} />
              <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("heroF6Legende")}</figcaption>
            </figure>
          </div>
          </div>
        </section>

        {/* 2. Deux produits, et le vôtre */}
        <section className="section section-table" aria-labelledby="offres">
          <div className="conteneur">
            <h2 id="offres" className="t-titre">{t("offresTitre")}</h2>
            <article className="grid items-center gap-8 min-[900px]:grid-cols-[1fr_1.1fr] min-[900px]:gap-14" style={{ marginTop: 40 }}>
              <div>
                <p className="etat">{t("devizlyEtat")}</p>
                <h3 className="t-titre" style={{ marginTop: 10, fontSize: "clamp(1.75rem, 3.4vw, 2.5rem)" }}>Devizly</h3>
                <p className="t-sous-titre" style={{ marginTop: 10 }}>{t("devizlyPhrase")}</p>
                <p style={{ marginTop: 10, color: "var(--doux)" }}>{t("devizlyTexte")}</p>
                <div style={{ marginTop: 16 }}><LienSec href="/devizly">{t("devizlyLien")}</LienSec></div>
              </div>
              <figure style={{ margin: 0 }}>
                <Devis3D apercu alt={t("d3Alt")} legende="" />
                <div className="doc d3-repli"><img src="/da/devizly-lignes.webp" width={1140} height={620} alt={fr ? "Les lignes d'un devis, mis en page par le modèle de Devizly" : "The lines of a quote, laid out by Devizly's template"} loading="lazy" decoding="async" /></div>
                <figcaption className="t-legende" style={{ marginTop: 10 }}>{tc("demo")} {fr ? "Un devis rendu par le modèle réel de Devizly ; prestations, agence et client inventés." : "A quote rendered by Devizly's real template; made-up services, agency and client."}</figcaption>
              </figure>
            </article>
            <div className="grid gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-10" style={{ marginTop: 56 }}>
              <article>
                <p className="etat">{t("vlogyzEtat")}</p>
                <h3 className="t-sous-titre" style={{ marginTop: 10, fontSize: "1.5rem", fontFamily: "var(--font-titre)", fontWeight: 560 }}>Vlogyz</h3>
                <p style={{ marginTop: 6, fontWeight: 600 }}>{t("vlogyzPhrase")}</p>
                <p style={{ marginTop: 6, color: "var(--doux)" }}>{t("vlogyzTexte")}</p>
                <figure style={{ margin: "16px 0 0" }}>
                  <Film nom="F4" vertical={false} description={t("vlogyzFilm")} pause={tc("pause")} lire={tc("lire")} son={{ activer: tc("sonActiver"), couper: tc("sonCouper"), legende: t("vlogyzLegende") }} />
                </figure>
                <div style={{ marginTop: 12 }}><LienSec href="/vlogyz">{t("vlogyzLien")}</LienSec></div>
              </article>
              <article>
                <p className="etat">{t("surMesureEtat")}</p>
                <h3 className="t-sous-titre" style={{ marginTop: 10, fontSize: "1.5rem", fontFamily: "var(--font-titre)", fontWeight: 560 }}>{t("surMesureNom")}</h3>
                <p style={{ marginTop: 6, fontWeight: 600 }}>{t("surMesurePhrase")}</p>
                <p style={{ marginTop: 6, color: "var(--doux)" }}>{t("surMesureTexte")}</p>
                <figure style={{ margin: "16px 0 0" }}>
                  <img className="gros-plan" src="/da/projet7-devis.webp" width={780} height={664} alt={t("e3Alt")} loading="lazy" decoding="async" style={{ aspectRatio: "16 / 9", objectFit: "cover", objectPosition: "top" }} />
                  <figcaption className="t-legende" style={{ marginTop: 10 }}>{tc("invente")} {fr ? "Maquette de l'outil tel qu'il est visé, sur une agence inventée." : "Mock-up of the tool as intended, on a made-up agency. The screens are in French."}</figcaption>
                </figure>
                <div style={{ marginTop: 12 }}><LienSec href="/sur-mesure">{t("surMesureLien")}</LienSec></div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. Le principe, montré : une étape par écran */}
        <section className="section" aria-labelledby="recit">
          <div className="conteneur">
            <h2 id="recit" className="t-titre" style={{ maxWidth: "18em" }}>{t("recitTitre")}</h2>
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("recitChapeau")}</p>
            <div style={{ marginTop: 40 }}>
              <Pages3D
                feuilles={[P_MESSAGE, P_FICHE, P_DEVIS]}
                cles={clesProjet(["message", "fiche", "devis"])}
                alt={fr ? "Trois vues de la maquette de l'outil tel qu'il est visé, sur une demande inventée, posées comme des feuilles : le message de la cliente, la fiche de demande remplie, puis le devis calculé avec la grille de l'agence" : "Three views of the mock-up of the tool as intended, on a made-up request, laid out as sheets: the client's message, the filled-in request form, then the quote priced with the agency's rates"}
                legende={t("recitLegende")}
              >
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {etapes.map((e, i) => (
                    <li key={e.titre} className="d3-etape">
                      <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{i + 1} / 3</p>
                      <h3 className="t-sous-titre" style={{ marginTop: 6, fontSize: "1.5rem" }}>{e.titre}</h3>
                      <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "32em" }}>{e.texte}</p>
                      <figure className="d3-mobile" style={{ margin: "16px 0 0" }}>
                        <img className="gros-plan" src={e.img} width={e.w} height={e.h} alt={e.alt} loading="lazy" decoding="async" />
                        <figcaption className="t-legende" style={{ marginTop: 8 }}>{tc("invente")}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </Pages3D>
            </div>
            <div style={{ marginTop: 8 }}><LienSec href="/sur-mesure">{t("recitLien")}</LienSec></div>
          </div>
        </section>

        {/* 4. On démarre, et on vous le dit */}
        <div className="section-table"><Confiance titre={t("confianceTitre")} /></div>

        {/* 5. La méthode, en bref */}
        <section className="section" aria-labelledby="methode-bref">
          <div className="conteneur">
            <h2 id="methode-bref" className="t-titre">{t("methodeTitre")}</h2>
            <ol className="grid gap-0 min-[900px]:grid-cols-4 min-[900px]:gap-6" style={{ listStyle: "none", padding: 0, margin: "32px 0 0" }}>
              {[1, 2, 3, 4].map((n) => (
                <li key={n} style={{ borderTop: "2px solid var(--encre)", padding: "16px 0 20px" }}>
                  <p className="t-legende" style={{ fontWeight: 600 }}>{tm("etape", { n })}</p>
                  <h3 style={{ marginTop: 6, fontWeight: 600, fontSize: "1.0625rem" }}>{tm(`s${n}Titre`)}</h3>
                  <p className="t-legende" style={{ marginTop: 10 }}>{tm("enMain")}</p>
                  <p style={{ marginTop: 2 }}>{tm(`s${n}Doc`)}</p>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 8 }}><LienSec href="/methode">{t("methodeLien")}</LienSec></div>
          </div>
        </section>

        {/* 6. Les métiers */}
        <section id="metiers" className="section section-table" aria-labelledby="metiers-titre">
          <div className="conteneur">
            <h2 id="metiers-titre" className="t-titre">{t("metiersTitre")}</h2>
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("metiersChapeau")}</p>
            <ExemplesMetiers metiers={exemples} legende={te("legende")} etiquette={t("metiersOnglets")} pause={tc("pause")} lire={tc("lire")} />
          </div>
        </section>

        <FAQ />
        <Appel titre={t("appelTitre")} texte={t("appelTexte")} />
      </main>
      <Footer />
      <JsonLd data={[webPageSchema, faqSchema, breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: homeUrl }])]} />
    </>
  );
}
