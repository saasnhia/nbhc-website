import { setRequestLocale, getTranslations } from "next-intl/server";
import SectorPageContent, { type SectorContent } from "../../../components/SectorPageContent";
import JsonLd from "../../../components/JsonLd";
import { serviceSchema, breadcrumbSchema, faqPageSchema } from "../../../lib/schema";
import { zipFlowSteps, type FlowStepKind } from "../../../components/AutomationFlow";
import ChatMockup, { type ChatBubbleData } from "../../../components/ChatMockup";
import DocMockup, { type DocMockupContent } from "../../../components/DocMockup";

const FLOW_KINDS: Record<string, FlowStepKind[]> = {
  "W-SPORT-07": ["trigger", "process", "action"],
};
const FLOW_MSG_KEY: Record<string, string> = {
  "W-SPORT-07": "w0107",
};

const contentFr: SectorContent = {
  eyebrow: "Associations sportives loi 1901",
  h1: "Libérez du temps à vos bénévoles, pas votre budget",
  intro:
    "Un club sportif tourne sur des bénévoles qui gèrent l'administratif en plus de leur travail. On peut automatiser les tâches répétitives de rentrée et de suivi : sans jamais remplacer le lien humain qui fait vivre le club.",
  painTitle: "Ce qui épuise un bureau associatif",
  painIntro:
    "La plupart des clubs sportifs gèrent encore leurs licences et leurs cotisations avec un mélange de fichiers Excel, d'e-mails manuels et de feuilles de papier lors des entraînements : une approche qui montre vite ses limites dès que le club dépasse une cinquantaine de licenciés.",
  painPoints: [
    {
      title: "La course aux certificats à chaque rentrée",
      description:
        "Récupérer les questionnaires de santé et certificats médicaux (pour les disciplines à contraintes particulières) auprès de dizaines de familles, un par un, par SMS ou par mail.",
    },
    {
      title: "Les cotisations relancées à la main",
      description:
        "Relancer un impayé de cotisation est souvent vécu comme la pire tâche du trésorier bénévole : ça prend du temps, c'est irrégulier, et ça crée une gêne entre le club et des familles qu'on connaît personnellement.",
    },
    {
      title: "Les convocations envoyées une par une",
      description:
        "Matchs, entraînements, compétitions : sans automatisation, chaque convocation ou changement de planning se refait manuellement pour chaque section, chaque catégorie d'âge.",
    },
    {
      title: "Un bureau bénévole, pas un service administratif",
      description:
        "Les dirigeants d'association gèrent le club sur leur temps libre, en plus de leur activité professionnelle : le temps passé sur l'administratif est du temps qui ne va pas à l'encadrement sportif.",
    },
  ],
  automationsTitle: "Les automatisations qu'on peut construire pour vous",
  automationsIntro:
    "Pensées pour un bureau bénévole, pas pour le service du personnel d'une entreprise : simples à valider, sans jargon technique à apprendre.",
  automations: [
    {
      code: "W-SPORT-06",
      title: "Gestion des inscriptions + certificats/licences",
      description:
        "Un formulaire d'inscription centralisé pour la rentrée, une relance automatique des dossiers incomplets (questionnaire de santé, certificat médical, licence fédérale), et un tableau de bord qui donnera au bureau une vue d'ensemble à jour.",
    },
    {
      code: "W-SPORT-09",
      title: "Relance des cotisations impayées",
      description:
        "Une séquence de relance automatique à J+15 puis J+30, avec un message validé par le trésorier avant chaque envoi. Le but : sortir de la relance manuelle gênante entre bénévoles qui connaissent personnellement les familles concernées.",
    },
    {
      code: "W-SPORT-07",
      title: "Convocations et communication membres/parents",
      description:
        "Les convocations aux matchs, entraînements et événements partiront automatiquement, avec une communication groupée aux parents pour les catégories jeunes, sans qu'un bénévole ait à relancer un par un.",
    },
  ],
  geoTitle: "Partout en France",
  geoText:
    "L'offre s'adresse à tout club loi 1901, quelle que soit sa discipline ou sa localisation.",
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "On est un petit club, on n'a clairement pas de budget pour ça.",
      answer:
        "Le diagnostic de 30 minutes est gratuit : on regarde ensemble ce qui est réaliste pour votre budget avant de s'engager sur quoi que ce soit. Et si un tableur bien tenu suffit, on vous le dit.",
    },
    {
      question: "Notre trésorier n'est pas du tout technique, il va s'y retrouver ?",
      answer:
        "Une fois configurées, les automatisations feront le travail répétitif. Le bureau validera les messages type au démarrage et reçoit un tableau de bord simple : pas besoin de compétences techniques pour l'utiliser au quotidien.",
    },
    {
      question: "Ça remplace le rôle du bureau ou des bénévoles ?",
      answer:
        "Non. L'automatisation prend en charge les tâches répétitives (relances, convocations, suivi de dossiers) pour libérer du temps aux bénévoles sur ce qui compte vraiment : l'encadrement sportif et la vie du club.",
    },
  ],
  ctaText:
    "30 minutes pour voir ce qu'on peut automatiser dans la gestion de votre club, et ce qui est réaliste pour votre budget.",
  ctaButton: "Réserver mon diagnostic gratuit",
  diagnosticNote: "30 minutes, gratuit, sans engagement.",
  relatedSectorsTitle: "Les autres métiers",
  relatedSectors: [
    { label: "Salles de sport & instituts bien-être", href: "/fr/automatisation-salle-de-sport" },
    { label: "Garages et carrosseries", href: "/fr/automatisation-garage-automobile" },
    { label: "Artisans du bâtiment", href: "/fr/automatisation-artisan-btp" },
  ],
  backLabel: "Retour",
};

