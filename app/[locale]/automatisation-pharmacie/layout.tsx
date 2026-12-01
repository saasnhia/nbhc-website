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
    ? "Automatisation IA pour officines de pharmacie | NBHC"
    : "AI automation for pharmacies | NBHC";
  const description = isFr
    ? "Alertes de rupture d'approvisionnement et préparation d'une inspection qualité : NBHC prépare, vous restez le pharmacien qui décide. Premier échange de 30 minutes, gratuit."
    : "Supply shortage alerts and quality inspection prep: NBHC prepares, you stay the pharmacist who decides. First 30-minute call, free.";

  return {
    title,
    description,
    keywords: isFr
      ? [
          "automatisation pharmacie IA",
          "alerte rupture stock pharmacie",
        ]
      : ["AI automation pharmacy",],
    alternates: localeCanonical(locale, "/automatisation-pharmacie"),
    openGraph: {
      title,
      description,
      url: `https://www.nbhc.fr/${locale}/automatisation-pharmacie`,
      type: "website",
      siteName: "NBHC",
      locale: isFr ? "fr_FR" : "en_US",
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: "NBHC — Automatisation pharmacie" }],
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
