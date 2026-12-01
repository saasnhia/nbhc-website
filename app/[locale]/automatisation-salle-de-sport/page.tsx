import { setRequestLocale, getTranslations } from "next-intl/server";
import SectorPageContent, { type SectorContent } from "../../../components/SectorPageContent";
import JsonLd from "../../../components/JsonLd";
import { serviceSchema, breadcrumbSchema, faqPageSchema } from "../../../lib/schema";
import { zipFlowSteps, type FlowStepKind } from "../../../components/AutomationFlow";
import ChatMockup, { type ChatBubbleData } from "../../../components/ChatMockup";
import CallBookingMockup, { type CallBookingMockupContent } from "../../../components/CallBookingMockup";
import SceneSecteur from "../../../components/SceneSecteur";

// Structural shape of each automation's mechanism diagram (trigger -> ... ->
// validation). Not translatable — the labels come from
// messages/*.json (automationFlows.sport.*) via getTranslations below.
const FLOW_KINDS: Record<string, FlowStepKind[]> = {
  "W-SPORT-01": ["trigger", "process", "action", "action"],
  "W-SPORT-05": ["trigger", "process", "validation"],
  "W-SPORT-08": ["trigger", "process", "action"],
};
const FLOW_MSG_KEY: Record<string, string> = {
  "W-SPORT-01": "w0101",
  "W-SPORT-05": "w0105",
  "W-SPORT-08": "w0108",
};

const contentFr: SectorContent = {
  eyebrow: "Salles de sport, studios et instituts bien-être",
  h1: "Automatisez les tâches qui vous font perdre des adhérents",
  intro:
    "Entre les cours à donner, l'accueil et les soins, personne n'a le temps de relancer un abonnement à échéance ou de reprendre une place libérée par un no-show. On peut automatiser ces tâches précises pour que rien ne se perde.",
  painTitle: "Ce qui coûte réellement de l'argent dans une salle ou un institut",
  painIntro:
    "Ce ne sont pas les grandes décisions stratégiques qui plombent le chiffre d'affaires d'une salle de sport ou d'un institut indépendant : ce sont les petites tâches répétitives qu'on n'a jamais le temps de faire systématiquement.",
  painPoints: [
    {
      title: "Les no-shows sur les cours collectifs",
      description:
        "Un cours plein sur le planning mais à moitié vide en vrai, parce que personne n'a relancé les inscrits ni proposé la place à la liste d'attente au bon moment.",
    },
    {
      title: "Les adhérents qui décrochent en silence",
      description:
        "Les adhérents qui décrochent en silence pèsent lourd dans le chiffre d'affaires d'une salle : sans relance, cette base dort.",
    },
    {
      title: "L'accueil téléphonique saturé pendant les soins",
      description:
        "Impossible de décrocher pendant une séance en cabine ou un cours en cours. Chaque appel manqué à ce moment-là est une demande de rendez-vous qui part ailleurs.",
    },
    {
      title: "Les forfaits et cures qui ne se renouvellent pas",
      description:
        "Sans relance au bon moment, ni trop tôt, ni trop tard, un client en fin de forfait a toutes les chances de ne pas revenir de lui-même.",
    },
  ],
  automationsTitle: "Les automatisations qu'on peut construire pour vous",
  automationsIntro:
    "On ne construira jamais l'ensemble des automatisations en même temps. On choisira avec vous 2 à 3 automatisations selon vos signaux réels (volume de cours, taille d'équipe, type d'activité), et on les construira avec vous.",
  automations: [
    {
      code: "W-SPORT-01",
      title: "Rappels automatiques de cours + liste d'attente dynamique",
      description:
        "Un SMS de rappel partira 24 h avant chaque cours réservé. En cas d'annulation, la place libérée sera proposée automatiquement aux inscrits en liste d'attente, dans l'ordre, jusqu'à ce qu'elle soit reprise, sans que personne ait à s'en occuper.",
    },
    {
      code: "W-SPORT-02",
      title: "Prise de rendez-vous intelligente qui décharge l'accueil",
      description:
        "Quand personne ne peut décrocher (séance en cours, cabine occupée), la demande de rendez-vous sera prise en charge automatiquement : qualification, proposition de créneaux réels depuis votre planning, confirmation par SMS, et validation finale par vous avant que le client soit confirmé.",
    },
    {
      code: "W-SPORT-03",
      title: "Relance des abonnements à échéance + réactivation des inactifs",
      description:
        "Les adhérents à échéance ou inactifs depuis plusieurs semaines seront repérés automatiquement, avec une relance personnalisée et progressive par e-mail et SMS, pour récupérer une partie des paiements échoués sans travail manuel de l'équipe.",
    },
    {
      code: "W-SPORT-05",
      title: "Suivi de satisfaction après la séance",
      description:
        "Un SMS après une séance ou un cours d'essai demandera une note rapide. Une note basse déclenchera une alerte, pour que vous rappeliez l'adhérent vous-même.",
    },
    {
      code: "W-SPORT-08",
      title: "Relance des cures et forfaits non renouvelés",
      description:
        "Le nombre de séances consommées sur un forfait sera suivi, avec une relance avant la dernière séance pour proposer le renouvellement, au bon moment, ni trop tôt ni trop tard.",
    },
  ],
  geoTitle: "Partout en France",
  geoText:
    "L'offre s'adresse à toute salle ou institut indépendant en France.",
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "Vous remplacez mon logiciel de gestion (Resamania, Deciplus, Planity) ?",
      answer:
        "Non. On se connecte à l'outil que vous utilisez déjà pour les rappels, les relances et le suivi, quand c'est possible. Vous ne changez rien à vos habitudes de planning.",
    },
    {
      question: "Mes adhérents vont trouver ça froid, une relance automatique ?",
      answer:
        "Le ton des messages est calibré avec vous avant le lancement, et vous validez les offres commerciales proposées dans les relances. L'automatisation prend le relais uniquement là où personne n'a le temps de le faire systématiquement : elle ne remplace pas votre relation client.",
    },
    {
      question: "On est une petite structure, est-ce que c'est fait pour nous ?",
      answer:
        "Oui. On commence par une seule automatisation, pour la tester sans engager un gros budget. Le diagnostic de 30 minutes permet de voir concrètement ce qui vaut le coup pour votre taille de structure.",
    },
  ],
  ctaText:
    "30 minutes suffisent pour identifier où vous perdez du temps et de l'argent sur des tâches répétitives, et voir par où commencer, s'il y a lieu.",
  ctaButton: "Réserver mon diagnostic gratuit",
  diagnosticNote: "30 minutes, gratuit, sans engagement.",
  relatedSectorsTitle: "Les autres métiers",
  relatedSectors: [
    { label: "Associations sportives (loi 1901)", href: "/fr/automatisation-association-sportive" },
    { label: "Garages et carrosseries", href: "/fr/automatisation-garage-automobile" },
    { label: "Artisans du bâtiment", href: "/fr/automatisation-artisan-btp" },
  ],
  backLabel: "Retour",
};

