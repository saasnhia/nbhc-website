import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Recit from "@/components/da/Recit";
import { breadcrumbSchema } from "@/lib/schema";
import { metaPage } from "@/lib/meta";

/* LE GUIDE (décision G1 du 03/12/2026). En préparation : ni prix, ni lien
   d'achat, ni nom de produit (le nom n'est pas choisi). Visuels : captures
   existantes du guide, sur son jeu fictif (Camille Exemple). Aucun visage. */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "da.guide" });
  return metaPage(locale, "/guide", t("metaTitre"), t("metaDescription"));
}

const PIECES = [
  { n: 1, h: 327 }, { n: 2, h: 288 }, { n: 3, h: 428 }, { n: 4, h: 481 },
  { n: 5, h: 288 }, { n: 6, h: 418 }, { n: 7, h: 413 },
] as const;

export default async function PageGuide({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations({ locale, namespace: "da.guide" });

  const pieces = PIECES.map((p) => ({
    ...p,
    img: `/da/guide/piece-${p.n}.webp`,
    titre: t(`p${p.n}Titre`),
    texte: t(`p${p.n}Texte`),
    alt: t(`p${p.n}Alt`),
  }));

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="conteneur grid items-center gap-10 min-[900px]:grid-cols-[1.15fr_1fr] min-[900px]:gap-14">
            <div>
              <p className="etat">{t("etat")}</p>
              <h1 className="t-display" style={{ marginTop: 14 }}>{t("titre")}</h1>
              <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
              <p className="t-legende" style={{ marginTop: 16 }}>{t("statut")}</p>
              <p className="t-legende" style={{ marginTop: 6 }}>{t("independant")}</p>
            </div>
            <figure style={{ margin: 0, justifySelf: "center" }}>
              <img className="gros-plan" src="/da/guide/piece-5-grand.webp" width={541} height={256} alt={t("heroAlt")} decoding="async" />
              <figcaption className="t-legende" style={{ marginTop: 10, maxWidth: 361 }}>{t("heroLegende")}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section section-table" aria-labelledby="pieces">
          <div className="conteneur">
            <h2 id="pieces" className="t-titre" style={{ maxWidth: "18em" }}>{t("piecesTitre")}</h2>
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("piecesChapeau")}</p>
            <div style={{ marginTop: 40 }}>
              <Recit>
                <div className="recit-visuel">
                  <div className="vues feuille-guide">
                    {pieces.map((p, i) => (
                      <img key={p.img} data-vue={i} className="gros-plan guide-piece" src={p.img} width={361} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
                    ))}
                  </div>
                  <p className="t-legende" style={{ marginTop: 10, maxWidth: 420 }}>{t("piecesLegende")}</p>
                </div>
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {pieces.map((p, i) => (
                    <li key={p.titre} className="recit-etape" style={{ padding: "8px 0 32px" }}>
                      <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{i + 1} / {pieces.length}</p>
                      <h3 className="t-sous-titre" style={{ marginTop: 6, fontSize: "1.5rem" }}>{p.titre}</h3>
                      <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "32em" }}>{p.texte}</p>
                      <figure className="recit-mobile" style={{ margin: "16px 0 0" }}>
                        <img className="gros-plan guide-piece" src={p.img} width={361} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
                        <figcaption className="t-legende" style={{ marginTop: 8 }}>{fr ? "Exemple inventé." : "Made-up example."}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </Recit>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="origine">
          <div className="conteneur grid gap-10 min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:gap-16">
            <div>
              <h2 id="origine" className="t-titre">{t("origineTitre")}</h2>
              <p className="t-chapeau" style={{ marginTop: 14 }}>{t("origineTexte")}</p>
              <p className="t-legende" style={{ marginTop: 8 }}>{t("origineSource")}</p>
              <p style={{ marginTop: 16, fontSize: "1.0625rem" }}>{t("erreursTexte")}</p>
            </div>
            <aside aria-labelledby="vous" style={{ alignSelf: "start", background: "var(--feuille)", borderRadius: 12, padding: 24, border: "1px solid var(--ligne)" }}>
              <h2 id="vous" className="t-sous-titre">{t("vousTitre")}</h2>
              <p style={{ marginTop: 10, fontSize: "1.0625rem" }}>{t("vousTexte")}</p>
              <p className="t-legende" style={{ marginTop: 14 }}>{t("prerequis")}</p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={[breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: fr ? "Le guide" : "The guide", url: `https://www.nbhc.fr/${locale}/guide` }])]} />
    </>
  );
}