const contentEn: SectorContent = {
  eyebrow: "Non-profit sports associations",
  h1: "Free up your volunteers' time, not your budget",
  intro:
    "A sports club runs on volunteers who handle admin work on top of their day job. We can automate the repetitive sign-up-season and follow-up tasks: without ever replacing the human connection that keeps the club alive.",
  painTitle: "What wears out a volunteer board",
  painIntro:
    "Most sports clubs still manage licenses and dues with a mix of spreadsheets, manual emails and paper sheets at practice: an approach that quickly shows its limits once a club passes about fifty registered members.",
  painPoints: [
    {
      title: "The certificate chase every sign-up season",
      description:
        "Collecting health questionnaires and medical certificates (for disciplines with specific requirements) from dozens of families, one by one, by text or email.",
    },
    {
      title: "Dues chased by hand",
      description:
        "Following up on an unpaid membership fee is often the volunteer treasurer's least favorite task: it takes time, it's inconsistent, and it creates awkwardness between the club and families they know personally.",
    },
    {
      title: "Match notices sent one at a time",
      description:
        "Matches, practices, competitions: without automation, every notice or schedule change gets redone manually for each section, each age group.",
    },
    {
      title: "A volunteer board, not an admin department",
      description:
        "Association leaders run the club on their free time, on top of their day job: time spent on admin work is time not spent coaching.",
    },
  ],
  automationsTitle: "The automations we can build for you",
  automationsIntro:
    "Designed for a volunteer board, not a corporate HR department: simple to validate, no technical jargon to learn.",
  automations: [
    {
      code: "W-SPORT-06",
      title: "Sign-up management + certificates/licenses",
      description:
        "A centralized sign-up form for the season, automatic follow-up on incomplete files (health questionnaire, medical certificate, federation license), and a dashboard that will give the board an up-to-date overview.",
    },
    {
      code: "W-SPORT-09",
      title: "Unpaid dues follow-up",
      description:
        "An automatic follow-up sequence at day 15 and day 30, with a message approved by the treasurer before each send. The aim: get out of the awkward manual follow-up between volunteers who know the families personally.",
    },
    {
      code: "W-SPORT-07",
      title: "Notices and member/parent communication",
      description:
        "Match, practice and event notices will go out automatically, with grouped communication to parents for youth categories, without a volunteer having to follow up one by one.",
    },
  ],
  geoTitle: "Anywhere in France",
  geoText:
    "This offer is open to any non-profit sports club, whatever its discipline or location.",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "We're a small club, we clearly don't have the budget for this.",
      answer:
        "The 30-minute diagnostic is free: we look together at what's realistic for your budget before committing to anything. And if a well-kept spreadsheet is enough, we tell you.",
    },
    {
      question: "Our treasurer isn't technical at all, will they manage?",
      answer:
        "Once configured, automations will do the repetitive work. The board will approve template messages at launch and receives a simple dashboard: no technical skills needed for day-to-day use.",
    },
    {
      question: "Does this replace the board or volunteers?",
      answer:
        "No. Automation handles repetitive tasks (follow-ups, notices, file tracking) to free up volunteer time for what really matters: coaching and club life.",
    },
  ],
  ctaText:
    "30 minutes to see what can be automated in your club's management, and what is realistic for your budget.",
  ctaButton: "Book my free diagnostic",
  diagnosticNote: "30 minutes, free, no commitment.",
  relatedSectorsTitle: "Other trades",
  relatedSectors: [
    { label: "Gyms & wellness centers", href: "/en/automatisation-salle-de-sport" },
    { label: "Garages and auto body shops", href: "/en/automatisation-garage-automobile" },
    { label: "Tradespeople and construction", href: "/en/automatisation-artisan-btp" },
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
  const pageUrl = `https://www.nbhc.fr/${locale}/automatisation-association-sportive`;

  const t = await getTranslations({ locale, namespace: "automationFlows.asso" });
  const content: SectorContent = {
    ...baseContent,
    automations: baseContent.automations.map((a) => {
      if (a.code === "W-SPORT-09") {
        const chat = t.raw("relanceChat") as {
          contactName: string;
          contactSubtitle: string;
          bubbles: ChatBubbleData[];
          inputPlaceholder: string;
          validateButtonLabel: string;
          validateCaption: string;
        };
        return {
          ...a,
          customFlow: <ChatMockup ariaLabel={a.title} content={chat} />,
        };
      }
      if (a.code === "W-SPORT-06") {
        const doc = t.raw("docMockup") as DocMockupContent;
        return {
          ...a,
          customFlow: <DocMockup ariaLabel={a.title} content={doc} />,
        };
      }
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
              name: isFr ? "Associations sportives" : "Sports associations",
              url: pageUrl,
            },
          ]),
          faqPageSchema(content.faq ?? []),
        ]}
      />
    </>
  );
}
