import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Pages3D, { type ClePages } from "@/components/da/Pages3D";
import TitreLignes from "@/components/immersif/TitreLignes";
import { breadcrumbSchema } from "@/lib/schema";
import { metaPage } from "@/lib/meta";

/* LE GUIDE (G1, puis H1 du 03/12/2026). Une page propre, pour les étudiants :
   nbhc.fr montre qui l'édite, le guide se vendra sur son propre site. En
   préparation : ni prix, ni lien d'achat, ni nom de produit (le nom n'est pas
   choisi). L'origine de la méthode et ses chiffres restent sur le site du
   guide (H1). Visuels : captures existantes du guide, sur son jeu fictif
   (Camille Exemple). Aucun visage. */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "da.guide" });
  return metaPage(locale, "/guide", t("metaTitre"), t("metaDescription"));
}

const PIECES = [
  { n: 1, h: 327 }, { n: 2, h: 288 }, { n: 3, h: 428 }, { n: 4, h: 481 },
  { n: 5, h: 288 }, { n: 6, h: 418 }, { n: 7, h: 413 },
] as const;

/* Le récit en volume (H1, moteur de H3) : les sept cartes du guide, prises
   dans ses captures 1440 existantes, tournent comme des pages, une par étape.
   De face au milieu de chaque étape ; de trois quarts pendant que la page
   tourne (l'épaisseur se voit). */
const N = 7;
const CLES: ClePages[] = (() => {
  const c: ClePages[] = [];
  const face = { rx: 0, ry: 0, rz: 0, s: 0.82, fx: 0.5, fy: 0.5 };
  for (let i = 0; i < N; i++) {
    const a = i / N, m = (i + 0.5) / N;
    if (i > 0) c.push({ ...face, p: a, page: i - 0.5, rx: 8, ry: i % 2 ? -20 : 20, rz: i % 2 ? -1.5 : 1.5, s: 0.76 });
    else c.push({ ...face, p: 0, rx: 10, ry: 22, rz: 1.5, s: 0.76, page: 0 });
    c.push({ ...face, p: a + 0.3 / N, page: i });
    c.push({ ...face, p: m + 0.2 / N, page: i });
  }
  c.push({ ...face, p: 1, page: N - 1, rx: 6, ry: -14, s: 0.78 });
  return c;
})();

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
              <p className="t-sous-titre" style={{ fontSize: "1.125rem" }}>{t("public")}</p>
              <p className="etat" style={{ marginTop: 14 }}>{t("etat")}</p>
              <h1 className="t-display" style={{ marginTop: 14 }}>{t("titre")}</h1>
              <p className="t-chapeau" style={{ marginTop: 20 }}>{t("chapeau")}</p>
              {/* Le nom du guide, en texte simple, sans lien : son site est privé (passe 9). */}
              <p className="t-legende" style={{ marginTop: 16, fontWeight: 600, color: "var(--encre)" }}>{t("nom")}</p>
              <p className="t-legende" style={{ marginTop: 6 }}>{t("independant")}</p>
              <p className="t-legende" style={{ marginTop: 6 }}>{t("statut")}</p>
              <p style={{ marginTop: 16, color: "var(--doux)" }}>{t("pourquoi")}</p>
            </div>
            <figure style={{ margin: 0, justifySelf: "center" }}>
              <img className="gros-plan" src="/da/guide/piece-5-grand.webp" width={541} height={256} alt={t("heroAlt")} decoding="async" />
              <figcaption className="t-legende" style={{ marginTop: 10, maxWidth: 361 }}>{t("heroLegende")}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section section-table" aria-labelledby="pieces">
          <div className="conteneur">
            <TitreLignes id="pieces" className="t-titre" style={{ maxWidth: "18em" }} lignes={[t("piecesTitre")]} />
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("piecesChapeau")}</p>
            <div style={{ marginTop: 40 }}>
              <Pages3D
                feuilles={pieces.map((p) => ({ src: `/da/3d/guide-${p.n}.webp`, w: 546, h: 506 }))}
                cles={CLES}
                alt={fr ? "Les sept pièces du guide, des captures de son site sur un exemple inventé, qui se tournent comme des pages, une par étape" : "The seven pieces of the guide, screenshots of its site on a made-up example, turning like pages, one per step"}
                legende={t("piecesLegende")}
              >
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {pieces.map((p, i) => (
                    <li key={p.titre} className="d3-etape">
                      <p className="t-legende" style={{ fontWeight: 600, color: "var(--or-texte)" }}>{i + 1} / {pieces.length}</p>
                      <h3 className="t-sous-titre" style={{ marginTop: 6, fontSize: "1.5rem" }}>{p.titre}</h3>
                      <p style={{ marginTop: 8, color: "var(--doux)", fontSize: "1.0625rem", maxWidth: "32em" }}>{p.texte}</p>
                      <figure className="d3-mobile" style={{ margin: "16px 0 0" }}>
                        <img className="gros-plan guide-piece" src={p.img} width={361} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
                        <figcaption className="t-legende" style={{ marginTop: 8 }}>{fr ? "Exemple inventé." : "Made-up example."}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </Pages3D>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="vous">
          <div className="conteneur" style={{ maxWidth: 860 }}>
            <TitreLignes id="vous" className="t-titre" lignes={[t("vousTitre")]} />
            <p className="t-chapeau" style={{ marginTop: 14 }}>{t("vousTexte")}</p>
            <p className="t-legende" style={{ marginTop: 16 }}>{t("prerequis")}</p>
            <p className="t-legende" style={{ marginTop: 6 }}>{t("independant")}</p>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={[breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: fr ? "Le guide" : "The guide", url: `https://www.nbhc.fr/${locale}/guide` }])]} />
    </>
  );
}
