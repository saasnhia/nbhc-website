import { setRequestLocale, getTranslations } from "next-intl/server";
import SectorPageContent, { type SectorContent } from "../../../components/SectorPageContent";
import JsonLd from "../../../components/JsonLd";
import { serviceSchema, breadcrumbSchema, faqPageSchema } from "../../../lib/schema";
import { zipFlowSteps, type FlowStepKind } from "../../../components/AutomationFlow";
import { demoMetier } from "../../../lib/exemples";

/* Page métier « agence de voyage » (passe 6, 07/12/2026). Textes :
   outil-stage/nbhc-da/metiers-v6/PAGE_AGENCE_DE_VOYAGE.md. Les automatisations
   sont au futur, comme sur les autres pages : rien n'est construit pour ce
   métier. Pas de bloc de preuve (gate 89) : aucune n'existe. */
const FLOW_KINDS: Record<string, FlowStepKind[]> = {
  "W-VOY-01": ["trigger", "process", "action", "validation"],
  "W-VOY-02": ["trigger", "process", "action", "validation"],
  "W-VOY-03": ["trigger", "process", "validation", "action"],
};
const FLOW_MSG_KEY: Record<string, string> = {
  "W-VOY-01": "wvoy01",
  "W-VOY-02": "wvoy02",
  "W-VOY-03": "wvoy03",
};

const contentFr: SectorContent = {
  eyebrow: "Agences de voyage et organisateurs de circuits",
  h1: "De la demande du client au devis, sans tout ressaisir",
  intro:
    "Un client écrit qu'il veut partir en famille, en mai, une dizaine de jours. Avant de le conseiller, il faut recopier sa demande, retrouver les bons circuits et refaire les calculs : ce sont des tâches répétitives, qui n'ont rien à voir avec votre métier de conseil. On peut les automatiser : vous restez l'agent qui conseille, qui vend et qui réserve. NBHC n'est pas un opérateur de voyages : jamais on ne vend ni ne réserve un voyage à votre place.",
  painTitle: "Ce qui prend du temps avant même de conseiller",
  painIntro:
    "Dans une agence, ces tâches ne sont pas oubliées : elles passent après le client qui est en face de vous.",
  painPoints: [
    {
      title: "Les demandes arrivent de partout",
      description:
        "Par téléphone, par mail, par le formulaire du site : avant de chiffrer quoi que ce soit, il faut tout recopier au même endroit.",
    },
    {
      title: "Chaque devis se refait presque à la main",
      description:
        "Vos circuits, vos options et vos tarifs sont connus, mais il faut les rassembler à chaque demande, et refaire les calculs.",
    },
    {
      title: "Les relances passent après le reste",
      description:
        "Un devis resté sans réponse, un acompte attendu, une pièce qui manque au dossier : on y pense quand on a le temps.",
    },
  ],
  automationsTitle: "Ce qu'on peut construire pour vous",
  automationsIntro: "On choisira avec vous l'automatisation la plus utile, en commençant par une seule.",
  automations: [
    {
      code: "W-VOY-01",
      title: "La demande du client rangée dans votre fiche",
      description:
        "Le message du client (mail ou formulaire) sera lu, et ses réponses rangées dans votre fiche de demande : qui part, quand, combien de temps, et le budget s'il le donne. Ce qui manque sera listé, pour que vous posiez la bonne question. Vous relirez chaque fiche.",
    },
    {
      code: "W-VOY-02",
      title: "Un devis préparé avec vos circuits et vos tarifs",
      description:
        "À partir de la fiche, un devis sera préparé avec vos circuits, vos options et vos tarifs du moment, dans votre modèle de proposition. Vous l'ajusterez et vous l'enverrez : rien ne partira sans vous.",
    },
    {
      code: "W-VOY-03",
      title: "Les relances préparées",
      description:
        "Un devis sans réponse après le délai que vous choisirez, un acompte attendu, une pièce qui manque au dossier : un message de relance sera préparé, et vous le validerez avant l'envoi.",
    },
  ],
  geoTitle: "Pour les agences de voyage, partout en France",
  geoText:
    "L'offre s'adresse aux agences de voyage et aux organisateurs de circuits, en boutique comme en ligne. Le premier échange de 30 minutes sert à repérer la tâche qui vous prend le plus de temps, entre les demandes, les devis et les relances.",
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "Est-ce que l'outil vend ou réserve des voyages à ma place ?",
      answer:
        "Non. Il préparera la fiche, le devis et les relances ; le conseil, la vente et la réservation resteront à vous, avec vos fournisseurs habituels.",
    },
    {
      question: "Ça marche avec les outils que j'utilise déjà ?",
      answer:
        "On se branche sur ce que vous utilisez déjà quand c'est possible : votre boîte mail, votre formulaire, votre tableur ou votre logiciel. Votre outil reste au centre.",
    },
    {
      question: "Par où commence-t-on ?",
      answer:
        "Par une seule tâche : celle qui vous prend le plus de temps. Le premier échange de 30 minutes sert à la choisir.",
    },
  ],
  ctaText:
    "30 minutes pour repérer ce qui vous prend le plus de temps entre les demandes, les devis et les relances, et savoir si un outil vous en ferait gagner.",
  ctaButton: "Réserver 30 minutes",
  diagnosticNote: "30 minutes en visio, gratuit.",
  relatedSectorsTitle: "Les autres métiers",
  relatedSectors: [
    { label: "Restaurants", href: "/fr/automatisation-restaurant" },
    { label: "Organismes de formation", href: "/fr/automatisation-organisme-formation" },
    { label: "Artisans du bâtiment", href: "/fr/automatisation-artisan-btp" },
  ],
  backLabel: "Retour",
};

