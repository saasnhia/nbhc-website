---
name: nbhc.fr
description: Le document. Fond papier froid, encre, l'or réservé au carré du logo, aux marqueurs d'état et aux liens.
colors:
  papier: "#FBFBFA"
  table: "#EEEEEA"
  feuille: "#FFFFFF"
  encre: "#16171A"
  doux: "#55585E"
  text-dim: "#5E6167"
  ligne: "#DCDCD6"
  ligne-forte: "#C9C9C2"
  or: "#C4973A"
  or-texte: "#7E5B1C"
  focus: "#7E5B1C" # var(--focus) = var(--or-texte)
  ecran: "#121316"
  card-hover: "#F4F4F1"
  encre-survol: "#2A2C31" # pas un jeton : écrit en dur dans .bouton:hover et .bouton-or:hover
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.125rem, 5.2vw, 3.5rem)"
    fontWeight: 560
    lineHeight: 1.05
    letterSpacing: "-0.018em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.75rem, 4.2vw, 3rem)"
    fontWeight: 560
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  chapeau:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.6vw, 1.25rem)"
    lineHeight: 1.5
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.8125rem"
    lineHeight: 1.45
rounded:
  document: "2px"
  capture: "10px"
  table: "20px"
  pilule: "999px"
spacing:
  gouttiere-telephone: "16px"
  gouttiere-ordinateur: "32px"
  section-telephone: "56px"
  section-ordinateur: "112px"
  conteneur: "1200px"
components:
  bouton:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.feuille}"
    rounded: "{rounded.pilule}"
    height: "48px"
    padding: "10px 22px"
  bouton-hover:
    backgroundColor: "{colors.encre-survol}"
  lien-sec:
    textColor: "{colors.encre}"
    height: "44px"
  etat:
    textColor: "{colors.or-texte}"
  metiers-onglet:
    backgroundColor: "{colors.feuille}"
    textColor: "{colors.encre}"
    rounded: "{rounded.pilule}"
    height: "44px"
    padding: "0 16px"
  metiers-onglet-selected:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.feuille}"
  film:
    backgroundColor: "{colors.table}"
    rounded: "{rounded.capture}"
  ecran:
    backgroundColor: "{colors.ecran}"
    rounded: "{rounded.capture}"
---

<!-- Passe 9, 10/12/2026. Tiré du code de la branche da/refonte-2026 dans
     la passe 9, commitée en 7100fda et 8a460af (avant la passe 9 : f786f11). Aucun numéro de ligne : chaque renvoi nomme le fichier et le
     sélecteur CSS, la fonction, le composant ou le jeton ; pour DA.md, la
     section (§) et une phrase courte. Rien n'est décidé ici : ce fichier
     décrit ce qui est servi, cite sa source à chaque règle, et liste ses
     doutes. Aucune valeur n'y est inventée ; les inventaires sont mesurés par
     des scripts hors dépôt (outil-stage\nbhc-da\agents\design-9\tailles.cjs,
     compte-typo.mjs ; site8-travail\design\inventaire.cjs, contrastes.cjs),
     et la section 9 ne propose que des valeurs déjà présentes, en attente de GO. -->

# Système de design : nbhc.fr

## Vue d'ensemble

**Étoile du Nord : « Le document »** (direction D2, retenue dans `DA.md` §0, « Retenue : D2 »).

