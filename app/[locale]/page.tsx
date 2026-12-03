import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Film from "@/components/da/Film";
import Recit from "@/components/da/Recit";
import Devis3D from "@/components/da/Devis3D";
import { Appel, Confiance, LienSec } from "@/components/da/Blocs";
import { Link } from "@/i18n/navigation";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { CALENDLY_URL, METIERS } from "@/lib/metiers";

const QUESTIONS = [1, 2, 3, 4, 5] as const;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.accueil" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });
  const tm = await getTranslations({ locale, namespace: "da.methode" });
  const tFaq = await getTranslations({ locale, namespace: "faq" });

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
    { titre: t("e1Titre"), texte: t("e1Texte"), img: "/da/projet-demande.webp", alt: t("e1Alt"), w: 780, h: 700 },
    { titre: t("e2Titre"), texte: t("e2Texte"), img: "/da/projet-champs.webp", alt: t("e2Alt"), w: 780, h: 760 },
    { titre: t("e3Titre"), texte: t("e3Texte"), img: "/da/projet-manque.webp", alt: t("e3Alt"), w: 780, h: 1000 },
  ];

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        {/* 1. La position, et le produit au centre */}
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="conteneur grid items-center gap-10 min-[900px]:grid-cols-[1.05fr_1fr] min-[900px]:gap-14">
            <div className="hero-texte">
              <h1 className="t-display">{t("titre")}</h1>
              <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2" style={{ marginTop: 28 }}>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton">{tc("cta")}</a>
                <LienSec href="https://devizly.fr/demo" externe>{t("cta2")}</LienSec>
              </div>
              <p className="t-legende" style={{ marginTop: 10 }}>{tc("ctaNote")}</p>
              <figure className="hero-apercu" style={{ margin: 0 }}>
                <img src="/da/devizly-total.webp" width={960} height={340} alt={fr ? "Le total d'un devis produit par Devizly : 7 080,00 € TTC" : "The total of a quote produced by Devizly: €7,080.00 incl. VAT"} loading="lazy" decoding="async" />
                <figcaption className="t-legende" style={{ marginTop: 6 }}>{tc("demo")} {fr ? "Un devis Devizly, client inventé." : "A Devizly quote, made-up client."}</figcaption>
              </figure>
            </div>
            <figure style={{ margin: 0 }}>
              <Film nom="F1" description={t("heroFilm")} pause={tc("pause")} lire={tc("lire")} eager />
              <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("heroLegende")}</figcaption>
            </figure>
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
                <div className="doc d3-repli"><img src="/da/devizly-signe.webp" width={1100} height={640} alt={fr ? "L'encadré de signature d'un devis signé dans Devizly" : "The signature box of a quote signed in Devizly"} loading="lazy" decoding="async" /></div>
                <figcaption className="t-legende" style={{ marginTop: 10 }}>{tc("demo")} {fr ? "Un devis signé, sortie réelle de Devizly sur une agence et un client inventés." : "A signed quote, a real Devizly output for a made-up agency and client."}</figcaption>
              </figure>
            </article>
            <div className="grid gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-10" style={{ marginTop: 56 }}>
              <article>
                <p className="etat">{t("vlogyzEtat")}</p>
                <h3 className="t-sous-titre" style={{ marginTop: 10, fontSize: "1.5rem", fontFamily: "var(--font-titre)", fontWeight: 560 }}>Vlogyz</h3>
                <p style={{ marginTop: 6, fontWeight: 600 }}>{t("vlogyzPhrase")}</p>
                <p style={{ marginTop: 6, color: "var(--doux)" }}>{t("vlogyzTexte")}</p>
                <figure style={{ margin: "16px 0 0" }}>
                  <Film nom="F4" vertical={false} description={t("vlogyzFilm")} pause={tc("pause")} lire={tc("lire")} />
                  <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("vlogyzLegende")}</figcaption>
                </figure>
                <div style={{ marginTop: 12 }}><LienSec href="/vlogyz">{t("vlogyzLien")}</LienSec></div>
              </article>
              <article>
                <p className="etat">{t("surMesureEtat")}</p>
                <h3 className="t-sous-titre" style={{ marginTop: 10, fontSize: "1.5rem", fontFamily: "var(--font-titre)", fontWeight: 560 }}>{t("surMesureNom")}</h3>
                <p style={{ marginTop: 6, fontWeight: 600 }}>{t("surMesurePhrase")}</p>
                <p style={{ marginTop: 6, color: "var(--doux)" }}>{t("surMesureTexte")}</p>
                <figure style={{ margin: "16px 0 0" }}>
                  <img className="gros-plan" src="/da/projet-manque.webp" width={780} height={1000} alt={t("e3Alt")} loading="lazy" decoding="async" style={{ aspectRatio: "16 / 9", objectFit: "cover", objectPosition: "top" }} />
                  <figcaption className="t-legende" style={{ marginTop: 10 }}>{tc("invente")} {fr ? "La démonstration du projet en cours, sur une agence inventée." : "The demonstration of the project under way, on a made-up agency. The screens are in French."}</figcaption>
                </figure>
                <div style={{ marginTop: 12 }}><LienSec href="/sur-mesure">{t("surMesureLien")}</LienSec></div>
              </article>
            </div>
            <article className="grid items-center gap-8 min-[900px]:grid-cols-[1fr_1.1fr] min-[900px]:gap-14" style={{ marginTop: 56, paddingTop: 40, borderTop: "1px solid var(--ligne-forte)" }}>
              <div>
                <p className="etat">{t("guideEtat")}</p>
                <h3 className="t-sous-titre" style={{ marginTop: 10, fontSize: "1.5rem", fontFamily: "var(--font-titre)", fontWeight: 560 }}>{t("guideNom")}</h3>
                <p style={{ marginTop: 6, fontWeight: 600 }}>{t("guidePhrase")}</p>
                <p style={{ marginTop: 6, color: "var(--doux)" }}>{t("guideTexte")}</p>
                <div style={{ marginTop: 12 }}><LienSec href="/guide">{t("guideLien")}</LienSec></div>
              </div>
              <figure style={{ margin: 0 }}>
                <img className="gros-plan" src="/da/guide/piece-5-grand.webp" width={541} height={256} alt={fr ? "Une étape du guide : deux citations d'une page d'entreprise, l'une retrouvée mot pour mot, l'autre refusée" : "A step of the guide: two quotes from a company page, one found word for word, the other refused"} loading="lazy" decoding="async" />
                <figcaption className="t-legende" style={{ marginTop: 10 }}>{t("guideLegende")}</figcaption>
              </figure>
            </article>
          </div>
        </section>

        {/* 3. Le principe, montré : une étape par écran */}
        <section className="section" aria-labelledby="recit">
          <div className="conteneur">
            <h2 id="recit" className="t-titre" style={{ maxWidth: "18em" }}>{t("recitTitre")}</h2>
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("recitChapeau")}</p>
            <div style={{ marginTop: 40 }}>
              <Recit>
                <div className="recit-visuel">
                  <div className="vues">
                    {etapes.map((e, i) => (
                      <img key={e.img} data-vue={i} className="gros-plan" src={e.img} width={e.w} height={e.h} alt={e.alt} loading="lazy" decoding="async" style={{ maxHeight: "72vh", objectFit: "contain", objectPosition: "top" }} />
                    ))}
                  </div>
                  <p className="t-legende" style={{ marginTop: 10 }}>{t("recitLegende")}</p>
                </div>
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {etapes.map((e, i) => (
                    <li key={e.titre} className="recit-etape" style={{ padding: "8px 0 32px" }}>
                      <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{i + 1} / 3</p>
                      <h3 className="t-sous-titre" style={{ marginTop: 6, fontSize: "1.5rem" }}>{e.titre}</h3>
                      <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "32em" }}>{e.texte}</p>
                      <figure className="recit-mobile" style={{ margin: "16px 0 0" }}>
                        <img className="gros-plan" src={e.img} width={e.w} height={e.h} alt={e.alt} loading="lazy" decoding="async" />
                        <figcaption className="t-legende" style={{ marginTop: 8 }}>{tc("invente")}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </Recit>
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
            <ul className="grid gap-x-8 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3" style={{ listStyle: "none", padding: 0, margin: "28px 0 0" }}>
              {METIERS.map((m) => (
                <li key={m.slug} style={{ borderTop: "1px solid var(--ligne-forte)" }}>
                  <Link href={`/${m.slug}`} className="flex items-center justify-between" style={{ minHeight: 56, color: "var(--encre)", textDecoration: "none", fontSize: "1.0625rem", fontWeight: 500 }}>
                    <span>{fr ? m.fr : m.en}</span>
                    <span aria-hidden="true" style={{ color: "var(--or-texte)" }}>›</span>
                  </Link>
                </li>
              ))}
            </ul>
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
