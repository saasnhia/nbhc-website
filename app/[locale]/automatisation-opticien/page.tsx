import { setRequestLocale, getTranslations } from "next-intl/server";
import SceneSecteur from "../../../components/SceneSecteur";
import SectorPageContent, { type SectorContent } from "../../../components/SectorPageContent";
import JsonLd from "../../../components/JsonLd";
import { serviceSchema, breadcrumbSchema, faqPageSchema } from "../../../lib/schema";
import { zipFlowSteps, type FlowStepKind } from "../../../components/AutomationFlow";

const FLOW_KINDS: Record<string, FlowStepKind[]> = {
  "W-OPT-02": ["trigger", "process", "action", "validation"],
  "W-OPT-03": ["trigger", "process", "action", "validation"],
};
const FLOW_MSG_KEY: Record<string, string> = {
  "W-OPT-02": "wopt02",
  "W-OPT-03": "wopt03",
};

const contentFr: SectorContent = {
  eyebrow: "Magasins d'optique et réseaux multi-boutiques",
  h1: "Des commandes et un stock suivis, sans y passer vos journées",
  intro:
    "Une commande prête dont le client n'a pas été prévenu, un stock qui ne dit pas la même chose d'une boutique à l'autre : ce sont des tâches de fond, répétitives, qui n'ont rien à voir avec l'examen de vue ou le conseil en magasin. On peut les automatiser : vous restez l'opticien qui examine, conseille et vend. NBHC n'est ni opticien-optométriste ni professionnel de santé : jamais on ne réalise l'examen ni ne facture à votre place.",
  painTitle: "Ce qui fait fuir du chiffre d'affaires sans que personne ne le voie",
  painIntro:
    "Sur un réseau de boutiques, ces tâches ne se font pas toujours sans un outil dédié : le temps manque, pas le sérieux.",
  painPoints: [
    {
      title: "Le \"c'est prêt ?\" sature l'accueil",
      description:
        "Sans notification automatique dès la fin de fabrication, le client appelle ou repasse pour rien, et l'équipe perd du temps à vérifier le statut commande par commande.",
    },
    {
      title: "Le stock ne dit pas la même chose d'une boutique à l'autre",
      description:
        "Sans synchronisation continue, une monture vendue en boutique A reste affichée disponible en boutique B : le client se déplace pour rien, ou le réassort part trop tard.",
    },
  ],
  automationsTitle: "Les automatisations qu'on peut construire pour vous",
  automationsIntro:
    "On choisira avec vous les automatisations utiles selon votre profil (boutique indépendante ou réseau multi-sites), en commençant par une seule.",
  automations: [
    {
      code: "W-OPT-02",
      title: "Notification automatique \"commande prête\"",
      description:
        "Le statut de fabrication chez le façonnier sera suivi (le seul statut de la commande, rien d'autre), et un SMS partira dès que la commande (monture, verres) sera prête à récupérer, pour éviter les appels « c'est prêt ? » et les déplacements inutiles.",
    },
    {
      code: "W-OPT-03",
      title: "Synchronisation du stock multi-boutiques",
      description:
        "Chaque vente, dans n'importe quelle boutique du réseau, mettra à jour un stock partagé, avec une alerte de réassort dès qu'une référence passera sous un seuil que vous définirez. Vous validerez chaque commande de réassort ; l'automatisation ne passera jamais commande à votre place.",
    },
  ],
  geoTitle: "Une offre nationale, pensée pour les réseaux multi-boutiques",
  geoText:
    "L'offre s'adresse à tout magasin d'optique en France, qu'il soit indépendant ou intégré à un réseau de plusieurs boutiques : la synchronisation de stock prend tout son sens à partir de 2 points de vente. Le diagnostic de 30 minutes permet d'identifier les tâches précises qui vous coûtent le plus de temps.",
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "Est-ce que l'IA fait l'examen de vue ou prescrit des lunettes ?",
      answer:
        "Non, jamais. L'examen de vue et toute prescription restent la responsabilité de l'opticien-optométriste ou de l'ophtalmologiste, exactement comme aujourd'hui.",
    },
    {
      question: "Ça marche avec mon logiciel de caisse ou de gestion actuel ?",
      answer:
        "On se connecte au logiciel métier que vous utilisez déjà quand c'est possible : votre logiciel reste au centre, l'automatisation travaille à côté.",
    },
    {
      question: "Comment ça se passe pour un réseau de plusieurs boutiques ?",
      answer:
        "Le stock est centralisé au niveau du réseau, mais chaque boutique garde son autonomie de vente et de conseil. Le réassort est simplement coordonné pour que l'information soit la même partout.",
    },
  ],
  ctaText:
    "30 minutes pour identifier ce qui vous prend le plus de temps entre le suivi des commandes et le stock multi-boutiques, et savoir si une automatisation vous ferait gagner du temps.",
  ctaButton: "Réserver mon diagnostic gratuit",
  diagnosticNote: "30 minutes, gratuit, sans engagement.",
  relatedSectorsTitle: "Les autres métiers",
  relatedSectors: [
    { label: "Marques de cosmétique & parfumerie", href: "/fr/automatisation-marque-cosmetique" },
    { label: "Officines de pharmacie", href: "/fr/automatisation-pharmacie" },
    { label: "Salons de coiffure", href: "/fr/automatisation-salon-de-coiffure" },
  ],
  backLabel: "Retour",
};

