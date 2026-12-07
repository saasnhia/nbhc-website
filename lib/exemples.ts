import { getTranslations } from "next-intl/server";
import { METIERS } from "./metiers";

/* Les démonstrations par métier (passe 6, H12). Les textes viennent de
   `messages/*.json` (`da.exemples`), recopiés de `metiers-v6/textes.json` :
   ce sont ceux qui sont incrustés dans les films. Le film d'un métier est
   `exemple-<fin de l'adresse>` en français, `…-en` en anglais. */
export type DemoMetier = {
  film: `exemple-${string}`;
  nom: string;
  titre: string;
  etapes: [string, string, string];
  fin: string;
  description: string;
  legende: string;
  pause: string;
  lire: string;
};

/** `automatisation-garage-automobile` → `garage-automobile` */
export const cleExemple = (slug: string) => slug.replace(/^automatisation-/, "");

export async function demoMetier(locale: string, slug: string): Promise<DemoMetier> {
  const t = await getTranslations({ locale, namespace: "da.exemples" });
  const tc = await getTranslations({ locale, namespace: "da.commun" });
  const fr = locale === "fr";
  const cle = cleExemple(slug);
  const m = METIERS.find((x) => x.slug === slug);
  if (!m) throw new Error(`métier inconnu : ${slug}`);
  const nom = fr ? m.fr : m.en;
  const titre = t(`${cle}.titre`);
  const etapes: [string, string, string] = [t(`${cle}.e1`), t(`${cle}.e2`), t(`${cle}.e3`)];
  const fin = t(`${cle}.fin`);
  return {
    film: `exemple-${cle}${fr ? "" : "-en"}`,
    nom,
    titre,
    etapes,
    fin,
    description: t("description", { metier: nom, titre, e1: etapes[0], e2: etapes[1], e3: etapes[2], fin }),
    legende: t("legende"),
    pause: tc("pause"),
    lire: tc("lire"),
  };
}
