"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "../i18n/navigation";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { CALENDLY_URL } from "../lib/metiers";

/* Navigation : une barre papier, des liens vers les pages (plus d'ancres vers
   des sections), un seul appel. Sous 900 px, le bouton d'en-tête disparaît
   (l'appel est dans le premier écran de chaque page) ; le menu s'ouvre sans
   animation de bibliothèque, au clavier comme au doigt. */
export default function Nav() {
  const t = useTranslations("da.nav");
  const tc = useTranslations("da.commun");
  const pathname = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);
  const boutonMenu = useRef<HTMLButtonElement>(null);
  const boutonFermer = useRef<HTMLButtonElement>(null);
  const etaitOuvert = useRef(false);

  useEffect(() => {
    const f = () => setDefile(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // Fonds d'ambiance (H2, 03/12/2026) : images générées par Higgsfield, servies
  // avec leur manifeste C2PA. Ordinateur seulement, posés après le chargement.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 900px)").matches) return;
    const poser = () => document.documentElement.classList.add("ambiance");
    if (document.readyState === "complete") poser();
    else { window.addEventListener("load", poser, { once: true }); return () => window.removeEventListener("load", poser); }
  }, []);

  useEffect(() => {
    if (ouvert) {
      etaitOuvert.current = true;
      boutonFermer.current?.focus();
      const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOuvert(false); };
      document.addEventListener("keydown", esc);
      document.body.style.overflow = "hidden";
      return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
    } else if (etaitOuvert.current) {
      etaitOuvert.current = false;
      boutonMenu.current?.focus();
    }
  }, [ouvert]);

  const liens = [
    { href: "/devizly", label: t("devizly") },
    { href: "/vlogyz", label: t("vlogyz") },
    { href: "/sur-mesure", label: t("surMesure") },
    { href: "/methode", label: t("methode") },
    { href: "/#metiers", label: t("metiers") },
    { href: "/blog", label: t("blog") },
  ];
  const actif = (href: string) => href !== "/#metiers" && pathname.startsWith(href);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50"
        style={{
          background: "rgba(251, 251, 250, 0.94)",
          borderBottom: `1px solid ${defile ? "var(--ligne)" : "transparent"}`,
          transition: "border-color 150ms ease-out",
        }}
      >
        <nav aria-label={t("principale")} className="conteneur flex items-center justify-between" style={{ height: 64 }}>
          <Link href="/" aria-label={t("accueil")} className="flex items-center" style={{ minHeight: 44 }}>
            <Logo variant="nav" />
          </Link>
          <ul className="hidden items-center gap-7 min-[900px]:flex" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {liens.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={actif(l.href) ? "page" : undefined}
                  className="text-[0.9375rem]"
                  style={{ color: actif(l.href) ? "var(--encre)" : "var(--doux)", fontWeight: actif(l.href) ? 600 : 500, textDecoration: "none" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <span className="hidden min-[900px]:inline-flex">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton" style={{ minHeight: 42, fontSize: "0.9375rem" }}>
                {tc("cta")}
              </a>
            </span>
            <button
              ref={boutonMenu}
              type="button"
              className="flex items-center justify-center min-[900px]:hidden"
              aria-label={t("menu")}
              aria-expanded={ouvert}
              aria-controls="menu-mobile"
              onClick={() => setOuvert(true)}
              style={{ width: 44, height: 44, border: "1px solid var(--ligne-forte)", borderRadius: 999, background: "transparent", color: "var(--encre)" }}
            >
              <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M1 1h16M1 6h16M1 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </nav>
      </header>

      {ouvert && (
        <div id="menu-mobile" role="dialog" aria-modal="true" aria-label={t("principale")} className="fixed inset-0 z-[60] flex flex-col" style={{ background: "var(--papier)" }}>
          <div className="conteneur flex items-center justify-between" style={{ height: 64 }}>
            <Logo variant="nav" />
            <button
              ref={boutonFermer}
              type="button"
              aria-label={t("fermer")}
              onClick={() => setOuvert(false)}
              style={{ width: 44, height: 44, border: "1px solid var(--ligne-forte)", borderRadius: 999, background: "transparent", color: "var(--encre)" }}
              className="flex items-center justify-center"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
          <ul className="conteneur" style={{ listStyle: "none", margin: "16px auto 0", padding: "0 16px" }}>
            {liens.map((l) => (
              <li key={l.href} style={{ borderBottom: "1px solid var(--ligne)" }}>
                <Link href={l.href} onClick={() => setOuvert(false)} className="flex items-center" style={{ minHeight: 56, fontSize: "1.25rem", fontFamily: "var(--font-titre)", color: "var(--encre)", textDecoration: "none" }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="conteneur" style={{ marginTop: 24 }}>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="bouton w-full">{tc("cta")}</a>
            <p className="t-legende" style={{ marginTop: 8, textAlign: "center" }}>{tc("ctaNote")}</p>
          </div>
        </div>
      )}
    </>
  );
}
