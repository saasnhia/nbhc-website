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
    ? "Contact — Diagnostic gratuit 30 min · NBHC"
    : "Contact — Free 30-min diagnostic · NBHC";
  const description = isFr
    ? "Premier échange de 30 minutes, gratuit. Vous montrez ce qui se refait à la main chez vous ; on vous dit si un outil peut le prendre en charge."
    : "First 30-minute call, free. You show what gets redone by hand; we tell you whether a tool can take it on.";

  return {
    title,
    description,
    alternates: localeCanonical(locale, "/contact"),
    openGraph: {
      title,
      description,
      url: `https://www.nbhc.fr/${locale}/contact`,
      type: "website",
      siteName: "NBHC",
      locale: isFr ? "fr_FR" : "en_US",
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: "NBHC Contact" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.nbhc.fr/og-image.png"],
    },
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
