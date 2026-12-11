import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Pages3D from "@/components/da/Pages3D";
import { P_MESSAGE, P_FICHE, P_DEVIS, P_ENVOI, clesProjet } from "@/components/da/projet3d";
import Film from "@/components/da/Film";
import { Appel, Confiance, Frise, Prix } from "@/components/da/Blocs";
import SceneAtelier from "@/components/immersif/SceneAtelier";
import SceneEmboitement from "@/components/immersif/SceneEmboitement";
import FeuilleMonte from "@/components/immersif/FeuilleMonte";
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
  // Passe téléphone (11/12/2026) : les images de cette liste ne se voient qu'au téléphone (.d3-mobile) ;
  // ce sont les gros plans lisibles de F5 (voir components/immersif/SceneAtelier.tsx, IMAGES).
  const montrer = [
    { titre: t("m1Titre"), texte: t("m1Texte"), img: "/da/projet-tel-message.webp", alt: ta("e1Alt"), w: 672, h: 736 },
    { titre: t("m2bTitre"), texte: t("m2bTexte"), img: "/da/projet-tel-fiche.webp", alt: ta("e2Alt"), w: 672, h: 936 },
    { titre: t("m2Titre"), texte: t("m2Texte"), img: "/da/projet-tel-devis.webp", alt: t("m2Alt"), w: 672, h: 760 },
    { titre: t("m3Titre"), texte: t("m3Texte"), img: "/da/projet-tel-envoi.webp", alt: t("m3Alt"), w: 672, h: 292 },
  ];

  /* « L'outil prépare. Vous validez. » : les deux dernières phrases de recitTitre, comme à l'accueil. */
  const fin = ta("recitTitre").split(/(?<=\.)\s+/).slice(-2);

  return (
    <>
      <Nav />
      <main className="main-immersif">
        {/* Direction immersive §4 : le haut est « L'atelier » (le même film que l'accueil, déjà en cache), puis l'emboîtement F7 et l'état du projet. */}
        {/* Passe téléphone (11/12/2026) : au téléphone, les quatre cartes de la scène sortent de cette page ;
            le film F5 et les quatre étapes de « Ce que l'outil doit faire » les montrent juste après (trois fois la même suite sinon). */}
        <SceneAtelier
          vers="projet"
          titreId="sur-mesure-titre"
          cartesTelephone={false}
          t={{
            surtitre: t("etat"),
            titre: t("titre"),
            chapeau: t("chapeau"),
            cta: { href: CALENDLY_URL, texte: tc("cta") },
            note: tc("ctaNote"),
            cartes: [
              { titre: t("m1Titre"), texte: t("m1Texte"), alt: ta("e1Alt") },
              { titre: t("m2bTitre"), texte: t("m2bTexte"), alt: ta("e2Alt") },
              { titre: t("m2Titre") + ".", texte: t("m2Texte"), alt: t("m2Alt") },
            ],
            fin,
            finAlt: "",
            etapes: ta.raw("filEtapes") as string[],
            legende: ta("heroAtelierLegende"),
            description: ta("heroAtelierFilm"),
            passer: ta("passer"),
            ouvertureAlt: "",
          }}
        />

        <SceneEmboitement
          titreId="emboitement-titre"
          etat={t("projetEtat")}
          nom={ta("surMesureNom") + "."}
          phrase={ta("surMesurePhrase").split(/(?<=\.)\s+/)[0]}
          texte={ta("surMesureTexte")}
          lien={{ href: "#projet", texte: t("frise") }}
          description={ta("heroF7Film")}
          altCreux=""
          altFin=""
        />

        <FeuilleMonte chevauche>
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

        <Prix />
        <div className="section-table"><Confiance /></div>
        <Appel titre={t("appelTitre")} texte={t("appelTexte")} />
        </FeuilleMonte>
      </main>
      <Footer />
      <JsonLd data={[breadcrumbSchema([{ name: fr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` }, { name: fr ? "Sur mesure" : "Custom", url: `https://www.nbhc.fr/${locale}/sur-mesure` }])]} />
    </>
  );
}
