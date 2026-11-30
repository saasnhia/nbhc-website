import { setRequestLocale, getTranslations } from "next-intl/server";
import SectorPageContent, { type SectorContent } from "../../../components/SectorPageContent";
import JsonLd from "../../../components/JsonLd";
import { serviceSchema, breadcrumbSchema, faqPageSchema } from "../../../lib/schema";
import { zipFlowSteps, type FlowStepKind } from "../../../components/AutomationFlow";

const FLOW_KINDS: Record<string, FlowStepKind[]> = {
  "W-PH-03": ["trigger", "process", "action", "validation"],
  "W-PH-05": ["trigger", "process", "action", "validation"],
};
const FLOW_MSG_KEY: Record<string, string> = {
  "W-PH-03": "wph03",
  "W-PH-05": "wph05",
};

const contentFr: SectorContent = {
  eyebrow: "Officines de pharmacie",
  h1: "Le back-office qui vous fait perdre du temps, pas les patients",
  intro:
    "Anticiper une rupture d'approvisionnement, préparer une inspection qualité : ce sont des tâches de fond, répétitives, qui n'ont rien à voir avec le conseil au comptoir. On peut les automatiser : vous restez le pharmacien qui décide. NBHC n'est ni professionnel de santé ni éditeur de logiciel agréé par l'Assurance Maladie : on prépare et on alerte, jamais on ne soumet ni ne facture à votre place.",
  painTitle: "Ce qui pèse sur le back-office d'une officine",
  painIntro:
    "Ces tâches ne se font pas toujours sans un outil dédié : c'est le temps qui manque, pas la compétence.",
  painPoints: [
    {
      title: "Une rupture découverte au comptoir, c'est un patient qui hésite à revenir",
      description:
        "Sans anticipation, le patient découvre l'absence de son traitement sur place : une occasion de proposer une alternative en amont qui se perd.",
    },
    {
      title: "La préparation d'une inspection qualité se fait dans l'urgence",
      description:
        "Registre de température, traçabilité, rondes qualité : une charge de compilation documentaire récurrente, comparable à la préparation d'un audit Qualiopi pour un organisme de formation.",
    },
  ],
  automationsTitle: "Les automatisations qu'on peut construire pour vous",
  automationsIntro:
    "On choisira avec vous les automatisations utiles selon votre profil (titulaire seul, plusieurs pharmaciens, groupement), pas toutes à la fois.",
  automations: [
    {
      code: "W-PH-03",
      title: "Alerte sur les ruptures d'approvisionnement détectées",
      description:
        "Le stock de l'officine sera croisé avec les informations de rupture ou de tension d'approvisionnement disponibles, pour alerter tôt et préparer une proposition d'alternative. Toute substitution reste une décision pharmaceutique : l'automatisation signalera et proposera, elle ne substituera et ne communiquera jamais au patient sans votre validation.",
    },
    {
      code: "W-PH-05",
      title: "Centralisation des preuves qualité pour une inspection",
      description:
        "Les documents de traçabilité déjà produits (relevés de température, rondes qualité, registres) seront centralisés dans un classement consultable avant une inspection de l'agence régionale de santé (ARS) ou de l'Ordre. Cette automatisation aidera à documenter ; elle ne certifie rien : c'est vous qui jugez de la suffisance des preuves.",
    },
  ],
  geoTitle: "Partout en France",
  geoText:
    "L'offre s'adresse à toute officine en France, quel que soit son profil (titulaire seul, plusieurs pharmaciens, groupement).",
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "Ça marche avec mon logiciel de gestion officinale actuel ?",
      answer:
        "On se connecte au LGO (logiciel de gestion officinale) que vous utilisez déjà quand c'est possible (Winpharma, LGPI, Alliance+, Périphar, Everys...), pour le stock et les commandes : l'objectif est de compléter votre organisation, pas de vous en faire changer.",
    },
  ],
  ctaText:
    "30 minutes pour identifier ce qui vous prend le plus de temps entre les ruptures et la préparation qualité, et voir si une automatisation se justifie pour votre officine.",
  ctaButton: "Réserver mon diagnostic gratuit",
  diagnosticNote: "30 minutes, gratuit, sans engagement.",
  relatedSectorsTitle: "Les autres métiers",
  relatedSectors: [
    { label: "Organismes de formation", href: "/fr/automatisation-organisme-formation" },
    { label: "Salles de sport & instituts bien-être", href: "/fr/automatisation-salle-de-sport" },
    { label: "Garages et carrosseries", href: "/fr/automatisation-garage-automobile" },
  ],
  backLabel: "Retour",
};

