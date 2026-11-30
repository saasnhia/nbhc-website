import Link from "next/link";
import { getLocale } from "next-intl/server";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

/* Une adresse qui n'existe pas : la page le dit dans la langue du site, et
   laisse le menu et un retour a l'accueil. */
export default async function NotFound() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <Nav />
      <main style={{ maxWidth: 800, margin: "0 auto", padding: "160px 40px 120px" }} className="max-[600px]:!px-5">
        <h1
          style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 600,
            fontSize: "clamp(28px, 4vw, 44px)",
            lineHeight: 1.1,
            color: "var(--text)",
            marginBottom: 16,
          }}
        >
          {en ? "This page does not exist." : "Cette page n’existe pas."}
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: 16, lineHeight: 1.7, marginBottom: 28 }}>
          {en ? "The address may be wrong, or the page has moved." : "L’adresse est peut-être erronée, ou la page a changé de place."}
        </p>
        <Link href={`/${locale}`} className="lien-or" style={{ fontSize: 15 }}>
          {en ? "Back to the home page" : "Revenir à l’accueil"}
        </Link>
      </main>
      <Footer />
    </>
  );
}
