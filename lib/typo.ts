/* typo() : la ponctuation française des messages, appliquée une seule fois,
   au chargement des messages français (i18n/request.ts). Passe 9, réponse du
   fondateur à la question 7 de la passe 7c.

   Ce qui s'applique (U+00A0, espace insécable, présente dans les polices
   servies) :
   - avant « : » ;
   - entre un nombre et son unité (liste UNITES ci-dessous : €, %, h, min, jours, Mo, km…).

   Ce qui ne s'applique PAS, et pourquoi : les règles en U+202F (espace fine
   insécable avant « ; », « ! », « ? » et à l'intérieur des guillemets « »)
   et en U+2011 (trait d'union insécable, « contactez-nous »). Mesuré le
   10/12/2026 dans les fichiers de police servis (Fraunces et Geist,
   sous-ensemble latin de next/font) : ni U+202F ni U+2011 n'y ont de glyphe.
   Les écrire ferait chercher le caractère dans une autre police.

   Seules les espaces ordinaires (U+0020) sont remplacées : une espace déjà
   insécable dans un message reste telle quelle, rien n'est doublé. Les
   arguments ICU ({metier}, {n}…) et les balises (<b>…</b>) ne sont jamais
   touchés : la fonction ne travaille que sur le texte entre eux. */

const UNITES = [
  "€", "%", "h", "min", "minutes", "heures", "s", "secondes", "jours", "semaines", "mois", "ans",
  "Mo", "Ko", "Go", "km", "m", "cm", "mm", "kg", "g", "px",
];
const UNITE = new RegExp(`(\\d) (${UNITES.map((u) => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}])`, "gu");

function texte(s: string): string {
  return s.replace(/ :/g, " :").replace(UNITE, "$1 $2");
}

/** Découpe une chaîne ICU en texte libre et en parties protégées
 *  ({argument}, avec imbrication, et <balise>), puis ne corrige que le texte. */
export function typo(s: string): string {
  let sortie = "";
  let tampon = "";
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "{") {
      sortie += texte(tampon);
      tampon = "";
      let profondeur = 0;
      let j = i;
      for (; j < s.length; j++) {
        if (s[j] === "{") profondeur++;
        else if (s[j] === "}" && --profondeur === 0) break;
      }
      sortie += s.slice(i, j + 1);
      i = j + 1;
    } else if (c === "<") {
      const fin = s.indexOf(">", i);
      if (fin === -1) { tampon += c; i++; continue; }
      sortie += texte(tampon);
      tampon = "";
      sortie += s.slice(i, fin + 1);
      i = fin + 1;
    } else {
      tampon += c;
      i++;
    }
  }
  return sortie + texte(tampon);
}

type Messages = { [cle: string]: string | Messages | Messages[] | string[] };

/** Applique typo() à toutes les chaînes d'un catalogue de messages. */
export function typoMessages<T>(m: T): T {
  if (typeof m === "string") return typo(m) as T;
  if (Array.isArray(m)) return m.map((x) => typoMessages(x)) as T;
  if (m && typeof m === "object") {
    const r: Messages = {};
    for (const [k, v] of Object.entries(m as Messages)) r[k] = typoMessages(v);
    return r as T;
  }
  return m;
}