Le sujet de NBHC, ce sont des documents (devis, factures, comptes rendus, cadrages) : la page les pose au centre, sur une **table** teintée, avec une ombre de papier, au lieu de décorer autour (`DA.md` §0, « Le sujet de NBHC, ce sont des documents » et « les documents reposent sur une table teintée »). Fond papier froid, texte à l'encre, et l'or devient un **marqueur** : le carré du logo, l'état, l'étape en cours, le soulignement des liens (`app/globals.css`, commentaire d'en-tête « SYSTÈME DE DESIGN « LE DOCUMENT » » ; `DA.md` §0, « il devient le marqueur de la marque »). Le fond noir a été écarté comme « template SaaS vu mille fois » (`DA.md` §0).

Ordre de priorité des sources, appliqué partout dans ce fichier : `CLAUDE.md` du dépôt, puis `REGLES_AGENTS.md`, puis `.claude/rules/outils-design.md`, puis ce fichier, puis tout skill. Quand `DA.md` (une intention) et le code divergent, **le code est décrit** et l'écart est écrit en section 8.

**Caractéristiques :**
- Clair, papier froid (`--papier #FBFBFA`), jamais crème (`DA.md` §1, `--papier` : « blanc froid, pas de crème »).
- Deux familles libres, servies par le site : Fraunces pour les titres, Geist pour le reste (`app/[locale]/layout.tsx`, appels `Fraunces(...)` et `Geist(...)`).
- Un bouton plein par écran ; l'appel secondaire est un lien souligné (`app/globals.css`, `.bouton`, commentaire « Un seul par écran » ; `.lien-sec`, commentaire « Appel secondaire : un lien souligné »).
- Le volume (lumière, ombre de contact, épaisseur) seulement sur les documents en 3D (H3 ; `app/globals.css`, bloc « Le devis en 3D », `.d3-*` et `.v-ombrage`, `.v-reflet`, `.v-ombre`).
- Les films se jouent seuls, sans lecteur visible (H13), **sauf les films pilotés de l'accueil sur ordinateur (« L'atelier », l'emboîtement F7), qui suivent le défilement** (R1, 10/12/2026 ; section 13).

> Correspondance avec le format d'impeccable (`reference/document.md`) : le brief de la passe 8 impose ses propres sections (1 à 10) et le français ; les huit sections canoniques y sont réparties ainsi : Colors → 3, Typography → 1, Layout → 2, Elevation & Depth et Shapes → 3 bis, Components → 5, Do's and Don'ts → 7 et 9. Écart de format signalé, pas tranché.

---

## 1. Typographie

### Familles
- **Fraunces** (titres), variable avec axe optique `opsz`, `--font-titre`, repli Georgia, serif (`app/[locale]/layout.tsx`, `Fraunces({ variable: "--font-titre", axes: ["opsz"] })` ; `app/globals.css`, `.t-display` et `.t-titre`, `font-family`).
- **Geist** (texte et interface), `--font-texte`, repli system-ui, sans-serif (`app/[locale]/layout.tsx`, `Geist({ variable: "--font-texte" })` ; `app/globals.css`, `body`).
- Licence SIL OFL 1.1, téléchargées au build par `next/font/google`, servies par le site : « aucune requête vers un service tiers » (`app/[locale]/layout.tsx`, commentaire au-dessus de `Fraunces(...)`). Sous-ensemble `latin`, `display: swap`.
- Anciens noms branchés sur les nouveaux : `--font-syne` → titre, `--font-dm-sans` → texte (`app/globals.css`, `:root`). Le logo est en chemins SVG, il ne dépend d'aucune police (`DA.md` §2, « le logo est vectorisé »).

### Échelle servie (classes `.t-*`)
| Rôle | Classe | Famille, graisse | Taille | Interligne | Approche | Source |
|---|---|---|---|---|---|---|
| Display (titre du héros) | `.t-display` | Fraunces 560 | `clamp(2.125rem, 5.2vw, 3.5rem)` | 1.05 | -0.018em | `app/globals.css`, `.t-display` |
| Titre de section | `.t-titre` | Fraunces 560 | `clamp(1.75rem, 4.2vw, 3rem)` | 1.1 | -0.015em | `app/globals.css`, `.t-titre` |
| Sous-titre | `.t-sous-titre` | Geist 600 | 1.25rem | 1.3 | -0.01em | `app/globals.css`, `.t-sous-titre` |
| Chapeau | `.t-chapeau` | Geist, `--doux` | `clamp(1.0625rem, 1.6vw, 1.25rem)` | 1.5 | | `app/globals.css`, `.t-chapeau` |
| Corps | `body` | Geist | 1rem | 1.6 | | `app/globals.css`, `body` |
| Légende | `.t-legende` | Geist, `--doux`, `max-width: 68ch` | 0.8125rem | 1.45 | | `app/globals.css`, `.t-legende` |
| État | `.etat` | Geist 600, `--or-texte` | 0.875rem | | | `app/globals.css`, `.etat` |
| Surtitre (une fois, héros de l'accueil) | `.surtitre` | Geist 600, capitales | 0.8125rem | | 0.08em | `app/globals.css`, `.surtitre` |

Emploi mesuré dans les `.tsx` (jetons exacts dans la valeur d'un attribut `className`, chaîne ou gabarit ; script `tailles.cjs`) : `.t-legende` 50 (15 fichiers), `.t-titre` 17, `.t-chapeau` 16, `.t-sous-titre` 15, `.etat` 12, `.t-display` 6, `.surtitre` 1 (`app/[locale]/page.tsx`, `<p className="surtitre">` du héros). La même méthode redonne 49 pour `.t-legende` au commit 45f74f8 : le +1 est la ligne du nom du guide sur `/guide` (passe 9).

**La règle du plancher de légende.** Rien de plus petit que 0.8125rem (13 px) dans le système (`DA.md` §2, « Échelle (rôles) », `legende` 0.8125rem « jamais plus petit »). Le code descend encore plus bas à deux endroits (voir l'inventaire) : écart, pas règle.

### Inventaire des tailles hors classes (mesuré, arbre de travail du 10/12/2026)
**Méthode.** Script `tailles.cjs` (dans `outil-stage\nbhc-da\agents\design-9\`, sortie `tailles.txt`) : motifs textuels sur les 64 `.tsx` du dépôt (hors `node_modules`, `.next`, `.claude`, `public`) ; trois familles comptées séparément : `fontSize:` en style en ligne (un nombre vaut des px), `font-size:` dans les chaînes CSS des `.tsx` (blocs `<style>`, HTML produit par `renderMarkdown`), et `text-[…]` de Tailwind. Ce n'est pas l'AST (voir les doutes du journal).

- **Style en ligne** : 113 occurrences, 26 valeurs. Les plus fréquentes : 1.25rem ×29, 1.0625rem ×10, 15 px ×8, `clamp(1.75rem, 4.2vw, 3rem)` ×7, 0.875rem ×7, 1.5rem ×7, 14 px ×6, 0.8125rem ×5, 17 px ×5, 0.9375rem ×4, 16 px ×4, `clamp(22px, 3vw, 32px)` ×3. Les autres valeurs n'apparaissent qu'une ou deux fois.
- **CSS dans les `.tsx`** : 6 occurrences, toutes dans les pages non refaites : 0.8125rem ×2, 0.875rem, 1rem, 1.0625rem, 1.25rem.
- **Tailwind** : 7 occurrences, 6 valeurs, toutes arbitraires : `text-[15px]` ×2, `text-[16px]`, `text-[0.9375rem]`, `text-[24px]`, `text-[19px]`, `text-[14.5px]`.
- **Les sept pages non refaites** (faq, blog, blog/[slug], cgu, cgv, mentions-legales, politique-confidentialite) **n'ont plus aucune taille en px** depuis la passe 9 : en ligne, 48 occurrences (1.25rem ×28, `clamp(1.75rem, 4.2vw, 3rem)` ×7, 0.875rem ×7, 0.8125rem ×4, 1.0625rem, 0.9375rem) ; en CSS, les 6 ci-dessus ; aucune classe Tailwind de taille. Correspondance appliquée (journal `site9-travail\c14-tailles.json`) : `clamp(28px, 4vw, 40px)` → `clamp(1.75rem, 4.2vw, 3rem)` (la taille de `.t-titre`), 22 → 1.25rem, 18 → 1.0625rem, 15 → 0.9375rem, 14 → 0.875rem, 13 et 12 → 0.8125rem ; en plus, hors de ce journal, la question de `/faq` (bloc `<style>`, `.faq-question`) passe de 16px à 1rem.
- **Avant la passe 9** (même script sur HEAD f786f11) : en ligne, 22 px ×28, 14 px ×13, 15 px ×9, 13 px ×6… ; en CSS, 12px ×2, 14px, 16px, 18px, 22px.
- **Plus petites** : 11 px (`components/PreuveWorkflow.tsx`, intertitre de `Temps()`), 12 px (`components/LanguageSwitcher.tsx`, style `segment()`), sous le plancher ; 13 px ×2, au plancher (`components/Contact.tsx`, `<dt>` des coordonnées ; `components/SectorPageContent.tsx`, une note en bas de page).

### Graisses
Système : 560 (titres Fraunces), 600 (sous-titre, état, surtitre, bouton), 500 (lien secondaire, onglet), 400 (corps) (`app/globals.css`). Inventaire en ligne (`fontWeight:`, script `inventaire.cjs` de la passe 8 relancé sur l'arbre de travail) : 600 ×53, 560 ×9, 700 ×9, 500 ×3, 300 ×1 ; Tailwind `font-medium` ×2. Le 600 de plus qu'à la passe 8 est la ligne du nom du guide (`app/[locale]/guide/page.tsx`). **Le 700 et le 300 ne sont pas seulement dans les pages non refaites** (correction de la passe 9) : 700 dans `app/[locale]/blog/page.tsx` (titre de carte, ×1), `components/PreuveWorkflow.tsx` (×2) et `components/SectorPageContent.tsx` (×6) ; 300 dans `components/SectorPageContent.tsx` (×1).

### Habillage du texte
- `h1, h2, h3 { text-wrap: balance }`, `p { text-wrap: pretty }` (`app/globals.css`, sélecteurs `h1, h2, h3` et `p`). Les libellés des schémas `AutomationFlow` sont aussi en `text-wrap: balance` (`components/AutomationFlow.tsx`, `FlowNode`, style du `<span>`, passe 9).
- **Longueur de ligne** : le chapeau est borné à **36em** (`app/globals.css`, `.t-chapeau`) ; la légende à **68ch** (`.t-legende`, passe 9) ; la réponse de la FAQ à **68ch**, sur l'accueil (`components/FAQ.tsx`, style de la réponse, au lieu de 720 px) et sur `/faq` (`app/[locale]/faq/page.tsx`, `<p>` de la réponse). Ailleurs, en ligne : `32em` ×4, `18em` ×3, `16em`, `24em`, `36em` ; et des bornes en px (800 ×7, 680 ×4, 880 ×4, 980 ×3, 620 ×2…). `DA.md` §2 vise une « mesure 60–70 caractères » : 68ch y entre pour la légende et la FAQ ; non mesuré au rendu.
- **Chiffres** : `.chiffres` est retirée (passe 9) ; `tabular-nums` n'est servi qu'en ligne, dans `components/Contact.tsx` (`<dd>` des coordonnées, `fontVariantNumeric`).
- **Ponctuation française** (passe 9, réponse du fondateur à la question 7 de la passe 7c) : `lib/typo.ts`, fonctions `typo()` et `typoMessages()`, appliquées une seule fois au chargement des messages **français** (`i18n/request.ts`, `getRequestConfig`, `locale === "fr"`). Elles posent une espace insécable U+00A0 avant « : » et entre un nombre et son unité (liste `UNITES` : €, %, h, min, Mo, km, px…). Les arguments ICU (`{metier}`, `{n}`, avec leur imbrication) et les balises (`<b>…</b>`) ne sont jamais touchés ; seule une espace ordinaire est remplacée. **Non appliquées** : U+202F (espace fine insécable avant « ; », « ! », « ? » et dans les guillemets) et U+2011 (trait d'union insécable), parce qu'elles n'ont pas de glyphe dans les polices servies (commentaire d'en-tête de `lib/typo.ts`, mesure du 10/12/2026). Effet mesuré sur `messages/fr.json` (script `compte-typo.mjs`) : 83 chaînes sur 742 changent ; 75 espaces insécables avant « : », 14 entre un nombre et son unité, 89 en tout (le script `compte-typo.mjs` comptait aussi les 5 « chiffre + : » déjà dans les 75 ; recompte : `agents\design-9-verif\typo-recompte.cjs`). Le même relevé est dans `site9-travail\typo\changements.json` (83 entrées).

---

## 2. Espacement

### Conteneur et gouttières
`.conteneur` : largeur 100 %, `max-width: 1200px`, centré, gouttière **16 px**, **32 px** à partir de 900 px (`app/globals.css`, `.conteneur`). 30 emplois.

### Rythme vertical
`.section` : **56 px** haut et bas, **112 px** à partir de 900 px (`app/globals.css`, `.section`). 24 emplois (jetons exacts dans `className` ; la passe 8 en comptait 27 par une autre méthode, non retrouvée). `.section-table` pose la bande teintée `--table` (12 emplois).
Ancre sous la barre fixe : `section[id] { scroll-margin-top: 80px }` (`app/globals.css`, `section[id]`) ; barre de 64 px de haut (`components/Nav.tsx`, `<nav>`, `height: 64`).

### Grilles servies
- **Héros de l'accueil** (passe 9, H14) : `.conteneur` en grille, `min-[900px]:grid-cols-[1.05fr_1fr]`, écart `gap-10` puis `min-[900px]:gap-14` (`app/[locale]/page.tsx`, héros). En mode « défilement » (section 4), l'enveloppe `.heros` fait `calc(200vh - 64px)` de haut, sans marge ; `.heros-colle` est collée à `top: 64px`, haute de `calc(100vh - 64px)`, contenu centré verticalement. **À partir de 1200 px** (même condition de mouvement et de hauteur) : le texte reste aligné sur la barre (`padding-left: calc((100vw - 1200px) / 2 + 32px)`), dans une colonne de **29rem** ; le film prend le reste, **jusqu'au bord droit de l'écran** (`max-width: none`, `padding-right: 0`, `grid-template-columns: 29rem minmax(0, 1fr)`, `column-gap: 48px`) (`app/globals.css`, bloc « LE HÉROS DE L'ACCUEIL », `.heros`, `.heros-colle`, `.heros-colle > .conteneur`). Ailleurs, `.heros` garde `padding-top: 40px` et rien ne colle.
- **Récit collant** (≥ 900 px) : deux colonnes `0.9fr / 1.1fr`, écart 64 px (32 px dessous), visuel collant à `top: 96px`, étapes de `min-height: 56vh` (`app/globals.css`, `.recit`, `.recit-visuel`, `.recit-etape`). Sous 900 px, le visuel disparaît, les étapes s'empilent.
- **Devis en 3D** (≥ 900 px) : `1.4fr / 0.8fr`, écart 56 px, figure collante à `top: 88px`, étapes de `72vh` hors mouvement réduit (`app/globals.css`, `.d3`, `.d3-figure`, `.d3-etape`). Scène `min(78vh, 720px)`, 520 px en aperçu (`.d3-scene`, `.d3-apercu .d3-scene`).
- **Métiers de l'accueil** : une colonne, écart 20 px, `margin-top: 28px` ; à ≥ 900 px, `1fr / 2.2fr`, écart 48 px (`app/globals.css`, `.metiers-exemples`).

### Points de rupture
- **900 px** est le point de rupture du système (`min-width: 900px` / `max-width: 899px`, partout dans `app/globals.css` ; `min-[900px]:` ×29 dans les `.tsx`).
- **Nouveaux à la passe 9, pour le seul héros de l'accueil** : **1200 px** de large (colonne de 29rem, film jusqu'au bord) et **600 px de haut** (`min-height: 600px` : en dessous, pas de collage ni de F6d) (`app/globals.css`, bloc « LE HÉROS DE L'ACCUEIL » ; `components/da/HerosFilm.tsx`, `MEDIA_DEFILEMENT`, qui doit rester identique au CSS).
- Le code porte aussi : `lg:` (1024 px de Tailwind) ×55, dont 51 dans `components/SectorPageContent.tsx` et 4 dans `components/AutomationFlow.tsx` ; `max-[700px]:` ×5 (2 et 3 dans ces deux mêmes fichiers) ; `max-[900px]:` ×4 (`components/Contact.tsx`, `components/FAQ.tsx`) ; `min-[600px]`, `max-[600px]`, `md:` ×1 chacun. Écart, section 8.
- Largeurs de contrôle : **390 × 844** et **1440 × 900** (`.claude/rules/outils-design.md`, « Voir le site », point 2). H3 mesure les zones mortes à 1440.

### Inventaire des espacements (mesuré)
Classes Tailwind (86 occurrences, 37 valeurs, inchangé depuis la passe 8) : `gap-14` ×6, `gap-10` ×6, `gap-3` ×6, `gap-8` ×5, `gap-4` ×4, `px-5` ×4, `m-0` ×4, `gap-6`, `gap-2`, `gap-0`, `mt-0`, `mt-4` ×3, `py-28`, `py-16`, `px-10`, `p-9`, `gap-16`, `gap-1.5`, `gap-x-12`, `gap-x-6`, `gap-y-2`, `mt-5`, `mt-6` ×2, et des valeurs isolées dont `gap-[72px]`, `gap-[112px]`, `pl-[68px]`.
Styles en ligne (`gap`, `marginTop`, `marginBottom`, `padding*` ; environ 328 occurrences, 63 valeurs ; script `inventaire.cjs` de la passe 8 relancé sur l'arbre de travail, les clés « 40 » et « 40 , » réunies à la main) : 16 ×41, 40 ×40, 10 ×30, 8 ×20, 24 ×19, 12 ×18, 14 ×17, 6 ×17, 48 ×11, 64 ×10, 20 ×19 (dont 7 `paddingLeft: 20` de la politique de confidentialité), 28 ×8, 56 ×4, 32 ×4, et des sabots de héros `"140px 40px 96px"` ×7, `112px 20px 64px` ×7 (pages non refaites). Le décompte en ligne est approximatif (motif textuel, pas l'AST) : à refaire par l'AST avant toute décision (piège consigné dans `CLAUDE.md`, « Mesurer avant d'affirmer »).

---

## 3. Couleur

### Jetons (`app/globals.css`, `:root`)
**Primaire**
- **Or du logo** (`--or`) : le carré du logo, le carré des marqueurs (`.etat`, `.surtitre`, onglet choisi), le soulignement de `.lien-sec` et de `.lien-or`. **N'est plus l'anneau de focus depuis la passe 9** (voir `--focus`). Jamais un aplat de texte sur clair (`DA.md` §1, `--or` : « jamais un aplat de texte sur clair »).
- **Or de texte** (`--or-texte`) : texte d'état, anciens liens `.lien-or`, et **anneau de focus** par `--focus`. L'ancien `--gold` et `--gold-light` y sont branchés (`app/globals.css`, `:root`, `--gold`, `--gold-light`).
- **Focus** (`--focus: var(--or-texte)`, passe 9, réponse C1 du fondateur) : le seul jeton de focus ; employé par `:focus-visible` global, `.film-toucher:focus-visible` et `.film-son-texte:focus-visible` (`app/globals.css`, `:root`, commentaire « L'anneau de focus (passe 9, réponse C1 du fondateur) »).
- Teintes d'or transparentes, héritées : `--gold-dim` `rgba(196, 151, 58, 0.14)`, `--gold-border` `rgba(196, 151, 58, 0.45)` (`app/globals.css`, `:root`).

**Neutres**
- **Papier** (`--papier`) : fond de page, couleur du thème du navigateur (`app/[locale]/layout.tsx`, `viewport.themeColor`).
- **Table** (`--table`) : surface sous les documents, bandes de section, fond des films avant chargement.
- **Feuille** (`--feuille`) : le document, l'onglet au repos, **le filet intérieur de l'anneau de focus des films** (passe 9).
- **Encre** (`--encre`) : texte, bouton principal, onglet choisi. Survol du bouton : `#2A2C31` (`app/globals.css`, `.bouton:hover`).
- **Doux** (`--doux`) : chapeau, légende, surtitre, onglet non choisi à ≥ 900 px.
- **Texte atténué hérité** (`--text-dim` `#5E6167`, `app/globals.css`, `:root`).
- **Ligne** / **ligne forte** : filets, bordure de l'onglet, cadre du gros plan et de la scène 3D.
- **Écran** (`--ecran`) : cadre des interfaces sombres (`app/globals.css`, `.ecran`).
- `--card-hover` `#F4F4F1`, la même valeur sert, écrite en dur, au dos de la feuille 3D (`app/globals.css`, `:root` et `.d3-dos`).

**La règle du marqueur.** L'or ne remplit rien : il marque (carré de 8 px, rayon 2) ou il souligne (`app/globals.css`, `.surtitre::before`, `.etat::before`, `.lien-sec` `text-decoration-color`). « Aucune pastille » (`DA.md` §4, « État »).

**La règle sans dégradé, sauf la lumière.** `DA.md` §1 : « Aucun dégradé ». Le code en emploie pour la lumière du volume (`app/globals.css`, `.d3-tranche`, `.d3-gauche, .d3-droite`, `.v-ombrage`, `.v-reflet`, `.v-ombre`), autorisée par H3 (03/12/2026), et **une fois hors du volume** : le trait vertical de la frise des pages métier (`components/SectorPageContent.tsx`, `<span aria-hidden>` en `lg:block`, `linear-gradient(to bottom, transparent, var(--gold-border) 6%, var(--gold-border) 94%, transparent)`) : écart.

### Contrastes mesurés (WCAG 2.x ; script `site8-travail\design\contrastes.cjs`, sortie `contrastes.txt`)
| Couple | Rapport | Seuil visé |
|---|---|---|
| encre sur papier | 17.31:1 | texte 4.5 |
| encre sur table | 15.41:1 | texte 4.5 |
| encre sur feuille | 17.92:1 | texte 4.5 |
| encre sur `#F4F4F1` | 16.27:1 | texte 4.5 |
| doux sur papier | 6.89:1 | texte 4.5 |
| doux sur table | 6.13:1 | texte 4.5 |
| doux sur feuille | 7.13:1 | texte 4.5 |
| text-dim sur papier | 6.00:1 | texte 4.5 |
| text-dim sur table | 5.34:1 | texte 4.5 |
| or-texte sur papier (texte, et **anneau de focus** depuis la passe 9) | 5.96:1 | texte 4.5 ; non-texte 3 |
| or-texte sur table (idem) | 5.31:1 | texte 4.5 ; non-texte 3 |
| or-texte sur feuille (idem, et contre le filet intérieur des films) | 6.18:1 | texte 4.5 ; non-texte 3 |
| blanc sur encre (bouton) | 17.92:1 | texte 4.5 |
| blanc sur `#2A2C31` (bouton survolé) | 13.97:1 | texte 4.5 |
| or sur papier (ancien anneau, jusqu'à la passe 8) | 2.59:1 | non-texte 3 |
| or sur table (ancien anneau) | 2.30:1 | non-texte 3 |
| or sur feuille (ancien anneau) | 2.68:1 | non-texte 3 |
| or sur écran (ancien anneau de `.film-toucher`) | 6.93:1 | non-texte 3 |
| ligne-forte sur feuille (bordure de l'onglet) | 1.66:1 | non-texte 3, si la bordure seule identifie le contrôle |
| ligne sur papier (filet décoratif) | 1.33:1 | sans seuil |

Les affirmations de `DA.md` tiennent pour le texte (§1 : `--doux` « ≥ 6:1 sur papier » : 6.89 ; `--or-texte` « ≥ 5:1 » : 5.96 sur papier, 5.31 sur table). **L'anneau de focus passe 3:1 depuis la passe 9** : `--focus` vaut l'or-texte (5.31 à 6.18:1 sur les trois fonds clairs). Sur un film, l'anneau de 3 px est posé dans le cadre (`outline-offset: -3px`) et doublé à l'intérieur d'un filet `--feuille` de 6 px (`box-shadow: inset 0 0 0 6px var(--feuille)`), parce que l'or-texte seul n'atteignait pas 3:1 sur les bords des affiches : il touche le fond de la page d'un côté et le filet blanc de l'autre (`app/globals.css`, `.film-toucher:focus-visible` et son commentaire ; mesures par affiche : `site9-travail\mesures-focus-films.tsv`, hors dépôt, non relues ici).

### 3 bis. Profondeur et formes
- **Ombre de papier**, la seule ombre du système : `--ombre-papier` (`app/globals.css`, `:root`), portée par `.doc` et le recto 3D (`.d3-recto`). La description 3D porte une variante plus dense, `0 24px 48px -28px rgba(22, 23, 26, .45)` (`.d3-desc`).
- Ombres hors système : `components/SectorPageContent.tsx`, nœud de la frise des pages métier (`<span aria-hidden>` en `lg:block`, anneau `0 0 0 4px var(--bg), 0 0 0 5px var(--gold-border)`). Le filet intérieur `--feuille` du focus des films (`.film-toucher:focus-visible`) est une ombre portée en `inset`, pas une profondeur. La lueur or animée d'`AutomationFlow` n'existe plus (passe 9).
- **Rayons hiérarchisés** (`DA.md` §3, « Rayons hiérarchisés, rien d'autre ») : pilule 999 px (bouton, onglet), capture et film 10 px, table et scène 3D 20 px, document 2 px. Présents aussi : 2 px (carré marqueur, focus de `.film-son-texte`), 4 px (anneau de focus global, `app/globals.css`, `a:focus-visible, button:focus-visible, [tabindex]:focus-visible`), 8 px (`.lien-evitement` ; `.hero-apercu img`), 4 % (`.v-ombre`), et les anciens `--radius: 12px`, `--radius-sm: 6px` (`:root`). Inventaire en ligne : 16 occurrences, 7 valeurs : 999 ×4, `var(...)` ×4, 2 ×3, 10 ×2, 6, 8, 12 ×1 ; Tailwind `rounded-full` ×1. Le 50 % de la passe 8 venait d'`AutomationFlow`, retiré avec son animation.

---

## 4. Mouvement

### Ce qui est servi
| Mouvement | Durée | Courbe | Source |
|---|---|---|---|
| Survol : bouton, lien secondaire, ancien bouton or | 150 ms | `ease-out` | `app/globals.css`, `.bouton`, `.lien-sec`, `.bouton-or` |
| Filet de la barre fixe au défilement | 150 ms | `ease-out` | `components/Nav.tsx`, style du `<header>` |
| Survols de `/blog` (bordure des cartes) et de `/faq` (question, chevron) | 150 ms | `ease-out` | blocs `<style>` de `app/[locale]/blog/page.tsx` et `app/[locale]/faq/page.tsx` |
| Ouverture d'une réponse de `/faq` | 300 ms | `var(--ease-out)` | `app/[locale]/faq/page.tsx`, bloc `<style>`, `grid-template-rows` |
| Apparition de la vidéo sur son affiche | 200 ms | `ease-out` | `app/globals.css`, `.film-video` |
| Idem, au héros hors du haut de l'enveloppe | 120 ms | `ease-out` | `components/da/HerosFilm.tsx`, `surCale` (style en ligne) |
| Étape et vue du récit collant | 300 ms | `--ease-out` | `app/globals.css`, `.recit-etape`, `.recit-visuel [data-vue]` |
| Caméra du volume (devis, guide, projet) | liée au défilement, un rAF par défilement, interpolation `doux(t) = t²(3 − 2t)` | | `components/da/volume.ts`, commentaire d'en-tête et `doux()` |
| **Film F6d du héros de l'accueil** (H14, passe 9) | lié au défilement : `currentTime = progression × (durée − 1/24)`, rejoint par un amorti exponentiel de constante 0,17 s (« à 95 % en 0,5 s ») ; boucle rAF seulement tant que l'image n'a pas rejoint la position | | `components/da/HerosFilm.tsx`, `AMORTI`, fonctions `progression()`, `temps()`, `pas()` |

- **Courbe du système** : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (`app/globals.css`, `:root`). `ease-out` ×5 en style en ligne (`components/FAQ.tsx` ×2, `components/LanguageSwitcher.tsx` ×2, `components/Nav.tsx`) et ×3 dans les blocs `<style>` de `/blog` et `/faq` ; aucune classe Tailwind de courbe ; aucune classe `duration-*` ni `delay-*`.
- **Récit** : l'étape active est celle qui traverse la bande centrale (`components/da/Recit.tsx`, `IntersectionObserver`, `rootMargin: "-45% 0px -45% 0px"`) ; les autres à `opacity: 0.42` (`app/globals.css`, `.recit-etape:not([data-actif])`).
- **Le volume ne pose que des transformations et des opacités** (`components/da/volume.ts`, commentaire d'en-tête ; `app/globals.css`, bloc « Le devis en 3D »), `will-change` seulement pendant l'animation (`.d3-scene[data-anime] .v-ombre`, `.d3-scene[data-anime] .d3-camera`).
- **Le défilement de la page n'est ni lissé ni détourné**, y compris pendant le héros collant (H14) : seul le film suit, la page défile normalement (`components/da/HerosFilm.tsx`, commentaire d'en-tête).

### Retirés à la passe 9 (commit 7100fda)
- Classes et animations mortes de `app/globals.css` : `.chiffres`, `.table-doc` (et sa media query), `.bouton-discret` (et son survol), `@keyframes nbhcLigne` et `.remplit` (le devis qui se remplit, 520 ms), le bloc `.feuille-guide` (la page qui tourne) ; il reste `.guide-piece`. Aucune n'était employée (mesuré à la passe 8 ; `tailles.cjs` le confirme à 0 sur l'arbre de travail).
- Dépendances : `framer-motion`, `gsap`, `lenis`, `resend` sortent de `package.json`.
- `components/AutomationFlow.tsx` est désormais **fixe** : `ArrowConnector`, `FlowNode` et `AutomationFlow` n'ont plus de variante animée (elle n'était activée par aucun appelant) ; libellés en `text-wrap: balance`.
- La route `app/api/contact` est supprimée (aucun appelant, section 5).
- Reste défini sans emploi : `hooks/usePrefersReducedMotion.ts` (`usePrefersReducedMotion()`), importé nulle part (déjà le cas à HEAD).

### Ce qui ne bouge jamais
Le contenu n'entre pas en fondu-montée par section ; pas de défilement lissé ; pas de préchargeur (`DA.md` §6, « Aucun fondu-montée par section, aucun défilement lissé (Lenis retiré…) » et « Préchargeur supprimé » ; confirmé : Lenis n'est plus installé, aucun préchargeur dans les composants lus). `html { scroll-behavior: auto }` (`app/globals.css`, `html`).

### Mouvement réduit
- Règle globale : animations et transitions à 0.01 ms, une itération (`app/globals.css`, `@media (prefers-reduced-motion: reduce)`, sélecteur `*, *::before, *::after`).
- Récit : toutes les étapes pleinement visibles (`app/globals.css`, `@media (min-width: 900px) and (prefers-reduced-motion: reduce)`, `.recit-etape:not([data-actif])`).
- Volume : l'image finale, fixe, et les gros plans lisibles sous chaque étape (`app/globals.css`, `.d3-scene:not([data-anime]) …` et `@media (max-width: 899px), (prefers-reduced-motion: reduce)`) ; les scripts n'animent qu'à `(min-width: 900px) and (prefers-reduced-motion: no-preference)` (`components/da/Devis3D.tsx` et `components/da/Pages3D.tsx`, `window.matchMedia(...)`).
- **Héros de l'accueil** : en mouvement réduit, rien ne colle et F6d ne charge pas ; le héros porte F6, qui se joue seul comme tout film (H13, H14 ; `app/globals.css`, `.heros` hors media ; `components/da/HerosFilm.tsx`, mode « film »).
- Le crochet `hooks/usePrefersReducedMotion.ts` existe (abonné aux changements, `useSyncExternalStore`) mais aucun composant ne l'importe ; `Devis3D`, `Pages3D` et `HerosFilm` lisent `matchMedia` eux-mêmes.
- **Exception voulue : les films.** Ils se jouent seuls, muets, en boucle, **y compris en mouvement réduit et avec l'économiseur de données** (H13, 08/12/2026, `CLAUDE.md` ; `components/da/Film.tsx`, commentaire d'en-tête « UN FILM DU SITE »). **Exception à l'exception : F6d** (H14), qui ne se joue jamais seul ; il n'existe qu'en mode « défilement ».

### Lecture automatique (H13)
Affiche WebP seule dans la page ; aucune source vidéo avant la fin du chargement de la page plus 1,5 s, puis source posée à l'approche (`components/da/Film.tsx`, `armer()` et `IntersectionObserver`, `rootMargin: "0px 0px 160px 0px"`), `<video preload="none">` ; arrêt hors écran ; un film mis en pause par la personne ne repart pas seul (`components/da/Film.tsx`, commentaire d'en-tête, `arretVoulu`). Pause invisible : clic ou toucher sur le film ; au clavier, bouton transparent visible au seul focus (`app/globals.css`, `.film-toucher`). Source `/da/<nom>-916.mp4` sous 900 px pour un film vertical, `-169.mp4` sinon (`components/da/Film.tsx`, `source()`).

### Le héros de l'accueil (H14, passe 9)
**Retiré à la passe 10 (R1, 10/12/2026)** : `HerosFilm.tsx`, F6, F6d et le bloc `.heros` ne sont plus servis ; l'accueil s'ouvre sur « L'atelier » (section 13). Ce qui suit est l'historique.

`components/da/HerosFilm.tsx` remplace `<Film nom="F6" … eager />` dans le héros (`app/[locale]/page.tsx`). Trois modes, décidés par le média (`useSyncExternalStore` abonné à `matchMedia`, suivi à chaque changement de largeur, de hauteur ou de préférence) :

| Mode | Quand | Ce qui est servi |
|---|---|---|
| `defilement` | `(min-width: 900px) and (prefers-reduced-motion: no-preference) and (min-height: 600px)` (`MEDIA_DEFILEMENT`, identique au CSS de `.heros`) | Le héros reste collé le temps d'une hauteur d'écran ; F6d (`/da/F6d-169.mp4`) avance avec le défilement. Aucun lecteur, aucun bouton, aucun `play()`. Source posée après l'évènement `load`, `preload="auto"`. Affiche `/da/F6d-169.webp` ; page ouverte déjà défilée à plus de la moitié : affiche de fin `/da/F6d-169-fin.webp` en attendant la vidéo. La vidéo remplace l'affiche, en opacité seulement, quand elle montre l'image de la position courante. |
| `film` | Ordinateur (900 px et plus) en mouvement réduit, ou écran de moins de 600 px de haut | F6 comme avant (H13) : `/da/F6-169.mp4`, muet, en boucle, source à l'approche après le chargement plus 1,5 s, pause invisible (bouton `.film-toucher`). |
| `affiche` | Moins de 900 px de large | L'affiche F6 seule (`/da/F6-169.webp`), **aucune vidéo chargée** (réponse du fondateur du 10/12/2026, question 7 de la passe 7c). |

L'affiche est l'élément peint d'abord : `<picture>` choisit F6d ou F6 par le même média que le CSS, avant tout JavaScript ; `<img loading="eager" fetchPriority="high">`. La description lue par les lecteurs d'écran suit le mode (`heroF6dFilm` en défilement, `heroF6Film` sinon, `messages/*.json`, `da.accueil`). Média : `public/da/F6d-169.mp4` pèse 1 708 057 octets (mesuré le 10/12/2026), sous le plafond de 2 Mo (G3, H14).

---

## 5. États

- **Survol** : bouton → `#2A2C31` ; lien secondaire → soulignement or vers encre ; `.lien-or` → texte encre ; `.bouton-or` → `#2A2C31` (`app/globals.css`, `.bouton:hover`, `.lien-sec:hover`, `.lien-or:hover`, `.bouton-or:hover`). `.bouton-discret` est retirée (passe 9). Aucun soulèvement, aucune ombre au survol.
- **Focus** (passe 9) : `outline: 2px solid var(--focus)`, décalé de 2 px, rayon 4 px, sur `a`, `button`, `[tabindex]` (`app/globals.css`, `a:focus-visible, button:focus-visible, [tabindex]:focus-visible`). Film : 3 px `var(--focus)`, décalé de -3 px, à l'intérieur du cadre, doublé d'un filet intérieur `--feuille` de 6 px (`.film-toucher:focus-visible`). Bouton son de F4 : 2 px `var(--focus)`, décalé de 2 px, rayon 2 (`.film-son-texte:focus-visible`). Lien d'évitement visible au seul focus (`.lien-evitement`, `.lien-evitement:focus-visible`) ; sa cible, `<div id="contenu" tabIndex={-1}>` de `components/AppShell.tsx`, annule l'anneau en ligne (`outline: "none"`) : voulu pour un focus programmé, mais hors de la règle. En mode `defilement`, le héros n'a pas de bouton de pause, donc pas d'anneau (H14).
- **Actif / choisi** :
  - onglet métier `aria-selected="true"` : encre pleine, texte blanc sous 900 px ; à ≥ 900 px, texte encre 600 et carré or (`app/globals.css`, `.metiers-onglet[aria-selected="true"]` et `::before`) ;
  - étape du récit `data-actif` (`components/da/Recit.tsx`, posé par l'`IntersectionObserver`) ;
  - lien de nav `aria-current="page"` (`components/Nav.tsx`, liens de la `<nav>`, fonction `actif()`) ; étape en cours de la frise `aria-current="step"` ; filet haut de 2 px à l'encre pour les étapes faites et en cours, `--ligne` pour les étapes à venir (`components/da/Blocs.tsx`, `<li>` de la frise).
- **Défilé** : la barre fixe (`rgba(251, 251, 250, 0.96)` depuis la passe 10 : à 85 %, le texte qui passait dessous se lisait) gagne un filet `--ligne` (`components/Nav.tsx`, style du `<header>`, `defile`).
- **Chargement** : le film réserve sa place (`aspect-ratio: 16 / 9`, fond `--table`, `app/globals.css`, `.film`), l'affiche est l'élément peint d'abord ; `eager` et `fetchPriority="high"` pour les pages métier, `/devizly` et `/vlogyz` (`components/da/Film.tsx`, `<img>` de l'affiche, prop `eager`) et pour le héros de l'accueil (`components/da/HerosFilm.tsx`) ; la vidéo apparaît en 200 ms, sauf au héros ailleurs qu'en haut de l'enveloppe : 120 ms (`components/da/HerosFilm.tsx`, `surCale`, quand la position dépasse 0,02, comparée à l'image en cours amortie et non à la cible).
- **Erreur et vide** : **aucun état servi.** `components/Contact.tsx` n'a pas de formulaire (un appel, un lien, une liste de coordonnées). La route `app/api/contact` qui renvoyait des erreurs JSON est **supprimée** (passe 9), avec la dépendance `resend`. Pas de règle à écrire.
- **Désactivé** : aucun dans le code lu.

---

## 6. Images et vidéo

Ce qui suit vient de `CLAUDE.md` et de `REGLES_AGENTS.md`, rien d'autre.

- **Trois sortes de visuels** : capture ou film de la vraie interface sur des données inventées ; sortie réelle d'un produit sur ces données ; schéma ou animation dessinés dans le système. Pour les deux premières, la mention « Démonstration » est visible à côté (`REGLES_AGENTS.md`, « Visuels et propriété », « Chaque visuel est l'un des trois »).
- **Généré (Higgsfield), dans le cadre de G2 seulement** (03/12/2026) : ambiance, fonds, textures, mouvement abstrait. Jamais une interface, un document, du texte, un chiffre, une personne, un visage, un client, un logo, un lieu identifiable, ni un « résultat » ; jamais présenté comme une capture (`CLAUDE.md`, G2 ; `REGLES_AGENTS.md`, « Décisions du fondateur du 03/12/2026 (vers 5 h) », G2).
- **Provenance (H2, 03/12/2026)** : manifeste C2PA déclarant l'original Higgsfield comme ingrédient, vérifié sur le fichier servi ; ordinateur seulement ; jamais en `<img>` ; sinon rien de généré n'est servi.
- **F6, héros de l'accueil (H11, 07/12/2026)** : abstrait (une pièce dorée, un bloc blanc).
- **F6d, héros de l'accueil sur ordinateur (H14, 10/12/2026)** : abstrait, sans texte, chiffre, personne, logo ni écran ; C2PA ; 2 Mo au plus, signé ; il suit le défilement (section 4). Au téléphone, l'affiche de F6 sans vidéo ; en mouvement réduit, F6.
- **Démonstrations par métier (H12, 07/12/2026, précisée les 08 et 09/12/2026)** : décor généré, lieu du métier ; le professionnel au travail sans visage (mains, bras, buste), jamais un client ; panneau mis en page par-dessus ; « Exemple · <métier> » dans l'image, légende HTML qui dit « données inventées ». Texte incrusté permis ici, repris dans la description pour lecteurs d'écran et en liste HTML sur les pages métier (`app/globals.css`, `.metier-demo-etapes`).
- **F4 (H10)** : vidéo d'introduction d'InternBulletAI, 16:9 seulement, « EXEMPLE DE MONTAGE » d'un bout à l'autre ; le son par le bouton texte de la légende, « Écouter avec le son » / « Couper le son » (H13). Mise en ligne en attente du « GO fusion ».
- **Aucune mention d'IA** dans les légendes ni dans les films (demande écrite du fondateur du 08/12/2026) ; la provenance reste dans les fichiers.
- **H9** : le dépôt est public ; aucun client livré affirmé ni cité.
- **Plan 3D (G4)** : le vrai PDF Devizly rendu à 4x comme texture, jamais redessiné ni généré.
- **Budgets (G3)** : Lighthouse mobile performance ≥ 95, accessibilité et bonnes pratiques 100, CLS 0 ; vidéo ≤ 2 Mo (≤ 1,2 Mo en vertical, `REGLES_AGENTS.md`, « Visuels et propriété », « Budgets ») ; affiche d'abord.
- **Lisibilité des captures** (`DA.md` §5, « Texte rendu ≥ 11 px à 390, ≥ 12 px à 1440 » et « Jamais un A4 entier à 390 ») : un gros plan (`.gros-plan`, rayon 10, filet `--ligne`, `app/globals.css`, `.gros-plan`).
- Aucune photo de banque d'images, aucune icône ni police tirée d'un CDN (`.claude/rules/outils-design.md`, « Ce que les skills ne changent pas »).

---

## 7. Texte

**La règle NBHC contre les allégations** (`CLAUDE.md`, « La règle NBHC, non négociable » et « Le reste de la règle, lui, est acquis » ; `REGLES_AGENTS.md`, « Règles de texte » et « Les allégations en anglais (10/12/2026) »). **Ce fichier ne recopie pas la liste des mots interdits** (correction de la passe 9 : `CLAUDE.md` rappelle que ces formulations « sont revenues trois fois depuis un fichier de contexte ») ; elle est dans `CLAUDE.md`, en français et en anglais. En résumé, sans les mots :
- aucune allégation sur le traitement des données ni sur leur lieu ; l'hébergement (n8n, Mistral) est **SUSPENDU** tant qu'il n'est pas établi sur deux sources, dont une de l'éditeur, portant sur l'offre réellement utilisée ;
- aucune allégation de régularité juridique ;
- aucune allégation d'existence (la liste de `CLAUDE.md`, y compris le mot visé par le n° 55 de la section 10, même pour une entreprise d'exemple).