const contentEn: SectorContent = {
  eyebrow: "Optical stores and multi-store networks",
  h1: "Orders and stock tracked, without spending your days on it",
  intro:
    "An order ready that the client was never told about, stock that doesn't match from one store to another: these are recurring background tasks with nothing to do with the eye exam or in-store advice. We can automate them: you stay the optician who examines, advises and sells. NBHC is neither an optician-optometrist nor a healthcare professional: we never perform the exam or bill on your behalf.",
  painTitle: "What quietly costs a store revenue",
  painIntro:
    "Across a network of stores, these tasks don't always happen without a dedicated tool: time runs short, not care.",
  painPoints: [
    {
      title: "\"Is it ready?\" floods the front desk",
      description:
        "Without an automatic notification once manufacturing is done, the client calls or stops by for nothing, and the team loses time checking order status one by one.",
    },
    {
      title: "Stock doesn't match from one store to another",
      description:
        "Without continuous sync, a frame sold in store A still shows available in store B: the client travels for nothing, or restocking happens too late.",
    },
  ],
  automationsTitle: "The automations we can build for you",
  automationsIntro:
    "We will pick the useful automations with you, based on your profile (independent store or multi-site network), starting with just one.",
  automations: [
    {
      code: "W-OPT-02",
      title: "Automatic \"order ready\" notification",
      description:
        "Manufacturing status with the lab will be tracked (the order status only, nothing else), and an SMS will go out as soon as the order (frame, lenses) is ready to pick up, to avoid \"is it ready?\" calls and pointless trips.",
    },
    {
      code: "W-OPT-03",
      title: "Multi-store stock synchronization",
      description:
        "Every sale, in any store of the network, will update a shared stock, with a restock alert once a reference drops below a threshold you define. You will approve each restock order; the automation will never order on your behalf.",
    },
  ],
  geoTitle: "A national offer, built for multi-store networks",
  geoText:
    "The offer is open to any optical store in France, independent or part of a multi-store network: stock sync matters most from 2 locations on. The 30-minute diagnostic identifies the specific tasks costing you the most time.",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "Does the AI perform the eye exam or prescribe glasses?",
      answer:
        "No, never. The eye exam and any prescription stay the responsibility of the optician-optometrist or ophthalmologist, exactly as today.",
    },
    {
      question: "Does this work with my current point-of-sale or management software?",
      answer:
        "We connect to the software you already use when possible: your software stays at the center, the automation works alongside it.",
    },
    {
      question: "How does this work for a multi-store network?",
      answer:
        "Stock is centralized at the network level, but each store keeps its own autonomy for sales and advice. Restocking is simply coordinated so the information matches everywhere.",
    },
  ],
  ctaText:
    "30 minutes to identify what's taking up the most of your time between order tracking and multi-store stock, and find out whether automation would save you time.",
  ctaButton: "Book my free diagnostic",
  diagnosticNote: "30 minutes, free, no commitment.",
  relatedSectorsTitle: "Other trades",
  relatedSectors: [
    { label: "Cosmetics & fragrance brands", href: "/en/automatisation-marque-cosmetique" },
    { label: "Pharmacies", href: "/en/automatisation-pharmacie" },
    { label: "Hair salons", href: "/en/automatisation-salon-de-coiffure" },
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
  const pageUrl = `https://www.nbhc.fr/${locale}/automatisation-opticien`;

  const t = await getTranslations({ locale, namespace: "automationFlows.opticien" });
  const content: SectorContent = {
    ...baseContent,
    automations: baseContent.automations.map((a) => {
      if (a.code === "W-OPT-02") {
        /* La scene 3D remplace le diagramme AutomationFlow — le jumeau
           SIMPLE de la carte (detecte -> SMS) : paquet a coche d'or (la
           commande prete), boite d'envoi actee, lunettes muettes. Gate du
           protocole gate 69 : comprehension en releve, bloquants choix +
           fidelite + ASP. Ancres re-emises (secteur-opt-commande). */
        return {
          ...a,
          customFlow: (
            <SceneSecteur
              fichier="secteur-opt-commande"
              alt={t("commandeSceneAlt")}
              etiquettes={[
                { texte: t("commandeLabelPrete"), x: 0.02, y: 0.3, cx: 0.2084, cy: 0.5888, largeurMax: 0.3 },
                { texte: t("commandeLabelSms"), x: 0.5, y: 0.2, cx: 0.7448, cy: 0.3501, largeurMax: 0.26 },
                { texte: t("commandeLabelRetrait"), x: 0.98, y: 0.26, cx: 0.8539, cy: 0.408, largeurMax: 0.3 },
              ]}
            />
          ),
        };
      }
      /* W-OPT-03 — LA SCENE 3D N'ENTRE PAS : VERDICT « N RESTE » (gate 71).
         Deux iterations, douze lecteurs, CHOIX FINAL N 12/12. It.1 : deux
         presentoirs jumeaux relies par un aller-retour — quatre objets sur
         cinq n'etaient pas nommes. It.2 : un seul stock, flux convergents,
         lunettes a l'echelle actee — les objets SE NOMMENT enfin, et la
         scene perd quand meme, sur un motif neuf : le triangle place entre
         deux paires symetriques se lit « pivot de balance », donc
         « arbitrage entre boutiques », le contresens exact du bloc. La
         scene et son depouillement restent dans nbhc-broll
         (scene_secteur_opt_stock.py, fid-sos01 / fid-sos02,
         verbatims_sos_gate71.md). Ne pas la re-integrer sans un nouveau gate. */
      /* W-OPT-01 — LA SCENE 3D N'ENTRE PAS : VERDICT « N RESTE » (gate 70).
         Deux iterations, douze lecteurs, CHOIX FINAL N 12/12. La scene
         gagnait l'esthetique et l'ASP, elle perdait le bloquant a chaque
         fois pour le meme motif : ses objets ne se nomment pas sans leurs
         etiquettes, et une image qu'il faut legender redit le texte du bloc
         au lieu de l'aider. Le diagramme AutomationFlow garde le slot ; la
         scene est conservee dans nbhc-broll (scene_secteur_opt_relance.py,
         sceaux fid-sor01 / fid-sor02) avec son depouillement complet dans
         verbatims_sor_gate70.md. Ne pas la re-integrer sans un nouveau gate. */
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
              name: isFr ? "Opticiens" : "Opticians",
              url: pageUrl,
            },
          ]),
          faqPageSchema(content.faq ?? []),
        ]}
      />
    </>
  );
}
