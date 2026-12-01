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
    ? "Automatisation IA pour opticiens | NBHC"
    : "AI automation for opticians | NBHC";
  const description = isFr
    ? "Notification de commande prête et stock multi-boutiques : NBHC prépare, vous restez l'opticien qui examine, conseille et vend. Premier échange de 30 minutes, gratuit."
    : "Ready-for-pickup notifications and multi-store stock sync: NBHC prepares, you stay the optician who examines, advises and sells. First 30-minute call, free.";

  return {
    title,
    description,
    keywords: isFr
      ? [
          "automatisation opticien IA",
          "automatisation magasin optique",
          "stock multi-boutiques opticien",
        ]
      : ["AI automation optician", "optical store automation"],
    alternates: localeCanonical(locale, "/automatisation-opticien"),
    openGraph: {
      title,
      description,
      url: `https://www.nbhc.fr/${locale}/automatisation-opticien`,
      type: "website",
      siteName: "NBHC",
      locale: isFr ? "fr_FR" : "en_US",
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: "NBHC — Automatisation opticien" }],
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