Et toujours :
- vouvoiement, « on » pour NBHC, phrases courtes, **aucun tiret cadratin au milieu d'une phrase** ;
- aucune promesse, aucun taux ; un chiffre porte sa source et sa date, ou il ne s'écrit pas ;
- **le futur pour ce qui n'est pas livré** : `/sur-mesure` (08/12/2026), et les étapes du récit de l'accueil `e1Texte` à `e3Texte` (09/12/2026) ; au présent ce que montre un film ou une image, la demande inventée, les textes alternatifs, `recitTitre`, `recitChapeau`, `recitLegende` (`REGLES_AGENTS.md`, « Décisions du 08/12/2026, suite », point `/sur-mesure`, et « Décisions du 09/12/2026 », « Le temps, étendu à l'accueil ») ;
- aucun témoignage, avis, client, logo de client ni chiffre inventé ; l'invitation à déposer un avis public ne dépend jamais de la note ;
- Devizly : aucun prix sur nbhc.fr ; Vlogyz : liste d'attente ; le guide : InternBulletAI, « en préparation », ni prix, ni lien (G1, G5) ; sur `/guide`, son nom s'écrit en texte simple, sans lien (« Son nom : InternBulletAI. », clé `da.guide.nom`, passe 9).
- Titre de l'accueil arrêté le 09/12/2026 : « Votre façon de travailler d'abord. Le logiciel ensuite. » / « Your way of working first. The software second. »
- **Méta-description de l'accueil** (passe 9) : elle vient du chapeau, par les messages (`app/[locale]/layout.tsx`, `generateMetadata`, `getTranslations({ namespace: "da.accueil" })("chapeau")`), plus de texte écrit en dur ; une métadonnée suit le régime du texte visible (n° 47).
- **Pages publiées en français seulement** (CGU, CGV, mentions légales, politique de confidentialité ; passe 9) : sous `/en`, une phrase anglaise (`lang="en"`, 0.875rem) est placée **avant** le `h1` : « This page is published in French only. The French version is the legal reference. » ; le contenu garde `lang="fr"`, porté par `<main>` (`app/[locale]/cgu/page.tsx` et les trois autres, commentaire « Sous /en : la page n'est publiée qu'en français »). Le `lang="fr"` sur `<main>` existait déjà à HEAD ; la passe 9 déplace la phrase et la réécrit (avant : « This page is in French. », après le `h1`). Sur `/blog` et les articles, la phrase anglaise reste **après** le `h1`.

**En anglais** : la règle est **écrite depuis le 10/12/2026** (`CLAUDE.md`, « En anglais, la même règle » ; `REGLES_AGENTS.md`, « Les allégations en anglais (10/12/2026) ») ; ses termes entrent dans la recherche dans le diff faite avant chaque push (H8, H9). La question ouverte de la passe 8 est close.

---

## 8. Écarts entre les sources

Signalés, **non tranchés**, sauf mention « résolu ».

1. **Palette. Résolu le 10/12/2026.** `CLAUDE.md` (« Palette — la vraie ») et `.claude/rules/outils-design.md` disent désormais que, sur `da/refonte-2026`, la direction D2 de `DA.md` fait foi (papier #FBFBFA, encre #16171A, or #C4973A, or-texte #7E5B1C), et que la palette sombre (#09090b, texte atténué #8C8880) est celle de `master` jusqu'au « GO fusion ». Le code servi (`app/globals.css`, `:root`) suit D2 (`DA.md` §1). Mesure gardée pour mémoire : #8C8880 sur le papier servi ne ferait que 3.41:1.
2. **Display.** `DA.md` §2 : `display` `clamp(2.25rem, 6vw, 4rem) / 1.04`. Code : `clamp(2.125rem, 5.2vw, 3.5rem) / 1.05`, approche -0.018em (`app/globals.css`, `.t-display`). `DA.md` §2 dit « Titres : -0.015em » ; le display du code est à -0.018em.
3. **Lecteur de film.** `DA.md` §4 (« Lecteur de film ») et `REGLES_AGENTS.md` (« Visuels et propriété », « Effets ») : bouton pause visible, aucun texte incrusté, en mouvement réduit l'affiche seule. Code et H13 (08/12/2026) : aucun bouton dessiné, lecture automatique partout, texte incrusté permis pour F4, `exemple-*`, F1 et F5 (`components/da/Film.tsx`, commentaire d'en-tête, « Le texte incrusté »). Depuis H14 (10/12/2026) : F6d ne se joue pas seul et n'a aucune pause, puisqu'il ne bouge qu'avec le défilement. Les décisions datées passent après `DA.md`.
4. **Le « seul moment » de l'accueil.** `DA.md` §6 : « Accueil : le devis se remplit ligne à ligne » (1,2 s). `.remplit` a été retirée de `app/globals.css` à la passe 9, sans avoir jamais été servie ; l'accueil porte F6 (H11), puis F6d sur ordinateur (H14). `DA.md` §6 nomme désormais H14 « le second moment de l'accueil » ; le premier, tel que `DA.md` le décrit, n'existe pas dans le code.
5. **Bibliothèques de mouvement.** `.claude/rules/outils-design.md` (« Ce que les skills ne changent pas ») cite toujours « les bibliothèques déjà là (framer-motion, GSAP, Lenis) ». Depuis la passe 9, **aucune des trois n'est installée** (`package.json`) ; `DA.md` §6 dit Lenis retiré et « GSAP seulement si le CSS ne suffit pas ». Le mouvement servi n'emploie que CSS et JavaScript sans bibliothèque.
6. **Jeton de focus. Valeur divergente.** `DA.md` §1 déclare `--focus` « #C4973A » (l'or). Le code a ce jeton depuis la passe 9, mais il vaut `var(--or-texte)` (#7E5B1C), réponse C1 du fondateur (`app/globals.css`, `:root`, `--focus`). `DA.md` n'est pas à jour.
7. **Rayons.** `DA.md` §3 : « rien d'autre » que 999 / 10 / 20 / 2. Le code a aussi 4, 6, 8, 12 (section 3 bis). `.table-doc` (rayon 20) est retirée ; le 20 vient de `.d3-scene`. `components/Contact.tsx` sert un lien d'appel en bouton de 52 px de haut, rayon 10 (`<a className="bouton-or …">`, style en ligne), contre `.bouton` 48 px, rayon 999.
8. **Points de rupture.** Système à 900 px ; `SectorPageContent.tsx` et `AutomationFlow.tsx` emploient `lg:` (1024 px) et `max-[700px]` ; le héros de l'accueil ajoute 1200 px de large et 600 px de haut (passe 9).
9. **Mesure de ligne.** `DA.md` §2 : « mesure 60–70 caractères ». Code : la légende et la réponse de la FAQ à 68ch depuis la passe 9 ; ailleurs des bornes en `em` (36em pour le chapeau) et en px ; non vérifié au rendu.
10. **Tailles sous le plancher.** `DA.md` §2 : légende 0.8125rem, « jamais plus petit ». Restent 11 px (`components/PreuveWorkflow.tsx`) et 12 px (`components/LanguageSwitcher.tsx`). Les 11.5 et 12.5 px d'`AutomationFlow` sont partis à la passe 8 ; les 12 px des pages non refaites, à la passe 9.
11. **Dégradés.** `DA.md` §1 : « Aucun dégradé ». Code : dégradés de lumière du volume, permis ensuite par H3. Un dégradé hors du volume : le trait de la frise des pages métier (`components/SectorPageContent.tsx`).
12. **Chiffres tabulaires.** `DA.md` §2 : « montants en HTML : `tabular-nums` ». `.chiffres` est retirée (passe 9) ; un seul emploi, en ligne (`components/Contact.tsx`, `<dd>`).
13. **Graphe.** `CLAUDE.md` (« graphify ») dit que `graphify-out/graph.json` existe ; le dossier `graphify-out/` est absent de l'arbre de travail (vérifié le 10/12/2026). Ce relevé s'est fait par lecture directe et recherche.
14. **REGLES_AGENTS.md, internes et résolus par date** (pour mémoire) : H10 « Activer le son » (« Décision du 06/12/2026… », H10) remplacé le 09/12 (« Décisions du 09/12/2026 », « G1 et H10, amendées ») ; H11 « sa légende dit qu'il est généré par une IA » (« Décisions du 07/12/2026 », H11) remplacé le 08/12 (« Décisions du 08/12/2026 », « H11 et H12, amendées »).

---

## 9. Proposition, en attente de GO

Rien ici n'est une règle. Chaque valeur existe déjà dans le code ; rien n'est ajouté.

- **Espacements** : retenir les valeurs à la fois dans `DA.md` §3 (« Espacements : 4, 8, 12, 16, 24, 32, 48, 72, 112 ») et dans le code : 8, 12, 16, 24, 32, 48 (fréquentes en ligne et en classes), 56 et 112 (`.section`), 64 (récit), 72 (`gap-[72px]`, un emploi). 4 apparaît une fois en classe (`mt-1`) et 3 fois en ligne (par exemple `components/Contact.tsx`, `<dt>`, `marginBottom: 4`). Les valeurs 10, 14, 20, 28, 40 sont fréquentes dans le code mais hors de `DA.md` : à décider.
- **Tailles de texte** : les six rôles `.t-*` et le corps, plus 0.875rem (`.etat`), 0.9375rem (onglet) et 1.0625rem (onglet à ≥ 900 px). **Fait en partie à la passe 9** : les sept pages non refaites sont passées des px à ces valeurs en rem (section 1), sans prendre les classes `.t-*`. Restent en px dans les autres composants : 15, 14, 17, 16, 13.5, 13 (`components/Contact.tsx`, `<dt>` ; note de `components/SectorPageContent.tsx`), 20, 12, 11, 18, 14.5 ; en Tailwind `text-[24px]` et `text-[19px]` ; les `clamp` en px (`clamp(22px, 3vw, 32px)` ×3 et `clamp(22px, 2.6vw, 34px)` dans `SectorPageContent` et `Contact`, `clamp(28px, 4vw, 44px)` dans `app/[locale]/not-found.tsx`, `clamp(28px, 3.4vw, 44px)` dans `components/FAQ.tsx`, `clamp(36px, 6vw, 84px)` dans `Contact`, `clamp(30px, 5vw, 52px)` dans `SectorPageContent`) ; et `font-size: 14px` de `.lien-evitement` (`app/globals.css`).
- **Rayons** : 2 (document, marqueur), 10 (capture, film), 20 (table, scène), 999 (pilule), plus 4 (anneau de focus). 6, 8, 12 resteraient des héritages à retirer.
- **Durées** : 150 ms (survol), 200 ms (apparition), 300 ms (changement d'étape, réponse de la FAQ), courbe `--ease-out`. La durée de 520 ms a disparu du code avec `.remplit` et `.feuille-guide`.
- **Points de rupture** : 900 px seul ; `lg:` et `max-[700px]` de `SectorPageContent.tsx` et `AutomationFlow.tsx` à ramener à 900. Les 1200 px et 600 px de haut du héros sont une décision de la passe 9 (H14, réglage mesuré), pas une proposition.
- **Focus** : **fait à la passe 9** (réponse C1 du fondateur) : `--focus: var(--or-texte)`, 5.31 à 6.18:1. Reste à mettre `DA.md` §1 à jour (écart 6).

## 10. Corrections du fondateur (learn-taste)

Tirées de ses consignes `PROMPT_CC_NBHC_SITE.md` à `_7c.md` (dossier `outil-stage\nbhc-da\`), une ligne par correction, avec sa date et sa source (section, puis point ou réponse quand il y en a). Une raison n'est écrite que s'il l'a donnée. Relevé complet, avec ses mots exacts : `outil-stage\nbhc-da\site8-travail\design\corrections-fondateur.md` (hors dépôt). Quand deux corrections se contredisent, la plus récente l'emporte.

- **1.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2, G2) Une image ou un film généré (Higgsfield) ne sert que l'ambiance : fond, texture, mouvement abstrait, décor. Il ne montre jamais une interface, un document, du texte, un chiffre, un client, un logo, un lieu identifiable ni un résultat, et il n'est jamais présenté comme une capture. (Les personnes : voir les n° 19 et 56.) *Raison :* « un contenu généré ne doit jamais passer pour une image réelle d'une personne, d'un lieu ou d'un objet existants » (renvoi à `SOURCES_AI_ACT.md`, dans G2)
- **2.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2, G3) Un effet (héros cinématographique, récit au scroll, 3D) est permis s'il ne cache ni ne retarde le contenu et s'il tient les budgets : Lighthouse mobile perf ≥ 95, a11y et BP 100, CLS 0, vidéo ≤ 2 Mo (≤ 1,2 Mo en vertical), l'affiche d'abord. Sinon il reste sur ordinateur, avec une version fixe sur téléphone.
- **3.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2, G4) Un document de produit montré en volume (3D) est la vraie sortie du produit (PDF rendu à 4x comme texture), jamais redessinée ni générée.
- **4.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2, G5) Aucun texte servi ne présente Vlogyz comme disponible, ne donne un prix ou ne décrit le projet de l'agence au présent. Ce qui n'est pas construit s'écrit au futur.
- **5.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2, G1) Sur toute page qui parle du guide : jamais « Nom à choisir » ; Claude seulement pour décrire, avec « Guide indépendant, sans lien avec Anthropic » ; « en préparation », sans prix ni lien d'achat. (Le nom : voir n° 44.)
- **6.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2, G6) D'un site de référence, on retient un principe (rythme, échelle typographique, récit au scroll, gros plan de produit, retenue), jamais une mise en page, une image ou du code.
- **7.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H1, points 1 à 3) La navigation du haut et l'accueil ne parlent qu'aux entreprises (dirigeants de TPE et PME). Ce qui vise un autre public (les étudiants) va au pied de page, avec son public dans le libellé, et sur sa propre page. *Raison :* « nbhc.fr parle aux dirigeants de TPE et PME, le guide aux étudiants. Quatre juges t2 sur six ont trouvé la section du guide hors sujet sur l'accueil. » (H1, préambule)
- **8.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H1, point 4) Une page destinée à un public autre que les entreprises dit ce public dans sa première ligne, et dit en une seule phrase pourquoi elle est sur nbhc.fr. *Raison :* voir n° 7
- **9.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H1, préambule et point 4) Sur nbhc.fr, aucun texte ne raconte l'origine de la méthode du guide ni ne cite ses chiffres, `metaDescription` comprise. *Raison :* anonymat du narrateur, et « nbhc.fr vend « l'outil prépare, vous validez » » (H1, préambule)
- **10.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H1, point 4) Les textes de nbhc.fr vouvoient le lecteur ; le texte visible dans une capture n'est jamais réécrit pour s'y plier.
- **11.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H1, point 4) Un titre ne décrit jamais un effet visuel que l'écran ne montre pas : si l'effet ne se lit pas à 1440 px, le titre change.
- **12.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H3) Un objet en volume porte trois indices : un reflet qui suit sa rotation, du côté de la lumière du fond ; une ombre de contact qui change avec l'angle ; une épaisseur visible de trois quarts et de côté. Sous 900 px et en mouvement réduit, rien ne change. *Raison :* l'expert t2 ne voyait pas l'inclinaison (H3)
- **13.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H1 point 4 et H3) À 1440 px, aucune étape collante ne garde plus de la moitié de l'écran vide sur plus d'une hauteur d'écran de défilement ; aucune colonne ne laisse une zone vide sous elle. *Raison :* « de longues zones mortes à 1440 » relevées par l'expert t2 (H3)
- **14.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H4) Le projet de l'agence se montre comme un prototype : légende « Exemple inventé », construction au futur, aucun fournisseur de modèle (LLM) nommé dans ses textes.
- **15.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2, H5) Un défaut visible dans un film (mot masqué, personne de trop, texte coupé) se corrige dans la source du film, puis le film est réencodé dans les budgets ; jamais par un cache posé dans le site. *Raison :* un rectangle noir masquait un mot du sous-titre (H5)
- **16.** (04/12/2026, `PROMPT_CC_NBHC_SITE_3.md` §1) Un film de démonstration montre un résultat entier et réel (un vrai montage), pas un échantillon d'une fonction (une phrase sous trois styles). *Raison :* « il le trouve incomplet », et juges t3 et expert le désignaient comme le point faible
- **17.** (04/12/2026, `PROMPT_CC_NBHC_SITE_3.md` §3, point 2 ; `_4.md` §4.A, point 3) Aucune légende ni description ne dit qu'un film a été fait par Vlogyz ou par son moteur tant que Vlogyz n'est pas ouvert.
- **18.** (04/12/2026, `PROMPT_CC_NBHC_SITE_3.md` §2) Le texte incrusté dans un film n'est permis que s'il est le sujet du film (sous-titres de F4, étapes des films métier) ; le même texte est alors aussi en HTML (description, liste). *Raison :* « c'est le sujet du film »
- **19.** (05/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §1) Le film de démonstration de Vlogyz (F4) montre le fondateur et fait entendre sa voix. Pour ce film seulement.
- **20.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §1) Le fondateur n'apparaît jamais sur le fond de sa pièce. (« détouré » a été levé le 07/12 : voir Contradictions.)
- **21.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §2) Un film repris d'un autre produit porte, sur nbhc.fr, une étiquette qui dit ce qu'il est ici (« EXEMPLE DE MONTAGE »), pas son titre d'origine. *Raison :* « Pour limiter le lien » (entre nbhc.fr et le guide)
- **22.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §1 ; §4.B, point 5 ; le point vient de la relecture de Claude reprise dans la consigne, §1) L'affiche d'un film montre le point de départ compréhensible du récit (la prestation décrite), jamais un gros plan isolé (un total) qui ne se comprend pas seul. *Raison :* « hors contexte, on ne comprend pas ce qu'on regarde » (§4.B, point 5)
- **23.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.B, point 7) Une capture où le produit écrit sans accents n'est jamais affichée en grand ; le défaut se corrige dans le produit, puis on recapture.
- **24.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.B, point 8 ; point de la relecture de Claude repris dans la consigne, §1) La page de contact ne finit pas sur un film en boucle : une image fixe. *Raison :* « un film en boucle n'aide pas quelqu'un qui vient prendre contact »
- **25.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.C, point 9) Aucune capture ne commence ni ne finit sur un bout de phrase coupé.
- **26.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.D, point 10 ; point de la relecture de Claude repris dans la consigne, §1) Aucune illustration ne porte de barres grises de remplissage : elles se lisent comme un chargement. On garde l'étape et le document. *Raison :* « elles se lisent comme des chargements en cours »
- **27.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.A, point 4) Au téléphone, une hauteur minimale de héros (`min-height: calc(100svh - 104px)`) ne s'applique que s'il y a un aperçu à pousser en bas d'écran ; jamais de vide d'un écran entre un texte et son visuel.
- **28.** (07/12/2026, `site5\faits-fondateur.md` (cité par H10)) La démonstration de Vlogyz est la vidéo d'introduction du guide, en version site. *Raison :* « c'est la vidéo qui est gratuite et ça montre bien quand même le montage »
- **29.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1) Le titre de l'accueil s'écrit à la place d'un visiteur extérieur, dirigeant de TPE ou PME. (Il ne porte aucune allégation : voir n° 49.) Un film de héros qui « se fond » dans la page est le résultat voulu.
- **30.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1 ; §2, H11) Le film du héros de l'accueil illustre ce que fait NBHC (du logiciel fait sur mesure pour l'entreprise), pas un produit en particulier. Il reste abstrait (G2).
- **31.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1 ; §4.4) L'accueil ne montre que les métiers principaux (six), avec un seul exemple visible à la fois ; les autres gardent leur page, leur démonstration et leur lien en pied de page. *Raison :* « elles ne font vraiment pas pro et ça fais tout much »
- **32.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1) Une démonstration par métier est concrète et simple : un exemple type, compréhensible sans lecture préalable. *Raison :* « augmenter la valeur perçu »
- **33.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §2, H12) Chaque démonstration par métier : un panneau mis en page (pas généré), trois étapes, puis une fin où la personne valide. Ses textes ne citent ni client, ni chiffre, ni durée gagnée, ni promesse.
- **34.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.1) Un surtitre au-dessus d'un `h1` est en petites capitales, précédé du carré or de `DA.md`.
- **35.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.1) Le `h1` de l'accueil tient en trois lignes au plus à 1440 px ; aucun mot court (« à ») ne reste seul en fin de ligne ; espaces insécables devant la ponctuation haute. (**`typo()` existe depuis la passe 9**, `lib/typo.ts`, en français seulement : U+00A0 avant « : » et entre un nombre et son unité ; pas d'espace fine U+202F avant « ; », « ! », « ? », faute de glyphe dans les polices servies ; voir section 1. Le cas du mot court en fin de ligne n'est pas traité par `typo()`.)
- **36.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §4.2 ; §4.4) Les films d'exemple sont en 9:16 sous 900 px et en 16:9 au-delà. Un sélecteur ne charge qu'un film à la fois. Le cadre d'un film a la hauteur de son rapport d'image : changer de film ne déplace rien.
- **37.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §4.4) Un choix entre plusieurs exemples est un motif d'onglets WAI-ARIA, maniable au clavier. Sous 900 px, les onglets sont des pastilles sur une ligne qui défile, au-dessus du film.
- **38.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.4, réponse 3) Une phrase qui décrit ce que fait un produit avec l'IA reste ; seule sort la mention qu'un visuel ou un film est fait par une IA.
- **39.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.4, réponse 5) Choix confirmé, provisoire : un bouton peut chevaucher des sous-titres incrustés à 390 px. Sans objet depuis H13 (plus aucun bouton sur un film).
- **40.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, « La demande du fondateur » ; A1) Aucune légende, description, `alt` ni `aria-label` ne dit qu'un visuel ou un film est généré ou fait par une IA (ni « (IA) », ni « Higgsfield », ni « AI-generated »). La provenance reste dans les fichiers (C2PA).
- **41.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, « La demande du fondateur ») Un film d'exemple se comprend à l'image seule, sans lire la légende : il montre l'automatisation en train de se faire. *Raison :* « pour qu'on comprenne directement juste en voyant »
- **42.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, « La demande du fondateur » ; A2) Aucun bouton dessiné sur ni sous un film. Tous les films se jouent seuls, muets, en boucle, dans la page, y compris en mouvement réduit et avec l'économiseur de données. La pause reste invisible (clic ou toucher ; bouton transparent visible au seul focus clavier). Le son de F4 passe par un bouton texte dans sa légende HTML. *Raison :* [prompt] « sur un Windows aux animations désactivées, `prefers-reduced-motion` vaut `reduce`, et ses films restaient sur l'affiche avec un bouton » (A2). (Exception depuis le 10/12/2026 : F6d, H14.)
- **43.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, « La demande du fondateur ») Le début d'un film de produit est propre et professionnel dès la première image (pas d'ouverture brute).
- **44.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, « Les réponses aux questions de la passe 7b », réponse 6) Le guide se nomme InternBulletAI dans les textes servis ; aucun lien vers lui tant qu'il n'est pas public.
- **45.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, « La demande du fondateur » ; B3) Un produit pas encore construit se montre par une maquette de la version visée, aussi proche que possible du résultat final. La légende dit « Maquette de l'outil tel qu'il est visé » et que les données sont inventées ; aucune phrase ne dit au présent que l'outil existe ou fonctionne. *Raison :* « qu'on comprenne directement et instantanément »
- **46.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md` B1 (réponse à la question 2 de la passe 6)) La dernière phrase de chaque exemple par métier est une validation par la personne, avec le verbe « valider » ; jamais « vous gardez la main » ni « vous fixez les règles » seul.
- **47.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md` B1) Une métadonnée (`description`) suit le même régime que le texte visible : un exemple se dit exemple, et rien n'est promis au présent.
- **48.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md` B2) La légende d'un film de démonstration dit exactement ce qui est réel, ce qui est redessiné et ce qui est inventé, et change quand le film change. *Raison :* « ce ne sont plus des captures »
- **49.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, réponse 7 ; `REGLES_AGENTS.md`, « Décisions du 09/12/2026 », « Le titre de l'accueil ») Le titre de l'accueil ne porte aucune allégation d'existence (« L'IA qui s'adapte… » en était une). Retenu : « Votre façon de travailler d'abord. Le logiciel ensuite. »
- **50.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §1) La légende d'un film montré sur la page d'un produit pas encore ouvert dit que ce film n'a pas été fait avec ce produit. *Raison :* « C'est cette phrase qui empêche de croire que Vlogyz a fait le film. » (§1)
- **51.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §1) La phrase « NBHC n'est pas affilié à Anthropic » figure là où un film ou une page nomme Claude ou Anthropic, et seulement là.
- **52.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §2) Ce qu'un outil pas construit fera s'écrit au futur. Ce qu'un film, une image ou son texte alternatif montre s'écrit au présent. Les phrases sur l'offre générale de NBHC restent au présent. *Raison :* « L'outil n'est pas construit »
- **53.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, réponse 2) Un titre-légende qui décrit ce que montre une maquette reste au présent ou au participe, même pour un outil pas construit. *Raison :* « Ce sont des légendes d'images, qui décrivent ce que la maquette montre. »
- **54.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, réponse 3) Ce qu'un outil pas construit ne fera pas s'écrit comme une intention (« est prévu pour »), pas comme une garantie (« rien ne sera »).
- **55.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §4) le mot visé (français et anglais, liste de `CLAUDE.md`) n'apparaît dans aucun texte servi ni dans aucune image incrustée (« PARMI VOS CIRCUITS »), même quand il désigne la liste de produits d'une entreprise d'exemple. *Raison :* « le mot est sorti du site au gate 89 »
- **56.** (08/12/2026 → 09/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §3 ; `_7c.md` réponse 1) Dans un décor généré, le professionnel peut apparaître au travail sans visage (mains, bras, buste). Jamais un client, même de dos.
- **57.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1 ; §3.4, réponse 1) Le pays de l'agence n'est ni écrit, ni dit, ni incrusté nulle part sur le site, films compris (parole et sous-titres).

