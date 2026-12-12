import { getTranslations } from "next-intl/server";
import { METIERS } from "./metiers";
import type { TypePiece } from "@/components/rendu/Icones";

/* Les exemples par métier (passe 6, H12 ; passe 12, R5 : plus de film).
   Les textes viennent de `messages/*.json` (`da.exemples`). Chaque étape est
   posée sur une pièce du système de rendu (components/rendu), choisie d'après
   son texte : la liste est au rapport de la passe 12. */
export type DemoMetier = {
  nom: string;
  titre: string;
  etapes: [string, string, string];
  pieces: [TypePiece, TypePiece, TypePiece];
  fin: string;
  etiquette: string;
  legende: string;
};

/** `automatisation-garage-automobile` → `garage-automobile` */
export const cleExemple = (slug: string) => slug.replace(/^automatisation-/, "");

/* La pièce de chaque étape, d'après son texte (e1, e2, e3). */
export const PIECES: Record<string, [TypePiece, TypePiece, TypePiece]> = {
  "garage-automobile": ["appel", "creneau", "planning"],     // l'appel ; le créneau proposé ; le planning, avec sa fiche
  "artisan-btp": ["message", "devis", "rappel"],             // la demande écrite ; le devis à vos prix ; la relance
  "restaurant": ["appel", "planning", "rappel"],             // le téléphone ; le plan de salle ; la confirmation de la veille
  "opticien": ["fiche", "message", "stock"],                 // la commande prête ; le message au client ; le stock
  "organisme-formation": ["fiche", "document", "rappel"],    // l'inscription ; la convocation ; la relance des pièces
  "agence-de-voyage": ["message", "fiche", "devis"],         // la demande ; la fiche ; le devis
  "salon-de-coiffure": ["appel", "creneau", "rappel"],       // l'appel ; le créneau ; le rappel de la veille
  "salle-de-sport": ["creneau", "rappel", "liste"],          // le cours réservé ; le rappel ; la liste d'attente
  "association-sportive": ["document", "message", "rappel"], // les dossiers ; les pièces demandées ; la relance
  "marque-cosmetique": ["fiche", "stock", "liste"],          // la commande ; le stock ; les avis rangés
  "pharmacie": ["alerte", "liste", "document"],              // la rupture ; la liste des produits ; la commande
};

export async function demoMetier(locale: string, slug: string): Promise<DemoMetier> {
  const t = await getTranslations({ locale, namespace: "da.exemples" });
  const fr = locale === "fr";
  const cle = cleExemple(slug);
  const m = METIERS.find((x) => x.slug === slug);
  if (!m) throw new Error(`métier inconnu : ${slug}`);
  const pieces = PIECES[cle];
  if (!pieces) throw new Error(`pièces inconnues : ${cle}`);
  const nom = fr ? m.fr : m.en;
  return {
    nom,
    titre: t(`${cle}.titre`),
    etapes: [t(`${cle}.e1`), t(`${cle}.e2`), t(`${cle}.e3`)],
    pieces,
    fin: t(`${cle}.fin`),
    etiquette: t("etiquette", { metier: nom }),
    legende: t("legende"),
  };
}
