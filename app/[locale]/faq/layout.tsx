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
    ? "FAQ · NBHC — Logiciels métier et outils sur mesure"
    : "FAQ · NBHC — Business software and custom tools";
  const description = isFr
    ? "Les questions qu’on nous pose sur NBHC, Devizly, Vlogyz et les outils sur mesure."
    : "The questions we get asked about NBHC, Devizly, Vlogyz and custom tools.";

  return {
    title,
    description,
    alternates: localeCanonical(locale, "/faq"),
    openGraph: {
      title,
      description,
      url: `https://www.nbhc.fr/${locale}/faq`,
      type: "website",
      siteName: "NBHC",
      locale: isFr ? "fr_FR" : "en_US",
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: "NBHC FAQ" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.nbhc.fr/og-image.png"],
    },
  };
}

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
