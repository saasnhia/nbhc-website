import type { Metadata } from "next";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import { localeCanonical } from "../../../lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === "fr";
  return {
    title: isFr ? "Conditions Générales de Vente — NBHC" : "Terms of Sale — NBHC",
    description: isFr
      ? "Conditions générales de vente des services édités par NBHC, dont Devizly."
      : "Terms of sale for the services published by NBHC, including Devizly.",
    alternates: localeCanonical(locale, "/cgv"),
    robots: { index: true, follow: true },
  };
}

export default async function CGV({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
    <Nav />
    <main
      lang={locale === "en" ? "fr" : undefined}
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: "140px 40px 96px",
        background: "var(--bg)",
        color: "var(--text-muted)",
        lineHeight: 1.8,
      }}
    >
      <style>{`
        @media (max-width: 600px) {
          main { padding: 112px 20px 64px !important; }
        }
      `}</style>



      {/* Sous /en : la page n'est publiée qu'en français (passe 9, C15) ; le
          contenu garde lang="fr" (porté par <main>), cette phrase lang="en". */}
      {locale === "en" && (
        <p lang="en" style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: 24 }}>
          This page is published in French only. The French version is the legal reference.
        </p>
      )}
      <h1
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(1.75rem, 4.2vw, 3rem)",
          fontWeight: 560,
          color: "var(--text)",
          lineHeight: 1.1,
          marginBottom: 48,
        }}
      >
        Conditions Générales de Vente
      </h1>

      <section style={{ marginBottom: 40 }}>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Objet
        </h2>
        <p>
          Les présentes Conditions Générales de Vente (CGV) régissent la vente
          de licences d&apos;accès aux plateformes SaaS éditées par la SAS NBHC,
          notamment Devizly (Vlogyz n&apos;est pas encore ouvert au public). Toute souscription à un
          service implique l&apos;acceptation sans réserve des présentes CGV.
        </p>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Prix et paiement
        </h2>
        <ul style={{ paddingLeft: 20, listStyleType: "disc" }}>
          <li>Les prix sont ceux affichés sur la page de chaque service (par exemple devizly.fr). Le site nbhc.fr n&apos;affiche aucun prix.</li>
          <li>
            Le paiement s&apos;effectue par carte bancaire via Stripe.
          </li>
          <li>
            Les abonnements sont disponibles en formule mensuelle ou annuelle.
          </li>
          <li>
            La facturation est automatique au début de chaque période de
            renouvellement.
          </li>
        </ul>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Droit de rétractation
        </h2>
        <p>
          Conformément au Code de la consommation, les consommateurs (B2C)
          disposent d&apos;un délai de 14 jours à compter de la souscription
          pour exercer leur droit de rétractation, sans avoir à justifier de
          motifs.
        </p>
        <p style={{ marginTop: 12 }}>
          Pour exercer ce droit, envoyez votre demande par email a{" "}
          <a
            href="mailto:contact@nbhc.fr"
            style={{ color: "var(--gold)", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.2em", textDecorationColor: "var(--or)" }}
          >
            contact@nbhc.fr
          </a>
          .
        </p>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Résiliation
        </h2>
        <p>
          L&apos;utilisateur peut résilier son abonnement à tout moment depuis
          son espace client. La résiliation prend effet à la fin de la période
          d&apos;abonnement en cours. Aucun remboursement au prorata ne sera
          effectué pour la période restante.
        </p>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Propriété intellectuelle
        </h2>
        <p>
          NBHC conserve l&apos;intégralité des droits de propriété
          intellectuelle sur ses plateformes, incluant le code source, le design,
          les algorithmes et les marques. L&apos;utilisateur conserve
          l&apos;entière propriété de ses données et des contenus générés via
          les services.
        </p>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Responsabilité
        </h2>
        <p>
          NBHC est soumise à une obligation de moyens. Les services SaaS
          intégrant des fonctionnalités d&apos;intelligence artificielle, NBHC
          ne garantit pas un résultat spécifique sur les outputs générés par
          l&apos;IA. L&apos;utilisateur reste responsable de la vérification et
          de l&apos;utilisation des contenus générés.
        </p>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Loi applicable et juridiction compétente
        </h2>
        <p>
          Les présentes CGV sont soumises au droit français. En cas de litige,
          et après tentative de résolution amiable, le Tribunal de Commerce de
          Mâcon (Saône-et-Loire) sera seul compétent.
        </p>
      </section>

      <p
        style={{
          fontSize: "0.8125rem",
          color: "var(--text-dim)",
          marginTop: 48,
          fontStyle: "italic",
        }}
      >
        Dernière mise à jour : 30 novembre 2026
      </p>
    </main>
    <Footer />
    </>
  );
}
