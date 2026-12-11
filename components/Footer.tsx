import { useLocale, useTranslations } from "next-intl";
import { Link } from "../i18n/navigation";
import Logo from "./Logo";
import { CALENDLY_URL, METIERS } from "../lib/metiers";

type Lien = { href: string; label: string; externe?: boolean };

function Colonne({ titre, liens }: { titre: string; liens: Lien[] }) {
  return (
    <div>
      <h2 className="t-legende" style={{ fontWeight: 600, color: "var(--encre)", marginBottom: 12 }}>{titre}</h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 4 }}>
        {liens.map((l) => (
          <li key={l.href + l.label}>
            {l.externe || l.href.startsWith("mailto:") ? (
              <a href={l.href} target={l.externe ? "_blank" : undefined} rel={l.externe ? "noopener noreferrer" : undefined} className="inline-flex items-center" style={{ minHeight: 36, color: "var(--doux)", fontSize: "0.9375rem", textDecoration: "none" }}>
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="inline-flex items-center" style={{ minHeight: 36, color: "var(--doux)", fontSize: "0.9375rem", textDecoration: "none" }}>
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const t = useTranslations("footer");
  const td = useTranslations("da");
  const locale = useLocale();
  const fr = locale === "fr";

  const produits: Lien[] = [
    { href: "/devizly", label: "Devizly" },
    { href: "/vlogyz", label: "Vlogyz" },
    { href: "/sur-mesure", label: td("nav.surMesure") },
  ];
  const nbhc: Lien[] = [
    { href: "/methode", label: td("nav.methode") },
    { href: "/blog", label: td("nav.blog") },
    { href: "/faq", label: td("nav.faq") },
    { href: "/contact", label: t("contactTitle") },
    { href: CALENDLY_URL, label: td("commun.cta"), externe: true },
    { href: "mailto:contact@nbhc.fr", label: "contact@nbhc.fr" },
    { href: "https://www.linkedin.com/company/nbhc", label: t("linkedin"), externe: true },
  ];
  const metiers: Lien[] = METIERS.map((m) => ({ href: `/${m.slug}`, label: fr ? m.fr : m.en }));
  const legal: Lien[] = [
    { href: "/mentions-legales", label: t("legal") },
    { href: "/politique-confidentialite", label: t("privacy") },
    { href: "/cgv", label: t("cgv") },
    { href: "/cgu", label: t("cgu") },
  ];

  return (
    <footer style={{ borderTop: "1px solid var(--ligne)", background: "var(--papier)" }}>
      <div className="conteneur" style={{ paddingTop: 56, paddingBottom: 40 }}>
        {/* Passe téléphone (11/12/2026) : au téléphone, deux colonnes (le pied faisait près de deux écrans, onze métiers
            en une colonne) ; à l'ordinateur, rien ne change. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 min-[900px]:gap-x-10 min-[900px]:grid-cols-[1.3fr_1fr_1fr_1.2fr_1fr]">
          <div className="col-span-2 min-[900px]:col-span-1">
            <Logo variant="footer" />
            <p className="t-legende" style={{ marginTop: 12, maxWidth: "24em" }}>{td("pied.tagline")}</p>
          </div>
          <Colonne titre={td("pied.produits")} liens={produits} />
          <Colonne titre={td("pied.entreprise")} liens={nbhc} />
          <Colonne titre={td("pied.metiers")} liens={metiers} />
          <Colonne titre={td("pied.legal")} liens={legal} />
        </div>
        <p className="t-legende" style={{ marginTop: 40 }}>{t("copyright")}</p>
      </div>
    </footer>
  );
}
