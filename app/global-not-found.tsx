import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

/* LA 404 DE TOUT LE SITE (passe 10, C12). Le layout racine est sous un segment
   dynamique ([locale]) : une adresse inconnue y était servie dans une coquille
   d'erreur, la 404 dessinée côté client après la feuille de style (CLS 0,0056).
   Ici, Next sert directement ce document complet, rendu au serveur. La langue
   vient de l'en-tête posé par le middleware de next-intl ; sans lui, le français. */

const fraunces = Fraunces({ variable: "--font-titre", subsets: ["latin"], axes: ["opsz"], display: "swap" });
const geist = Geist({ variable: "--font-texte", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "404 — NBHC",
  robots: { index: false },
};

export default async function GlobalNotFound() {
  const h = await headers();
  const en = h.get("x-next-intl-locale") === "en";
  return (
    <html lang={en ? "en" : "fr"} className={`${fraunces.variable} ${geist.variable}`}>
      <body>
        <header style={{ borderBottom: "1px solid var(--ligne)" }}>
          <div className="conteneur flex items-center" style={{ height: 64 }}>
            <a href={en ? "/en" : "/fr"} style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 44, color: "var(--encre)", textDecoration: "none", fontWeight: 600 }}>
              <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: 3, background: "var(--or)" }} />
              NBHC
            </a>
          </div>
        </header>
        <main className="conteneur" style={{ maxWidth: 800, padding: "120px 16px 120px" }}>
          <h1 className="t-titre">{en ? "This page does not exist." : "Cette page n’existe pas."}</h1>
          <p className="t-chapeau" style={{ marginTop: 16 }}>
            {en ? "The address may be wrong, or the page has moved." : "L’adresse est peut-être erronée, ou la page a changé de place."}
          </p>
          <p style={{ marginTop: 28 }}>
            <a href={en ? "/en" : "/fr"} className="lien-sec">{en ? "Back to the home page" : "Revenir à l’accueil"}</a>
          </p>
        </main>
      </body>
    </html>
  );
}
