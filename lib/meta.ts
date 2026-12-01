import type { Metadata } from "next";
import { localeCanonical } from "./schema";

/* Métadonnées d'une page refaite : canonical et hreflang sur www.nbhc.fr,
   Open Graph et Twitter alignés sur le titre et la description. */
export function metaPage(locale: string, chemin: string, title: string, description: string): Metadata {
  const url = `https://www.nbhc.fr/${locale}${chemin}`;
  return {
    title,
    description,
    alternates: localeCanonical(locale, chemin),
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "NBHC",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["https://www.nbhc.fr/og-image.png"] },
  };
}