const contentEn: SectorContent = {
  eyebrow: "Travel agencies and tour organisers",
  h1: "From the client's request to the quote, without retyping everything",
  intro:
    "A client writes that they want a family trip in May, for about ten days. Before you can advise them, you have to copy out the request, find the right tours and redo the sums: repetitive tasks that have nothing to do with your job as an adviser. We can automate them: you stay the agent who advises, sells and books. NBHC is not a travel operator: we never sell or book a trip on your behalf.",
  painTitle: "What takes time before you even start advising",
  painIntro:
    "In an agency, these tasks aren't forgotten: they come after the client sitting in front of you.",
  painPoints: [
    {
      title: "Requests come in from everywhere",
      description:
        "By phone, by email, through the website form: before you can price anything, it all has to be copied into one place.",
    },
    {
      title: "Every quote is rebuilt almost by hand",
      description:
        "Your tours, options and rates are known, but they have to be gathered for each request, and the sums redone.",
    },
    {
      title: "Follow-ups come after everything else",
      description:
        "A quote with no reply, a deposit due, a document missing from the file: they get done when there's time.",
    },
  ],
  automationsTitle: "What we can build for you",
  automationsIntro: "We will pick the most useful automation with you, starting with just one.",
  automations: [
    {
      code: "W-VOY-01",
      title: "The client's request sorted into your form",
      description:
        "The client's message (email or form) will be read, and their answers sorted into your request form: who is travelling, when, for how long, and the budget if they give one. Anything missing will be listed, so you ask the right question. You will review every form.",
    },
    {
      code: "W-VOY-02",
      title: "A quote drafted with your tours and rates",
      description:
        "From the form, a quote will be drafted with your tours, options and current rates, in your proposal template. You will adjust it and send it: nothing goes out without you.",
    },
    {
      code: "W-VOY-03",
      title: "Follow-ups drafted for you",
      description:
        "A quote with no reply after the delay you choose, a deposit due, a document missing from the file: a follow-up message will be drafted, and you will approve it before it's sent.",
    },
  ],
  geoTitle: "For travel agencies, anywhere in France",
  geoText:
    "The offer is for travel agencies and tour organisers, in a shop or online. The first 30-minute call is to find the task that takes you the most time, among requests, quotes and follow-ups.",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "Does the tool sell or book trips on my behalf?",
      answer:
        "No. It will draft the form, the quote and the follow-ups; advising, selling and booking will stay with you, with your usual suppliers.",
    },
    {
      question: "Does it work with the tools I already use?",
      answer:
        "We connect to what you already use when possible: your inbox, your form, your spreadsheet or your software. Your tool stays at the centre.",
    },
    {
      question: "Where do we start?",
      answer:
        "With a single task: the one that takes you the most time. The first 30-minute call is for choosing it.",
    },
  ],
  ctaText:
    "30 minutes to find what takes you the most time among requests, quotes and follow-ups, and to see whether a tool would save you some.",
  ctaButton: "Book 30 minutes",
  diagnosticNote: "30 minutes by video call, free.",
  relatedSectorsTitle: "Other trades",
  relatedSectors: [
    { label: "Restaurants", href: "/en/automatisation-restaurant" },
    { label: "Training providers", href: "/en/automatisation-organisme-formation" },
    { label: "Building trades", href: "/en/automatisation-artisan-btp" },
  ],
  backLabel: "Back",
};

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isFr = locale === "fr";
  const baseContent = isFr ? contentFr : contentEn;
  const pageUrl = `https://www.nbhc.fr/${locale}/automatisation-agence-de-voyage`;

  const t = await getTranslations({ locale, namespace: "automationFlows.agenceVoyage" });
  const content: SectorContent = {
    ...baseContent,
    demo: await demoMetier(locale, "automatisation-agence-de-voyage"),
    automations: baseContent.automations.map((a) => {
      const kinds = FLOW_KINDS[a.code];
      const msgKey = FLOW_MSG_KEY[a.code];
      if (!kinds || !msgKey) return a;
      return { ...a, flowSteps: zipFlowSteps(kinds, t.raw(msgKey)) };
    }),
  };

  return (
    <>
      <SectorPageContent locale={locale} content={content} />
      <JsonLd
        data={[
          serviceSchema(locale as "fr" | "en"),
          breadcrumbSchema([
            { name: isFr ? "Accueil" : "Home", url: `https://www.nbhc.fr/${locale}` },
            {
              name: isFr ? "Agences de voyage" : "Travel agencies",
              url: pageUrl,
            },
          ]),
          faqPageSchema(content.faq ?? []),
        ]}
      />
    </>
  );
}