const contentEn: SectorContent = {
  eyebrow: "Gyms, studios and wellness centres",
  h1: "Automate the tasks that are quietly costing you members",
  intro:
    "Between classes, front-desk duty and treatments, nobody has time to chase an expiring membership or refill a spot freed up by a no-show. We can automate these specific tasks so nothing falls through the cracks.",
  painTitle: "What actually costs money in an independent gym or wellness center",
  painIntro:
    "It's rarely the big strategic calls that hurt an independent gym or wellness center's revenue: it's the small repetitive tasks nobody ever has time to do consistently.",
  painPoints: [
    {
      title: "No-shows on group classes",
      description:
        "A class that looks full on the schedule but is half-empty in reality, because nobody followed up with registrants or offered the freed-up spot to the waitlist in time.",
    },
    {
      title: "Members who quietly churn",
      description:
        "Members who quietly drift away weigh heavily on a gym's revenue: without follow-up, that base just sits there.",
    },
    {
      title: "Front desk overwhelmed during treatments",
      description:
        "Impossible to pick up the phone during a treatment or a class in session. Every missed call at that moment is a booking request that goes elsewhere.",
    },
    {
      title: "Packages and treatment plans that don't renew",
      description:
        "Without a well-timed follow-up, not too early, not too late, a client finishing a package has every chance of not coming back on their own.",
    },
  ],
  automationsTitle: "The automations we can build for you",
  automationsIntro:
    "We will never build every automation at once. We will pick 2-3 automations with you, based on your real signals (class volume, team size, activity type), and build them with you.",
  automations: [
    {
      code: "W-SPORT-01",
      title: "Automatic class reminders + dynamic waitlist",
      description:
        "An SMS reminder will go out 24h before every booked class. If someone cancels, the freed-up spot will be offered automatically to waitlisted members, in order, until it's taken, with nobody needing to manage it.",
    },
    {
      code: "W-SPORT-02",
      title: "Smart booking that takes the load off your front desk",
      description:
        "When nobody can pick up (a session in progress, a treatment room occupied), the booking request will be handled automatically: qualification, real slot suggestions from your calendar, SMS confirmation, and final validation by you before the client is confirmed.",
    },
    {
      code: "W-SPORT-03",
      title: "Membership renewal follow-up + inactive member reactivation",
      description:
        "Members nearing renewal or inactive for several weeks will be spotted automatically, with a personalized, progressive follow-up by email and SMS, to recover a portion of failed payments without manual work from the team.",
    },
    {
      code: "W-SPORT-05",
      title: "Satisfaction tracking after each session",
      description:
        "An SMS after a session or trial class will ask for a quick rating. A low rating will trigger an alert, so you can call the member back yourself.",
    },
    {
      code: "W-SPORT-08",
      title: "Follow-up on unrenewed packages and treatment plans",
      description:
        "Sessions used within a package will be tracked, with a follow-up before the last session to offer renewal, at the right time, neither too early nor too late.",
    },
  ],
  geoTitle: "Anywhere in France",
  geoText:
    "This offer is open to any independent gym or wellness center in France.",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "Do you replace my booking software (Resamania, Deciplus, Planity)?",
      answer:
        "No. We connect to the tool you already use for reminders, follow-ups and tracking, when possible. You don't change your scheduling habits.",
    },
    {
      question: "Won't automated follow-ups feel cold to my members?",
      answer:
        "Message tone is calibrated with you before launch, and you validate any commercial offers proposed in follow-ups. Automation only takes over where nobody has time to do it consistently: it doesn't replace your client relationship.",
    },
    {
      question: "We're a small structure, is this for us?",
      answer:
        "Yes. We start with a single automation, so you can test it without committing a large budget. The 30-minute diagnostic shows concretely what's worth it for your size of structure.",
    },
  ],
  ctaText:
    "30 minutes is enough to identify where you're losing time and money on repetitive tasks, and see where to start, if anywhere.",
  ctaButton: "Book my free diagnostic",
  diagnosticNote: "30 minutes, free, no commitment.",
  relatedSectorsTitle: "Other trades",
  relatedSectors: [
    { label: "Sports associations (non-profit)", href: "/en/automatisation-association-sportive" },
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
  const pageUrl = `https://www.nbhc.fr/${locale}/automatisation-salle-de-sport`;

  const t = await getTranslations({ locale, namespace: "automationFlows.sport" });
  const content: SectorContent = {
    ...baseContent,
    automations: baseContent.automations.map((a) => {
      if (a.code === "W-SPORT-01") {
        /* GATE 66 : cet AutomationFlow DEMONTRE (cascade causale a boucle,
           mesuree 12/12 au gate 65) — il RESTE SERVI, et la scene reprend en
           COMPLEMENT sous le gate absolu (fidelite + ASP + non-concurrence).
           Le refus du gate en paires est au registre (verbatims_ssr_gate65). */
        return {
          ...a,
          flowSteps: zipFlowSteps(FLOW_KINDS[a.code], t.raw(FLOW_MSG_KEY[a.code])),
          /* 771 : la scene SUIT LA COLONNE a toutes les fenetres (la colonne
             borne a 471/423/770/638/550/300), donc sa largeur egale celle du
             flow partout et la regle des 5 % exempte l'aire — un plafond fixe
             (420 puis 471 essayes, mesures) la faisait dominer aux fenetres
             empilees ou le flow s'etale en colonne pleine. */
          complementMaxWidth: 771,
          complementFlow: (
            <SceneSecteur
              fichier="secteur-sport-rappels"
              alt={t("rappelsSceneAlt")}
              etiquettes={[
                { texte: t("rappelsLabelCours"), x: 0.05, y: 0.24, cx: 0.4377, cy: 0.4811, largeurMax: 0.3 },
                { texte: t("rappelsLabelRappel"), x: 0.96, y: 0.22, cx: 0.7448, cy: 0.3501, largeurMax: 0.3 },
                { texte: t("rappelsLabelListe"), x: 0.02, y: 0.84, cx: 0.533, cy: 0.6304, largeurMax: 0.36 },
              ]}
            />
          ),
        };
      }
      if (a.code === "W-SPORT-02") {
        const callBooking = t.raw("callBooking") as CallBookingMockupContent;
        return {
          ...a,
          customFlow: <CallBookingMockup ariaLabel={a.title} content={callBooking} />,
        };
      }
      if (a.code === "W-SPORT-03") {
        const chat = t.raw("renewalChat") as {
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
              name: isFr ? "Salles de sport & bien-être" : "Gyms & wellness",
              url: pageUrl,
            },
          ]),
          faqPageSchema(content.faq ?? []),
        ]}
      />
    </>
  );
}
