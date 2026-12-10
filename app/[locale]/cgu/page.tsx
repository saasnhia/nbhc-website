import type { Metadata } from "next";
import Link from "next/link";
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
    title: isFr ? "Conditions Générales d'Utilisation — NBHC" : "Terms of Use — NBHC",
    description: isFr
      ? "CGU des plateformes SaaS éditées par NBHC — conditions d'accès et d'utilisation."
      : "Terms of Use for the SaaS platforms published by NBHC — access and usage conditions.",
    alternates: localeCanonical(locale, "/cgu"),
    robots: { index: true, follow: true },
  };
}

export default async function CGU({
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
        Conditions Générales d&apos;Utilisation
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
          Accès aux services
        </h2>
        <p>
          L&apos;accès aux plateformes SaaS éditées par NBHC (Devizly, Vlogyz)
          nécessite une inscription préalable. L&apos;utilisateur
          doit créer un compte personnel avec une adresse email valide. Chaque
          compte est strictement personnel et ne peut être partage avec des
          tiers.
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
          Obligations de l&apos;utilisateur
        </h2>
        <p>L&apos;utilisateur s&apos;engage à :</p>
        <ul style={{ paddingLeft: 20, listStyleType: "disc", marginTop: 12 }}>
          <li>
            Utiliser les services de manière licite et conforme aux présentes
            CGU.
          </li>
          <li>
            Ne pas tenter de procéder à du reverse engineering, décompilation ou
            désassemblage des plateformes.
          </li>
          <li>
            Ne pas surcharger volontairement les serveurs (attaques DDoS, abus
            d&apos;API, scraping massif).
          </li>
          <li>
            Garder ses identifiants de connexion confidentiels et être
            responsable de toute activité effectuée sous son compte.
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
          Données et confidentialité
        </h2>
        <p>
          Le traitement des données personnelles est décrit dans notre{" "}
          <Link
            href={`/${locale}/politique-confidentialite`}
            style={{ color: "var(--gold)", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.2em", textDecorationColor: "var(--or)" }}
          >
            Politique de confidentialité
          </Link>
          . En utilisant nos services, vous reconnaissez en avoir pris
          connaissance.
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
          L&apos;ensemble du code source, du design, des algorithmes, des
          marques et de tout élément constitutif des plateformes NBHC est la
          propriété exclusive de la SAS NBHC. Toute reproduction ou utilisation
          non autorisée est interdite.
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
          NBHC met tout en œuvre pour assurer la disponibilité de ses services.
          Toutefois, des interruptions peuvent survenir pour des raisons de
          maintenance programmée ou d&apos;incidents techniques. NBHC ne saurait
          être tenue responsable de pertes de données résultant d&apos;un cas de
          force majeure.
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
          Suspension de compte
        </h2>
        <p>
          En cas de violation des présentes CGU, NBHC se réserve le droit de
          suspendre ou de supprimer le compte de l&apos;utilisateur, avec
          notification préalable par email. En cas d&apos;urgence (atteinte à la
          sécurité des systèmes, activité frauduleuse), la suspension peut être
          immédiate et sans préavis.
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
          Modifications des CGU
        </h2>
        <p>
          NBHC se réserve le droit de modifier les présentes CGU à tout moment.
          Les utilisateurs seront notifiés des modifications au moins 30 jours
          avant leur entrée en vigueur. La poursuite de l&apos;utilisation des
          services après l&apos;entrée en vigueur des modifications vaut
          acceptation des nouvelles conditions.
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
        Dernière mise à jour : 30 mars 2026
      </p>
    </main>
    <Footer />
    </>
  );
}