**Règles qui ont échoué** (corrigées plusieurs fois, à vérifier en premier) : le temps de ce qui n'est pas construit (n° 4, 45, 52, 54) ; le pays de l'agence revenu par un film (57) ; le mot visé par le n° 55 ; la mention d'IA (40) ; la fin des exemples par une validation (33, 46) ; « compréhensible tout de suite » (22, 32, 41, 45) ; le titre de l'accueil (29, 49) ; le début du film Devizly (22, 43) ; les zones vides, au téléphone aussi (13, 27) ; les personnes dans les films générés (56) ; le film de Vlogyz (16, 19, 20, 28).

---

**Défauts relevés, non canonisés** :
- les tailles, graisses (700, 300) et espacements en ligne, dans les pages non refaites et dans `SectorPageContent.tsx`, `PreuveWorkflow.tsx` ; les deux tailles sous le plancher (11 et 12 px) ;
- le bouton de `components/Contact.tsx` (52 px, rayon 10) ;
- `hooks/usePrefersReducedMotion.ts`, défini et importé nulle part.

**Corrigés à la passe 9** (défauts de la liste de la passe 8) : l'anneau de focus or sur fond clair (2.30 à 2.68:1) devient `--focus` à l'or-texte (5.31 à 6.18:1) ; les classes mortes `.remplit`, `.feuille-guide`, `.table-doc`, `.bouton-discret`, `.chiffres` sont retirées ; GSAP et Lenis (et framer-motion, resend) sont désinstallés.

