import { setRequestLocale } from "next-intl/server";
import Nav from "../../../components/Nav";
import Contact from "../../../components/Contact";
import Footer from "../../../components/Footer";
import VisuelDemo from "../../../components/da/VisuelDemo";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Nav />
      <Contact titrePage />
      <VisuelDemo sorte="film-devizly" fr={locale !== "en"} />
      <Footer />
    </main>
  );
}