const contentEn: SectorContent = {
  eyebrow: "Pharmacies",
  h1: "The back-office work that wastes your time, not your patients",
  intro:
    "Anticipating a supply shortage, preparing a quality inspection: these are recurring background tasks with nothing to do with counter advice. We can automate them: you stay the pharmacist who decides. NBHC is neither a healthcare professional nor a software vendor approved by the French health insurance: we prepare and alert, we never submit or bill on your behalf.",
  painTitle: "What weighs on a pharmacy's back office",
  painIntro:
    "These tasks don't always happen without a dedicated tool: it's time that's missing, not skill.",
  painPoints: [
    {
      title: "A shortage discovered at the counter is a patient who hesitates to come back",
      description:
        "Without anticipation, the patient discovers their treatment is unavailable on the spot: a missed opportunity to propose an alternative in advance.",
    },
    {
      title: "Quality inspection prep happens under pressure",
      description:
        "Temperature logs, traceability, quality rounds: a recurring documentation burden, comparable to preparing a Qualiopi audit for a training organization.",
    },
  ],
  automationsTitle: "The automations we can build for you",
  automationsIntro:
    "We will pick the useful automations with you, based on your profile (single pharmacist, several pharmacists, group), not all at the same time.",
  automations: [
    {
      code: "W-PH-03",
      title: "Alerting on detected supply shortages",
      description:
        "Pharmacy stock will be cross-checked against available shortage or tension information, to alert early and prepare an alternative proposal. Any substitution stays a pharmacist decision: the automation will flag and propose, it will never substitute or communicate to the patient without your approval.",
    },
    {
      code: "W-PH-05",
      title: "Centralizing quality evidence for an inspection",
      description:
        "Already-produced traceability documents (temperature logs, quality rounds, registers) will be centralized into a filing system you can consult before an inspection by the regional health agency (ARS) or the Order. This automation will help document; it certifies nothing: you judge whether the evidence is sufficient.",
    },
  ],
  geoTitle: "Anywhere in France",
  geoText:
    "The offer is open to any pharmacy in France, whatever its profile (single pharmacist, several pharmacists, group).",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "Does this work with my current pharmacy management software?",
      answer:
        "We connect to the pharmacy management software (LGO) you already use when possible (Winpharma, LGPI, Alliance+, Périphar, Everys...), for stock and orders: the goal is to complete your setup, not make you switch.",
    },
  ],
  ctaText:
    "30 minutes to identify what's taking up the most of your time between shortages and quality preparation, and see whether automation makes sense for your pharmacy.",
  ctaButton: "Book my free diagnostic",
  diagnosticNote: "30 minutes, free, no commitment.",
  relatedSectorsTitle: "Other trades",
  relatedSectors: [
    { label: "Training organizations", href: "/en/automatisation-organisme-formation" },
    { label: "Gyms & wellness centers", href: "/en/automatisation-salle-de-sport" },
    { label: "Garages and body shops", href: "/en/automatisation-garage-automobile" },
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
  const pageUrl = `https://nbhc.fr/${locale}/automatisation-pharmacie`;

  const t = await getTranslations({ locale, namespace: "automationFlows.pharmacie" });
  const content: SectorContent = {
    ...baseContent,
    automations: baseContent.automations.map((a) => {
      /* W-PH-01 — LA VIDEO DE DEMONSTRATION EST RETIREE (gate 81).
         Motif : elle affichait, DANS SON IMAGE et des sa premiere frame,
         « Liste patients anonymisée » et « Données traitées de façon
         sécurisée » — la formulation interdite depuis le premier gate
         (n8n en Allemagne, Mistral en UE ; jamais « on anonymise avant
         tout traitement LLM »). Une mention incrustee dans une video
         echappe a toute relecture de texte : c'est le point aveugle que
         l'inventaire du gate 80 a mis au jour.
         Le bloc retombe sur son AutomationFlow (FLOW_KINDS / wph01), qui
         dit la meme chaine sans l'allegation. W-PH-01 est un COMPLEMENT
         dans la carte des jumeaux : une scene-document pourra s'ajouter
         a cote du diagramme, comme W-PH-06 — elle n'existe pas encore.
         Fichiers retires de public/ : demo-pharmacie.mp4, son poster.
         La source Remotion qui a produit cette video vit dans
         docs/demo-videos-reference/ et porte TOUJOURS la formule : la
         reencoder telle quelle la ramenerait. Voir INVENTAIRE_VIDEOS.md. */
      const kinds = FLOW_KINDS[a.code];
      const msgKey = FLOW_MSG_KEY[a.code];
      if (!kinds || !msgKey) return a;
      return { ...a, flowSteps: zipFlowSteps(kinds, t.raw(msgKey)) };
    }),
  };

  /* LE BLOC DE PREUVE (gate 89 §2) — pose UNIQUEMENT sur les codes qui ont
     une trace d'execution versionnee. `PreuveWorkflow` rend `null` si le
     code n'est pas dans `content/preuves-executions.json`, si bien que le
     bloc ne peut pas affirmer une existence qu'il ne prouve pas. */

  return (
    <>
      {/* PAGE PILOTE DU GATE 83. La pharmacie et elle seule passe en mise en
          page ASP : elle a un trou la ou etait la video retiree au gate 81, et
          W-PH-06 y est deja livre et acte. Les six autres pages restent en
          `mise="classique"` par defaut — le client valide celle-ci avant. */}
      <SectorPageContent locale={locale} content={content} mise="asp" />
      <JsonLd
        data={[
          serviceSchema(locale as "fr" | "en"),
          breadcrumbSchema([
            { name: isFr ? "Accueil" : "Home", url: `https://nbhc.fr/${locale}` },
            {
              name: isFr ? "Pharmacies" : "Pharmacies",
              url: pageUrl,
            },
          ]),
          faqPageSchema(content.faq ?? []),
        ]}
      />
    </>
  );
}