Le **surtitre** (`.surtitre`, `app/[locale]/page.tsx`, `<p className="surtitre">` du héros) est un choix validé par le fondateur (passe 6). Il reste tel quel, une seule fois, au héros de l'accueil, et ne s'étend à aucune autre surface.

## 11. Ce que la passe 8 a changé (09/12/2026)

Mesuré dans le navigateur avant et après ; captures et relevés hors dépôt (`outil-stage\nbhc-da\site8-travail\captures\`).
- **Onglets métier de l'accueil, sous 900 px** : bande bord à bord dans la gouttière de 16 px du `.conteneur` (`margin: 0 -16px`, `padding: 2px 16px 4px`), au lieu de 20 px qui faisaient déborder la page de 4 px à 390 (`app/globals.css`, `.metiers-onglets`).
- **Bouton principal** : `padding: 10px 22px`, `line-height: 1.3`, `text-align: center` ; un libellé sur deux lignes à 390 (`/methode`) a de l'air et reste centré ; sur une ligne, la hauteur reste 48 px (`.bouton`).
- **Titres des pages non refaites** (FAQ, blog, article, CGU, CGV, mentions légales, politique de confidentialité) : graisse 700 → 560, celle des titres Fraunces (`.t-display`, `.t-titre`).
- **Libellés des schémas `AutomationFlow`** : 11,5 px → 0.8125rem (13 px), le plancher de la légende ; la classe `lg:text-[12.5px]`, sans effet, est retirée.
- **FAQ (`/faq`)** : boutons `type="button"`, `aria-expanded`, `aria-controls` ; réponses `id` et `aria-hidden` quand elles sont fermées ; chevron `aria-hidden`. La réponse glisse jusqu'à sa hauteur réelle (`grid-template-rows` 0fr → 1fr, 300 ms `var(--ease-out)`), au lieu d'un `max-height` plafonné à 500 px qui la faisait sauter à l'ouverture, marquait un temps mort à la fermeture et aurait coupé une réponse plus haute (614 px mesurés avec un texte agrandi). Chevron et survol 150 ms `ease-out`.
- **Blog** : bordure des cartes au survol en 150 ms `ease-out` ; liens dans le texte des articles soulignés (filet or, décalage 0.2em, comme `.lien-or`), au lieu d'une couleur seule.
- **Liens dans le texte des pages légales** (CGU, CGV, politique de confidentialité) : soulignés comme ceux des articles (axe `link-in-text-block`).
- **Bloc de preuve (`PreuveWorkflow`)** : groupe étiqueté (`role="group"`) au lieu d'une `section` ; deux blocs de même titre sur une page faisaient deux repères de même nom (axe `landmark-unique`, page artisan).
- **`/devizly`** : l'encadré « Pourquoi maintenant » est une `section` étiquetée, plus un `aside` imbriqué dans un autre repère.

## 12. Ce que la passe 9 a changé (10/12/2026, commits 7100fda et 8a460af)

Lu dans les diffs de ces deux commits et dans les fichiers ; rien de mesuré au navigateur par ce relevé (doutes dans `agents\design-9\JOURNAL.md`).
- **Focus** : jeton `--focus: var(--or-texte)` dans `:root` ; le focus clavier global, celui du film (`.film-toucher:focus-visible`) et celui du bouton son (`.film-son-texte:focus-visible`) l'emploient ; l'anneau du film est doublé d'un filet intérieur `--feuille` (`box-shadow: inset 0 0 0 6px var(--feuille)`), parce que l'or-texte seul n'atteint pas 3:1 sur les bords des affiches (sections 3 et 5).
- **Classes retirées** de `app/globals.css` : `.chiffres`, `.table-doc` (et sa media query), `.bouton-discret`, `@keyframes nbhcLigne` et `.remplit`, le bloc `.feuille-guide` (reste `.guide-piece`).
- **Dépendances retirées** : `framer-motion`, `lenis`, `resend`, `gsap`. `components/AutomationFlow.tsx` est fixe, libellés en `text-wrap: balance`. La route `app/api/contact` est supprimée.
- **Longueur de ligne** : `.t-legende` à `max-width: 68ch` ; réponse de la FAQ bornée à 68ch sur l'accueil (`components/FAQ.tsx`) et sur `/faq` (`app/[locale]/faq/page.tsx`).
- **Échelle en rem** sur les sept pages non refaites (section 1 ; journal `site9-travail\c14-tailles.json`).
- **Ponctuation française** : `lib/typo.ts` et `i18n/request.ts`, en français seulement (section 1).
- **Héros de l'accueil (H14)** : `components/da/HerosFilm.tsx` et le bloc « LE HÉROS DE L'ACCUEIL » de `app/globals.css` (`.heros`, `.heros-colle`, media `(min-width: 900px) and (prefers-reduced-motion: no-preference) and (min-height: 600px)`, variante à partir de 1200 px : colonne de 29rem, film jusqu'au bord droit). Trois modes : défilement, film, affiche (section 4).
- **Pages légales** : la phrase anglaise passe avant le `h1` et devient « This page is published in French only. The French version is the legal reference. » ; `lang="fr"` reste sur `<main>` en `/en` (section 7).
- **Méta-description de l'accueil** : clé `da.accueil.chapeau`, lue dans `app/[locale]/layout.tsx` (section 7).
- **`/guide`** : une ligne de légende en encre 600 donne le nom du guide, en texte simple (`app/[locale]/guide/page.tsx`, `t("nom")`) ; le statut passe en dernière ligne.
- **Textes** (hors système de design, pour mémoire) : « préparé par l'IA » sort de la phrase et du titre de Vlogyz sur l'accueil et sur `/vlogyz` (le `metaTitre` de `/vlogyz` le garde) ; `e3Texte` passe à « l'outil est prévu pour le dire » (n° 54).


## 13. Ce que la passe 10 a changé (10/12/2026) : la refonte immersive (R1)

Direction : `outil-stage\nbhc-da\DIRECTION_IMMERSIVE_NBHC.md`. Aucune dépendance ajoutée : CSS, `position: sticky`, une boucle `requestAnimationFrame` par scène, défilement natif (ni lissé ni détourné). GSAP n'est pas revenu : rien ne l'a demandé.

### Les trois modes (`components/immersif/moteur.ts`, `MEDIA_IMMERSIF`, `MEDIA_TELEPHONE`, `modeCourant`)
| Mode | Media | Ce qui est servi |
|---|---|---|
| `immersif` | `(min-width: 900px) and (prefers-reduced-motion: no-preference) and (min-height: 600px)` | scènes collantes, films pilotés, feuilles qui montent |
| `fixe` | 900 px et plus, mouvement réduit ou hauteur sous 600 px | la version fixe complète : chaque palier en image fixe sous son texte, rien ne colle |
| `telephone` | `(max-width: 899px)` | **aucune image générée** (H2 : ordinateur seulement) : les scènes y servent une image vide d'un pixel (`moteur.ts`, `RIEN`), cachée par le CSS, donc rien n'est téléchargé ; les cartes montrent les captures réelles de la maquette (`projet7-*`) ; entrées en fondu au passage (500 ms) |
Le mode se lit par `useSyncExternalStore` (règle de lint `react-hooks/set-state-in-effect`) ; le CSS répète les mêmes media, à garder identiques.

### Les briques (`components/immersif/`, une par fichier)
- **`FilmPilote.tsx`, le film piloté.** `currentTime` suit une cible par paliers (`moteur.ts`, `tempsDe`, interpolation `doux` = smoothstep entre deux paliers), rejointe par un amorti exponentiel **τ = 0,2 s** (`AMORTI`) ; recherche seulement quand l'écart dépasse une image (**1/24 s**, `UNE_IMAGE`). Sources `<base>-1920.mp4` si `innerWidth × devicePixelRatio ≥ 1600` et sans économiseur de données, sinon `-1280.mp4`. **La source part après le LCP** (`apresChargement` : évènement `load`, polices prêtes, puis **600 ms**) **et seulement quand la scène est à moins d'un écran** (`IntersectionObserver`, `rootMargin: 100% 0px`). Les affiches des paliers suivants (`data-src`) ne partent qu'au premier défilement. La vidéo reste à opacité 0 jusqu'à montrer l'image demandée, puis paraît en **150 ms** (`.fp-video`) ; les affiches restent dessous.
- **`EcranVient.tsx`, l'écran qui vient à vous.** Enveloppe **250vh** (`--ev-hauteur`) ; chaque écran occupe 1/n de la progression (sa part q, non bornée). Le premier est posé quand la scène se colle. Entrée : le redressement sur −0,12 à 0,22 de la part (rotateX 12°, rotateY −16°, échelle 0,72 vers face et 1), l'opacité sur −0,04 à 0,06 ; le sortant reste plein **sous** l'entrant jusqu'à q = 1,06, puis disparaît (ni creux ni longue superposition : relectures t1 et t2, juges t3) ; son départ (−6 vh, rotateX −6°, échelle −0,06) court sur 0,88 à 1,12 ; le dernier reste. Les phrases ne se croisent jamais : sortie sur 0,84 à 0,98, entrée sur 0,02 à 0,16 ; une phrase identique à la suivante reste posée. Les captures se décodent dès que la scène est à 1,5 écran (`IntersectionObserver`, `decode()`). Ombre de contact `.ev-ombre` liée à `--ombre`. Image au plus **58vh**. Une phrase identique à la précédente ne se répète pas hors mode immersif (`.ev-phrase-repete`).
- **`FeuilleMonte.tsx`, la feuille qui monte.** `.feuille` sur fond papier, ombre `--ombre-papier` ; `.feuille-chevauche` remonte de **100vh** sur la scène précédente.
- **`TitreLignes.tsx`, le titre révélé par lignes.** Chaque ligne monte de sous son masque en **600 ms** `--ease-out`, au passage (`rootMargin: 0px 0px -15% 0px`) ; rien si le titre est déjà à l'écran ou en mouvement réduit ; au téléphone, un fondu de 500 ms.
- **`FilOr.tsx`, le fil d'or.** Rail 1 px or à 30 %, tracé `--fil` (0 à 1), quatre points de 8 px, nom de l'étape en `--or-texte` 0,8125rem ; largeur **min(320px, 24vw)**, posé à 92 px du haut. Libellés : `filEtapes` (`messages/*.json`, `da.accueil`).
- **`entreeEcran.ts`, l'entrée dans l'écran.** Agrandit le plateau pour que l'écran du film couvre la fenêtre ; échelle plafonnée à **1,7** (`ECHELLE_MAX`), origine au centre de l'écran ; coins de l'écran mesurés image par image (`immersif-v11\ecrans.json`).
- **`PasserAnimation.tsx`, « Passer l'animation ».** Lien vers la section suivante, en haut à gauche (76 px) et en bas à droite de la scène ; pastille papier à 88 %, cible 44 px de haut. Texte `passer`.

### Les scènes de l'accueil
- **« L'atelier »** (`SceneAtelier.tsx`), enveloppe **450vh**. Paliers (progression → seconde du film) : 0,10 → 0 ; 0,16 → 0,6 ; 0,26 → 0,6 ; 0,40 → 5,0 ; 0,52 → 5,0 ; 0,64 → 8,7 ; 0,74 → 8,7 ; 0,82 → 10,0. Cartes : 0,16–0,26, 0,40–0,52, 0,64–0,74, 0,82–0,90 (fondu de 0,02). Fil d'or 0,12–0,88. Entrée dans l'écran 0,90–1, **sans voile** (l'écran reste net). La progression garde **une hauteur d'écran figée** à la fin (`progression(e, 1)`, argument `reserve` de `moteur.ts`), pendant laquelle la feuille des produits (`FeuilleMonte chevauche`) monte sur l'écran. Le premier écran sort sur 0,09–0,135, avant la carte 1. Les cartes 3 et 4 se logent dans les bandes au-dessus et au-dessous de l'écran du film (`--b87-haut`, `--b87-bas`, `--b10-haut`, tirées de `ecrans.json`). Premier écran : légère respiration de l'image (`at-respire`, 5 s, **une fois**, aller-retour 1 → 1,02 → 1) ; trait d'invitation or (`at-invite`, 2,4 s, **deux fois**) : moins de 5 s chacune (WCAG 2.2.2). Les affiches du film se fondent en 250 ms (`.fp-affiche`).
- **Devizly** : `EcranVient` sur cinq écrans réels, sa tête (état, nom, phrase) dans la partie collante.
- **Vlogyz** : texte et lien seulement ; F4 a quitté l'accueil au tour 1 des juges (les trois clients : « hors sujet pour mon métier ») et reste sur `/vlogyz`.
- **L'emboîtement F7** (`SceneEmboitement.tsx`), enveloppe **360vh**, remonte de 60vh ; paliers 0,30 → 0 s, 0,52 → 5,0 s ; textes 0,12–0,46 puis 0,52–1.
- **La méthode** (`MethodeVolume.tsx`), enveloppe **300vh** : quatre feuilles qui descendent d'au-dessus (24 vh ; arrivées −0,2 ; 0,18 ; 0,58 ; 0,76, chacune sur 0,14 : la première est posée quand la scène se colle), cartes au rapport 1 / 1,08 sur un bureau incliné de **36°** (`COUCHE`) ; la feuille 2 se lève face au lecteur sur 0,36–0,56 (échelle 1,18).
- **L'appel** (`AppelAtelier.tsx`) : le bureau de « L'atelier » en plein écran (`atelier-1920-debut` ; au téléphone, le texte seul), texte dans une colonne de **min(34rem, 48vw − --L)**.
- Marge de page des scènes : `--L: max(4vw, calc((100vw - 1200px) / 2 + 32px))`, alignée sur la barre.

### Médias (signés C2PA, `site10-travail\c2pa\empreintes.tsv`)
`atelier-1920.mp4` 4 432 477 o, `atelier-1280.mp4` 2 427 806 o (au-dessus de 2 Mo : G3 levé par R1 pour les films de l'ordinateur chargés après le LCP) ; `F7-emboitement-1920.mp4` 1 182 769 o, `-1280` 563 146 o ; affiches webp de 82 à 246 Ko (la signature ajoute environ 100 Ko : huit manifestes chaînés et leurs certificats, sans vignette). Retirés : les affiches portrait (`atelier-p-debut`, `atelier-ecran-fin`, `F7-p-*`, H2),  F6 et F6d (`F6-169.*`, `F6d-169*`), `components/da/HerosFilm.tsx`.

### Les autres pages (passe 10)
- **`/devizly`** : titre et boutons, puis `EcranVient` sur les cinq écrans réels, enveloppe **350vh** ; puis le devis en volume (`Devis3D`, inchangé), qui se retourne sur la facture ; F1 descend sous le devis ; la suite sur `FeuilleMonte`.
- **`/sur-mesure`** : « L'atelier » en haut (`SceneAtelier`, même film, cartes tirées de `da.surMesure` ; sans second bouton : `cta2` est facultatif), puis l'emboîtement F7 (`SceneEmboitement`, lien vers `#projet`), puis, sur une feuille qui chevauche, la frise, F5 en entier, le storyboard, la confiance et l'appel.
- **`/methode`** : `MethodeVolume` en haut, le `h1` et le chapeau dans sa tête ; puis chaque étape et son texte sur `FeuilleMonte`.
- **`/vlogyz`** : titre, F4 sur toute la largeur du conteneur (1200 px), puis le chapeau et la liste d'attente côte à côte (grille `1.3fr 1fr`, écart 56 px).
- **Pages métier** (`components/SectorPageContent.tsx`, `app/globals.css` « LES PAGES MÉTIER ») : le titre, puis le film de l'exemple **d'un bord à l'autre de l'écran à partir de 900 px** (`.mh-film`, `width: 100vw`, sans rayon), puis sa légende et ses étapes en HTML. Ni collage ni titre posé sur le film : ses textes incrustés occupent toute l'image (H12).
- **`/guide`** : les deux titres de section par lignes (`TitreLignes`).
- **Écrans bas** (moins de 820 px de haut, mode immersif) : la carte 4 de « L'atelier » tient sur une ligne, en `clamp(1.375rem, 2.3vw, 2rem)` ; le titre étant une colonne flexible, ses lignes passent côte à côte (`flex-direction: row`).

## 14. Ce que la passe 11 a changé (10/12/2026) : net, clair, et qu'on ait envie de réserver

Prompt : `outil-stage\nbhc-da\PROMPT_CC_NBHC_SITE_11.md`. Décisions R2 (le prix expliqué), R3 (« Anonyme partout »), R4 (F7 quitte l'accueil) : `CLAUDE.md`.

### La netteté de « L'atelier »
- **Encodages v12** (`immersif-v12\web`) : `atelier-1920.mp4` 6 256 958 o (CRF 22), `atelier-1280.mp4` 2 958 884 o (CRF 23) ; preset veryslow, une image clé toutes les 12 images, sans images B, faststart ; signés C2PA (`site11-travail\c2pa\empreintes.tsv`).
- **Seuil de `FilmPilote`** : la 1920 dès que `innerWidth × devicePixelRatio > 1280` (au lieu de ≥ 1600) et sans économiseur de données ; la 1280 sinon.
- **La fin nette** : `.at-ecran-net`, la dernière image de F5 redessinée (`atelier-ecran-fin-2x.webp` 2560 × 1530, `-3x.webp` 3840 × 2295), posée dans `.at-respire` sur la boîte `BOITE_NET` = gauche 19,09 %, haut 19,92 %, droite 80,79 %, bas 85,50 % de la vidéo (boîte de `immersif-v12\net\atelier-ecran-fin.json`, décalée de +0,06 % en x après calage mesuré à 1440 : 1 px). Placée en px par `couvrir()` dans `mesurer()` ; `srcset` 2560w / 3840w, `sizes` = largeur de la boîte × `ECHELLE_MAX` ; chargée par `apresChargement` (après le LCP), puis `decode()`. Opacité `doux(segment(p, 0,90, 0,94))`.
- **L'entrée dans l'écran** : l'écran tient **en entier** dans la fenêtre sous la barre (échelle = min(l / largeur, (h − 64) / hauteur), plafonnée à 1,7), `entreeEcran(…, barre = 64)`, translation verticale `(h/2 + barre/2 − cy) × z` ; z = `doux(segment(p, 0,90, 0,96))`, puis l'écran est tenu jusqu'à 1 avant que la feuille monte. L'image nette paraît sur **0,92 à 0,95** (au milieu de l'agrandissement). « Passer l'animation » du bas passe en `visibility: hidden` à l'opacité 0. Le voile gauche reste continu des cartes 1 à 2 (`fenetre(p, 0,16, 0,52)`). La respiration du premier écran se retire dès qu'on défile (au lieu d'être mise en pause).
- **Carte 4** (« L'outil prépare. Vous validez. ») sur une ligne à toutes les hauteurs, `clamp(1.375rem, 2.3vw, 2.25rem)`.

### L'accueil, dans l'ordre (§2.L)
1. « L'atelier » : légende « Mise en scène. À l'écran, la maquette de l'outil de devis de notre projet en cours, pour une agence de voyage ; la demande est inventée. » ; second bouton « Voir où en est le projet » → `#projet` (lien interne, sans `target`).
2. **Le projet en cours** (`ProjetEnCours.tsx`) sur la feuille qui chevauche (`.feuille-chevauche` : rayon **20 px** en haut, ombre `0 -18px 48px -20px rgba(22,23,26,.32)` et un filet de 1 px à 6 %). Frise `.pe-frise` (le point or de l'état en cours posé sur le filet, en position absolue : les quatre noms restent alignés) : quatre colonnes de 20 px d'écart à 900 px et plus ; filet haut de **3 px** (`--encre` pour l'état atteint, `--ligne` sinon) ; nom en Fraunces `clamp(1.375rem, 2.2vw, 1.75rem)`, état en 1,0625rem ; suivants en `--doux`. Entrée : opacité et 12 px, **500 ms** `--ease-out`, **100 ms** de décalage, une fois.
3. **« Où nous en sommes, sans détour. »** : quatre lignes `.confiance-phrase` en Fraunces **440**, `clamp(1.1875rem, 1.7vw, 1.5rem)`, interligne 1,3, largeur 34em ; le filet (1 px `--ligne`) et la marge (**22 px**) sont sur le `li`, toute la largeur du conteneur. Le même bloc sur `/sur-mesure` (`Confiance`).
4. **La méthode** (`MethodeVolume.tsx`) : quatre feuilles à plat, grille de 4 colonnes et 20 px à 900 px et plus, une colonne en dessous ; numéro 1rem `--or-texte`, titre Fraunces 1,375rem, texte 1rem `--doux`, « Ce que vous avez en main » 1rem, document 1,0625rem gras ; entrée opacité et 24 px, **600 ms**, **100 ms** de décalage ; à 900 px et plus, les feuilles en `subgrid` (5 rangées) : « Ce que vous avez en main » sur une même ligne. Plus de 3D ni de séquence collée.
5. **« Combien ça coûte ? »** (`Prix` dans `Blocs.tsx`, `#prix`) : titre et trois paragraphes `.prix-texte` (`clamp(1.0625rem, 1.3vw, 1.25rem)`, interligne 1,55, 36em), bouton « Réserver 30 minutes ». Aussi sur `/sur-mesure` et `/methode`.
6. **Les métiers** : sept onglets (le salon de coiffure entre ; le garage ouvert d'office) ; en rail défilant sous **1280 px**, en retour à la ligne au-delà.
7. **Devizly** : titre, texte et boutons l'un sous l'autre, puis `devizly-devis-1x.webp` (1200 × 819) et `-2x.webp` (2381 × 1625), recadrés dans `films\banc\public\src\devis-DEV-0042-envoye-p1@4x.png` (y 590 à 2215 : date, client, lignes, total ; sans « ENVOYE ») ; cadre `.devizly-devis` de **940 px** au plus (texte du devis vers 14 px).
8. **La FAQ** : `.section` et `.conteneur` (même bord gauche que le reste), titre `.t-titre` (Fraunces, au lieu de Syne), liste de 880 px au plus ; ordre 1, 2, 3, 6, 4, 7, 5 (`lib/faq.ts`) ; q3 ouverte d'office.
- **Rythme** : `.section` et `.section-methode` passent de 112 à **88 px** à 900 px et plus.
- **La barre** : papier plein (`--papier`), au lieu de 96 %.
9. L'appel (inchangé).
- **L'ombre des feuilles** ne reste que sur `.feuille-chevauche` : entre deux feuilles de papier, elle faisait une bande grise.

### Les titres (`TitreLignes.tsx`)
Lignes **mesurées** dans la page (mots `.tl-mot` rangés par `offsetTop`, avant la première peinture), chacune sous son masque : **600 ms** `--ease-out` (cubic-bezier(0.23, 1, 0.32, 1)), **55 ms** entre deux lignes ; masque : `translateY(calc(100% + 0.3em))` (à 105 %, l'accent d'une capitale dépassait) ; déclenchement à **4 %** du bas de la fenêtre (au lieu de 15 %) ; un mot d'une ou deux lettres reste collé au suivant (espace insécable) ; une fois montée, le titre redevient du texte courant. La frise et la méthode se déclenchent aussi à 4 %.

### Retirés (R3, R4, §2.G)
F4 (`F4-169.*`), la page `/guide` (410 par `middleware.ts`) et ses images (`da/guide/*`, `da/3d/guide-*`) ; sur l'accueil : F7, `EcranVient`, `Devis3D`, Vlogyz ; sur `/devizly` : les fragments `devizly-signe` et `devizly-payee` (accents manquants dans Devizly ; les fichiers restent dans `public/da`), l'enveloppe d'`EcranVient` passe de 350vh à **250vh** pour trois écrans.

### Les films verticaux des métiers
Les 22 `exemple-*-916.mp4` v12 : 12 s, partent de l'image de l'affiche et la tiennent 2 s ; environ 1,17 Mo signés.
