"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import VisuelDemo from "../../../components/da/VisuelDemo";
import JsonLd from "../../../components/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "../../../lib/schema";

const faqFr = [
  { question: "NBHC est une agence ou un éditeur de logiciels ?", answer: "Les deux. On développe nos propres produits : Devizly, déjà en production, et Vlogyz, pas encore ouvert. Et on construit des outils sur mesure pour des entreprises. Ce qu’on apprend sur les premiers sert aux seconds." },
  { question: "Comment fonctionne Devizly ?", answer: "Vous décrivez la prestation en langage courant. Devizly rédige le devis, vous l’ajustez, le client le signe en ligne et règle l’acompte par Stripe. La facture suit, au format Factur-X. Devizly s’adresse aux agences, aux freelances et aux entreprises." },
  { question: "Que fait Vlogyz qu’un éditeur vidéo ne fait pas ?", answer: "Un éditeur vidéo vous laisse monter à la main. Vlogyz partira de votre vidéo : il la transcrira, coupera les silences et posera des sous-titres synchronisés. Il n’est pas encore ouvert au public." },
  { question: "Qu’est-ce qu’un outil sur mesure, concrètement ?", answer: "Un logiciel construit autour de vos règles : vos tarifs, vos cas particuliers, votre façon de préparer un devis ou une facture. Il s’appuie sur vos données existantes et vous et votre équipe gardez la main sur chaque décision." },
  { question: "Combien ça coûte ?", answer: "Le premier échange de 30 minutes est gratuit. Ensuite, le périmètre et le prix sont écrits avant de commencer : vous savez ce qui sera construit et ce que vous paierez." },
  { question: "L’IA peut-elle se tromper ?", answer: "Oui. C’est pour ça que les outils qu’on construit préparent et que vous validez. Dans Devizly, chaque ligne du devis se modifie avant l’envoi." },
  { question: "Par où passent mes données ?", answer: "Cela dépend de l’outil. Les fournisseurs par lesquels passent vos données se précisent avec vous, projet par projet, avant de construire." },
  { question: "Et si un outil n’est pas la bonne réponse ?", answer: "On vous le dit au premier échange. Un tableur bien tenu ou un logiciel du marché suffit parfois, et dans ce cas on ne construit rien." },
  { question: "Quelles technologies utilisez-vous ?", answer: "Le plus souvent : Next.js (React), TypeScript, Tailwind CSS, Postgres, Stripe pour les paiements, Mistral AI pour les modèles de langue. Pour la vidéo : FFmpeg, Whisper pour la transcription, Remotion pour le rendu." },
];

const faqEn = [
  { question: "Is NBHC an agency or a software publisher?", answer: "Both. We develop our own products: Devizly, already live, and Vlogyz, not open yet. And we build custom tools for companies. What we learn on the former serves the latter." },
  { question: "How does Devizly work?", answer: "You describe the job in plain language. Devizly drafts the quote, you adjust it, the client signs online and pays the deposit through Stripe. The invoice follows, in Factur-X format. Devizly is for agencies, freelancers and businesses." },
  { question: "What does Vlogyz do that a video editor doesn’t?", answer: "A video editor lets you cut by hand. Vlogyz will start from your video: it will transcribe it, cut the silences and add synced subtitles. It is not open to the public yet." },
  { question: "What is a custom tool, concretely?", answer: "Software built around your rules: your prices, your special cases, your way of preparing a quote or an invoice. It builds on your existing data and you and your team keep control of every decision." },
  { question: "How much does it cost?", answer: "The first 30-minute call is free. After that, scope and price are written down before we start: you know what will be built and what you will pay." },
  { question: "Can the AI get it wrong?", answer: "Yes. That is why the tools we build prepare and you sign off. In Devizly, every line of the quote can be edited before sending." },
  { question: "Where does my data go?", answer: "It depends on the tool. The providers your data goes through are settled with you, project by project, before we build." },
  { question: "What if a tool is not the right answer?", answer: "We tell you during the first call. A well-kept spreadsheet or off-the-shelf software is sometimes enough, and in that case we build nothing." },
  { question: "What technologies do you use?", answer: "Most often: Next.js (React), TypeScript, Tailwind CSS, Postgres, Stripe for payments, Mistral AI for language models. For video: FFmpeg, Whisper for transcription, Remotion for rendering." },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const locale = useLocale();
  const faqItems = locale === "en" ? faqEn : faqFr;

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <>
    <Nav />
    <main
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: "140px 40px 96px",
        background: "var(--bg)",
        color: "var(--text-muted)",
        lineHeight: 1.8,
      }}
    >
      <style>{`
        @media (max-width: 600px) {
          main { padding: 112px 20px 64px !important; }
        }
        .faq-item { border-bottom: 1px solid var(--border); }
        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          font-family: var(--font-syne);
          font-size: 1rem;
          font-weight: 600;
          color: var(--text);
          line-height: 1.5;
          transition: color 150ms ease-out;
        }
        .faq-question:hover { color: var(--gold); }
        /* La réponse glisse jusqu’à sa hauteur réelle (grille 0fr -> 1fr), pas
           jusqu’à un plafond : avec max-height: 500px, elle sautait à
           l’ouverture et marquait un temps mort à la fermeture (passe 8). */
        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 300ms var(--ease-out);
        }
        .faq-answer.open { grid-template-rows: 1fr; }
        .faq-answer > div { overflow: hidden; min-height: 0; }
        .faq-chevron {
          flex-shrink: 0;
          margin-left: 16px;
          transition: transform 150ms ease-out;
          color: var(--gold);
        }
        .faq-chevron.open { transform: rotate(180deg); }
      `}</style>



      <h1
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(1.75rem, 4.2vw, 3rem)",
          fontWeight: 560,
          color: "var(--text)",
          lineHeight: 1.1,
          marginBottom: 48,
        }}
      >
        {locale === "en" ? "Frequently asked questions" : "Foire aux questions"}
      </h1>

      <div>
        {faqItems.map((item, i) => (
          <div key={i} className="faq-item">
            <button
              type="button"
              className="faq-question"
              onClick={() => toggle(i)}
              aria-expanded={openIndex === i}
              aria-controls={`faq-reponse-${i}`}
            >
              <span>{item.question}</span>
              <svg
                className={`faq-chevron${openIndex === i ? " open" : ""}`}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div
              id={`faq-reponse-${i}`}
              className={`faq-answer${openIndex === i ? " open" : ""}`}
              aria-hidden={openIndex !== i}
            >
              <div>
                <p style={{ margin: 0, paddingBottom: 20, color: "var(--text-muted)", fontSize: "0.9375rem", maxWidth: "68ch" }}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <JsonLd
        data={[
          faqPageSchema(faqItems),
          breadcrumbSchema([
            {
              name: locale === "en" ? "Home" : "Accueil",
              url: `https://www.nbhc.fr/${locale}`,
            },
            { name: "FAQ", url: `https://www.nbhc.fr/${locale}/faq` },
          ]),
        ]}
      />
    </main>
    <VisuelDemo sorte="devizly" fr={locale !== "en"} />
    <Footer />
    </>
  );
}
