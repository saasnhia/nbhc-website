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
    title: isFr ? "Mentions légales — NBHC" : "Legal notice — NBHC",
    description: isFr
      ? "Mentions légales du site nbhc.fr — SAS NBHC (SIREN 102 637 899), logiciels métier et outils sur mesure."
      : "Legal notice for nbhc.fr — SAS NBHC (SIREN 102 637 899), business software and custom tools.",
    alternates: localeCanonical(locale, "/mentions-legales"),
    robots: { index: true, follow: true },
  };
}

export default async function MentionsLegales({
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
        Mentions légales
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
          Éditeur du site
        </h2>
        <p>
          <strong style={{ color: "var(--text)" }}>SAS NBHC</strong>
          <br />
          SAS au capital de 500,00 €
          <br />
          SIREN : 102 637 899 · RCS Chalon-sur-Saône 102 637 899
          <br />
          Siège social : 55 Rue Henri Clément, 71100 Saint-Rémy
          <br />
          Email :{" "}
          <a
            href="mailto:contact@nbhc.fr"
            style={{ color: "var(--gold)", textDecoration: "none" }}
          >
            contact@nbhc.fr
          </a>
          <br />
          Activité : logiciels métier et outils sur mesure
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
          Directeur de la publication
        </h2>
        <p>Haroun CHIKH, en qualité de représentant légal de la SAS NBHC.</p>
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
          Hébergement
        </h2>
        <p>
          <strong style={{ color: "var(--text)" }}>Vercel Inc.</strong>
          <br />
          440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis
          <br />
          Contact publié par Vercel : privacy@vercel.com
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
          L&apos;ensemble du contenu de ce site (textes, images, logos, design,
          code source) est la propriété exclusive de la SAS NBHC ou de ses
          partenaires. Toute reproduction, représentation, modification ou
          exploitation, totale ou partielle, sans autorisation écrite préalable,
          est strictement interdite.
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
          Limitation de responsabilité
        </h2>
        <p>
          NBHC s&apos;efforce d&apos;assurer l&apos;exactitude des informations
          publiées sur ce site. Toutefois, NBHC ne saurait être tenue
          responsable des erreurs, omissions ou des résultats obtenus suite a
          l&apos;utilisation de ces informations. L&apos;accès au site peut être
          interrompu à tout moment pour des raisons de maintenance ou de force
          majeure, sans que NBHC puisse en être tenue responsable.
        </p>
      </section>
    </main>
    <Footer />
    </>
  );
}
