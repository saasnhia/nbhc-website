import type { Metadata } from "next";
import { localeCanonical } from "../../../lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === "fr";

  const title = isFr
    ? "Automatisation pour agence de voyage : demandes, devis, relances"
    : "Automation for travel agencies: requests, quotes, follow-ups";
  const description = isFr
    ? "Un outil sur mesure pour une agence de voyage : la demande du client rangée dans votre fiche, un devis préparé avec vos circuits et vos tarifs, des relances préparées. Vous validez tout."
    : "A custom tool for a travel agency: the client's request sorted into your form, a quote drafted with your tours and rates, follow-ups drafted for you. You sign off on everything.";

  return {
    title,
    description,
    keywords: isFr
      ? [
          "automatisation agence de voyage",
          "devis agence de voyage",
          "logiciel sur mesure agence de voyage",
        ]
      : ["travel agency automation", "travel agency quotes"],
    alternates: localeCanonical(locale, "/automatisation-agence-de-voyage"),
    openGraph: {
      title,
      description,
      url: `https://www.nbhc.fr/${locale}/automatisation-agence-de-voyage`,
      type: "website",
      siteName: "NBHC",
      locale: isFr ? "fr_FR" : "en_US",
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: "NBHC — Automatisation agence de voyage" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.nbhc.fr/og-image.png"],
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
