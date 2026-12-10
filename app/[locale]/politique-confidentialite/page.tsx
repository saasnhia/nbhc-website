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
    title: isFr ? "Politique de confidentialité — NBHC" : "Privacy policy — NBHC",
    description: isFr
      ? "Protection des données personnelles, RGPD, cookies — NBHC."
      : "Personal data protection, GDPR, cookies — NBHC.",
    alternates: localeCanonical(locale, "/politique-confidentialite"),
    robots: { index: true, follow: true },
  };
}

export default async function PolitiqueConfidentialite({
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
        Politique de confidentialité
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
          Responsable du traitement
        </h2>
        <p>
          Le responsable du traitement des données personnelles est la SAS NBHC,
          55 Rue Henri Clément, 71100 Saint-Rémy.
          <br />
          Contact :{" "}
          <a
            href="mailto:contact@nbhc.fr"
            style={{ color: "var(--gold)", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.2em", textDecorationColor: "var(--or)" }}
          >
            contact@nbhc.fr
          </a>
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
          Données collectées
        </h2>
        <ul style={{ paddingLeft: 20, listStyleType: "disc" }}>
          <li>
            <strong style={{ color: "var(--text)" }}>
              Prise de contact :
            </strong>{" "}
            nom, adresse email, et ce que vous choisissez d&apos;écrire (par email ou lors de la prise de rendez-vous).
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>
              Utilisation des services SaaS :
            </strong>{" "}
            données de compte, données d&apos;usage, contenus générés par
            l&apos;utilisateur.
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
          Finalités du traitement
        </h2>
        <ul style={{ paddingLeft: 20, listStyleType: "disc" }}>
          <li>Répondre aux demandes reçues par email ou lors de la prise de rendez-vous.</li>
          <li>
            Fournir et maintenir les services SaaS (Devizly, Vlogyz) et les
            workflows IA sur mesure.
          </li>
          <li>Améliorer nos services et l&apos;expérience utilisateur.</li>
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
          Base légale
        </h2>
        <ul style={{ paddingLeft: 20, listStyleType: "disc" }}>
          <li>
            <strong style={{ color: "var(--text)" }}>Consentement</strong> pour
            la prise de contact.
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>
              Exécution du contrat
            </strong>{" "}
            pour la fourniture des services SaaS.
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>Interet legitime</strong>{" "}
            pour l&apos;amélioration des services.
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
          Durée de conservation
        </h2>
        <ul style={{ paddingLeft: 20, listStyleType: "disc" }}>
          <li>
            <strong style={{ color: "var(--text)" }}>
              Données de contact :
            </strong>{" "}
            3 ans après le dernier contact.
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>Donnees SaaS :</strong>{" "}
            pendant la durée du contrat, puis supprimées dans les 30 jours
            suivant la clôture du compte.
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
          Hébergement des données
        </h2>
        <ul style={{ paddingLeft: 20, listStyleType: "disc" }}>
          <li>
            <strong style={{ color: "var(--text)" }}>Supabase</strong> (base de donnees et authentification).
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>Hetzner Online GmbH</strong>{" "}
            (infrastructure serveur).
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>Vercel Inc.</strong> (États-Unis) : hébergement front-end, CDN.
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
          Services appelés par ce site
        </h2>
        <ul style={{ paddingLeft: 20, listStyleType: "disc" }}>
          <li>
            <strong style={{ color: "var(--text)" }}>Vercel Inc.</strong> : hébergement et diffusion du site.{" "}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.2em", textDecorationColor: "var(--or)" }}>Politique de confidentialité de Vercel</a>
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>Calendly</strong> : prise de rendez-vous, par les liens « Prendre rendez-vous » et « Réserver un créneau » du site.{" "}
            <a href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.2em", textDecorationColor: "var(--or)" }}>Politique de confidentialité de Calendly</a>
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
          Vos droits (RGPD)
        </h2>
        <p>
          Conformément au Règlement Général sur la Protection des Données
          (RGPD), vous disposez des droits suivants :
        </p>
        <ul style={{ paddingLeft: 20, listStyleType: "disc", marginTop: 12 }}>
          <li>Droit d&apos;accès à vos données personnelles</li>
          <li>Droit de rectification</li>
          <li>Droit à l&apos;effacement (droit à l&apos;oubli)</li>
          <li>Droit à la portabilité des données</li>
          <li>Droit à la limitation du traitement</li>
          <li>Droit d&apos;opposition</li>
        </ul>
        <p style={{ marginTop: 12 }}>
          Pour exercer ces droits, contactez-nous a{" "}
          <a
            href="mailto:contact@nbhc.fr"
            style={{ color: "var(--gold)", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.2em", textDecorationColor: "var(--or)" }}
          >
            contact@nbhc.fr
          </a>
          . Vous pouvez également introduire une réclamation auprès de la CNIL.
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
          Cookies
        </h2>
        <p>
          Ce site utilise uniquement des cookies fonctionnels strictement
          nécessaires au bon fonctionnement du service. Aucun cookie de tracking
          tiers n&apos;est utilise.
        </p>
      </section>
    </main>
    <Footer />
    </>
  );
}
