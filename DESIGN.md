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
  ecran: "#121316"
  card-hover: "#F4F4F1"
  encre-survol: "#2A2C31"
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
    padding: "0 22px"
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

<!-- Passe 8, 09/12/2026. Tiré du code servi de la branche
     da/refonte-2026 au commit 45f74f8 : les numéros de ligne valent pour ce
     commit ; les corrections de la passe 8 (globals.css décalé de quelques
     lignes après la l. 406) sont dites là où elles changent un compte. Rien n'est décidé ici : ce fichier
     décrit ce qui est servi, cite sa source à chaque règle, et liste ses doutes.
     Aucune valeur n'y est inventée ; quand une échelle manque, l'inventaire est
     mesuré (inventaire.cjs, inventaire.txt) et la section 9 ne propose que des
     valeurs déjà présentes, en attente de GO. -->

# Système de design : nbhc.fr

## Vue d'ensemble

**Étoile du Nord : « Le document »** (direction D2, retenue dans `DA.md` §0).

Le sujet de NBHC, ce sont des documents (devis, factures, comptes rendus, cadrages) : la page les pose au centre, sur une **table** teintée, avec une ombre de papier, au lieu de décorer autour (`DA.md:6-7`). Fond papier froid, texte à l'encre, et l'or devient un **marqueur** : le carré du logo, l'état, l'étape en cours, le soulignement des liens (`app/globals.css:3-7`, `DA.md:9`). Le fond noir a été écarté comme « template SaaS vu mille fois » (`DA.md:5`).

Ordre de priorité des sources, appliqué partout dans ce fichier : `CLAUDE.md` du dépôt, puis `REGLES_AGENTS.md`, puis `.claude/rules/outils-design.md`, puis ce fichier, puis tout skill. Quand `DA.md` (une intention) et le code divergent, **le code est décrit** et l'écart est écrit en section 8.

**Caractéristiques :**
- Clair, papier froid (`--papier #FBFBFA`), jamais crème (`DA.md:14`).
- Deux familles libres, servies par le site : Fraunces pour les titres, Geist pour le reste (`app/[locale]/layout.tsx:17-30`).
- Un bouton plein par écran ; l'appel secondaire est un lien souligné (`app/globals.css:158`, `:174`).
- Le volume (lumière, ombre de contact, épaisseur) seulement sur les documents en 3D (H3, `app/globals.css:323-357`).
- Les films se jouent seuls, sans lecteur visible (H13).

> Correspondance avec le format d'impeccable (`reference/document.md`) : le brief de la passe 8 impose ses propres sections (1 à 10) et le français ; les huit sections canoniques y sont réparties ainsi : Colors → 3, Typography → 1, Layout → 2, Elevation & Depth et Shapes → 3 bis, Components → 5, Do's and Don'ts → 7 et 9. Écart de format signalé, pas tranché.

---

## 1. Typographie

### Familles
- **Fraunces** (titres), variable avec axe optique `opsz`, `--font-titre`, repli Georgia, serif (`app/[locale]/layout.tsx:19-24`, `app/globals.css:118`).
- **Geist** (texte et interface), `--font-texte`, repli system-ui, sans-serif (`layout.tsx:26-30`, `globals.css:74`).
- Licence SIL OFL 1.1, téléchargées au build par `next/font/google`, servies par le site : « aucune requête vers un service tiers » (`layout.tsx:17-18`). Sous-ensemble `latin`, `display: swap`.
- Anciens noms branchés sur les nouveaux : `--font-syne` → titre, `--font-dm-sans` → texte (`globals.css:42-43`). Le logo est en chemins SVG, il ne dépend d'aucune police (`DA.md:28`).

### Échelle servie (classes `.t-*`)
| Rôle | Classe | Famille, graisse | Taille | Interligne | Approche | Source |
|---|---|---|---|---|---|---|
| Display (titre du héros) | `.t-display` | Fraunces 560 | `clamp(2.125rem, 5.2vw, 3.5rem)` | 1.05 | -0.018em | `globals.css:117-123` |
| Titre de section | `.t-titre` | Fraunces 560 | `clamp(1.75rem, 4.2vw, 3rem)` | 1.1 | -0.015em | `globals.css:124-130` |
| Sous-titre | `.t-sous-titre` | Geist 600 | 1.25rem | 1.3 | -0.01em | `globals.css:131-136` |
| Chapeau | `.t-chapeau` | Geist, `--doux` | `clamp(1.0625rem, 1.6vw, 1.25rem)` | 1.5 | | `globals.css:137-142` |
| Corps | `body` | Geist | 1rem | 1.6 | | `globals.css:73-78` |
| Légende | `.t-legende` | Geist, `--doux` | 0.8125rem | 1.45 | | `globals.css:143-147` |
| État | `.etat` | Geist 600, `--or-texte` | 0.875rem | | | `globals.css:209-216` |
| Surtitre (une fois, héros de l'accueil) | `.surtitre` | Geist 600, capitales | 0.8125rem | | 0.08em | `globals.css:190-199` |

Emploi mesuré dans les `.tsx` (`className`) : `.t-legende` 49, `.t-titre` 17, `.t-chapeau` 16, `.t-sous-titre` 15, `.t-display` 6, `.surtitre` 1 (`app/[locale]/page.tsx:64`).

**La règle du plancher de légende.** Rien de plus petit que 0.8125rem (13 px) dans le système (`DA.md:29`, « jamais plus petit »). Le code des pages non refaites descend plus bas (voir l'inventaire) : écart, pas règle.

### Inventaire des tailles hors classes (mesuré)
Les pages non refaites portent leurs tailles **en style en ligne** (113 occurrences de `fontSize`, 34 valeurs) et rarement en classe Tailwind (8 occurrences de `text-*`, 7 valeurs, toutes arbitraires : `text-[15px]` ×2, `text-[12.5px]`, `text-[16px]`, `text-[0.9375rem]`, `text-[24px]`, `text-[19px]`, `text-[14.5px]`). Valeurs en ligne les plus fréquentes : 22 px ×28, 1.0625rem ×9, `clamp(28px, 4vw, 40px)` ×7, 1.5rem ×7, 14 px ×13, 15 px ×9, 13 px ×6, 17 px ×5 (sommes faites à la main sur `inventaire.txt`, dont le motif sépare « 14, » de « 14, color »). Plus petites : en ligne, 11 px (`PreuveWorkflow.tsx:74`), 11.5 px (`AutomationFlow.tsx:343`), 12 px (`LanguageSwitcher.tsx:39`) ; en classe, `lg:text-[12.5px]` (`AutomationFlow.tsx:348`, sans effet : le style en ligne l’emporte). La passe 8 porte les deux de `AutomationFlow` à 0.8125rem. Détail : `inventaire.txt`, script `inventaire.cjs` (dans ce dossier).

### Graisses
Système : 560 (titres Fraunces), 600 (sous-titre, état, surtitre, bouton), 500 (lien secondaire, onglet), 400 (corps) (`globals.css`). Inventaire en ligne à 45f74f8 : 600 ×52, 700 ×16, 500 ×3, 560 ×2, 300 ×1 (après la passe 8 : 700 ×9, 560 ×9, les titres de sept pages non refaites passant à 560) ; Tailwind `font-medium` ×2. Le 700 et le 300 n'appartiennent qu'aux pages non refaites.

### Habillage du texte
- `h1, h2, h3 { text-wrap: balance }`, `p { text-wrap: pretty }` (`globals.css:84-85`).
- Longueur de ligne : le chapeau est borné à **36em** (`globals.css:141`). Ailleurs, en ligne : `32em` ×4, `18em` ×3, `16em`, `24em`, `36em` ; et des bornes en px (800 ×7, 680 ×4, 880 ×4, 980 ×3, 620 ×2…). Aucune borne en `ch` dans le code. `DA.md:30` vise « 60–70 caractères » : non mesuré ici.
- **Chiffres** : `.chiffres { font-variant-numeric: tabular-nums }` existe (`globals.css:148`) mais **n'est employée par aucun composant** ; `tabular-nums` n'est servi qu'en ligne dans `components/Contact.tsx:93`.

---

## 2. Espacement

### Conteneur et gouttières
`.conteneur` : largeur 100 %, `max-width: 1200px`, centré, gouttière **16 px**, **32 px** à partir de 900 px (`globals.css:151-152`). 30 emplois.

### Rythme vertical
`.section` : **56 px** haut et bas, **112 px** à partir de 900 px (`globals.css:154-155`). 27 emplois. `.section-table` pose la bande teintée `--table` (12 emplois, `globals.css:156`).
Ancre sous la barre fixe : `section[id] { scroll-margin-top: 80px }` (`globals.css:89`) ; barre de 64 px de haut (`components/Nav.tsx:65`).

### Grilles servies
- **Récit collant** (≥ 900 px) : deux colonnes `0.9fr / 1.1fr`, écart 64 px (32 px dessous), visuel collant à `top: 96px`, étapes de `min-height: 56vh` (`globals.css:263-279`). Sous 900 px, le visuel disparaît, les étapes s'empilent.
- **Devis en 3D** (≥ 900 px) : `1.4fr / 0.8fr`, écart 56 px, figure collante à `top: 88px`, étapes de `72vh` hors mouvement réduit (`globals.css:370-379`). Scène `min(78vh, 720px)`, 520 px en aperçu (`globals.css:327-328`).
- **Métiers de l'accueil** : une colonne, écart 20 px, `margin-top: 28px` ; à ≥ 900 px, `1fr / 2.2fr`, écart 48 px (`globals.css:406`, `:419`).

### Points de rupture
- **900 px** est le point de rupture du système (`min-width: 900px` / `max-width: 899px`, partout dans `globals.css` ; `min-[900px]:` ×29 dans les `.tsx`).
- Le code porte aussi : `lg:` (1024 px de Tailwind) ×56, dont 51 dans `components/SectorPageContent.tsx` et 5 dans `components/AutomationFlow.tsx` ; `max-[700px]:` ×7 (ces deux mêmes fichiers) ; `max-[900px]:` ×4 ; `min-[600px]`, `max-[600px]`, `md:` ×1 chacun. Écart, section 8.
- Largeurs de contrôle : **390 × 844** et **1440 × 900** (`.claude/rules/outils-design.md`, « Voir le site », point 2). H3 mesure les zones mortes à 1440.

### Inventaire des espacements (mesuré)
Classes Tailwind (86 occurrences, 37 valeurs) : `gap-14` ×6, `gap-10` ×6, `gap-3` ×6, `gap-8` ×5, `gap-4` ×4, `px-5` ×4, `m-0` ×4, `gap-6`, `gap-2`, `gap-0`, `mt-0`, `mt-4` ×3, `py-28`, `py-16`, `px-10`, `p-9`, `gap-16`, `gap-1.5`, `gap-x-12`, `gap-x-6`, `gap-y-2`, `mt-5`, `mt-6` ×2, et des valeurs isolées dont `gap-[72px]`, `gap-[112px]`, `pl-[68px]`.
Styles en ligne (`gap`, `marginTop`, `marginBottom`, `padding*` ; 321 occurrences, 66 valeurs) : 40 ×41, 16 ×41, 10 ×30, 12 ×18, 14 ×17, 8 ×20, 24 ×19, 6 ×16, 64 ×10, 48 ×11, 20 ×9, 28 ×8, 56 ×4, 32 ×4, et des sabots de héros `"140px 40px 96px"` ×7, `112px 20px 64px` ×7 (pages non refaites). Le décompte en ligne est approximatif (motif textuel, pas l'AST) : à refaire par l'AST avant toute décision (piège consigné dans `CLAUDE.md`, « Mesurer avant d'affirmer »).

---

## 3. Couleur

### Jetons (`app/globals.css:8-44`)
**Primaire**
- **Or du logo** (`--or`) : le carré du logo, le carré des marqueurs (`.etat`, `.surtitre`, onglet choisi), le soulignement de `.lien-sec`, l'anneau de focus. Jamais un aplat de texte sur clair (`DA.md:20`).
- **Or de texte** (`--or-texte`) : texte d'état et anciens liens `.lien-or`. L'ancien `--gold` et `--gold-light` y sont branchés (`globals.css:27-30`).
- Teintes d'or transparentes, héritées : `--gold-dim` `rgba(196, 151, 58, 0.14)`, `--gold-border` `rgba(196, 151, 58, 0.45)` (`globals.css:31-32`).

**Neutres**
- **Papier** (`--papier`) : fond de page, couleur du thème du navigateur (`layout.tsx:33`).
- **Table** (`--table`) : surface sous les documents, bandes de section, fond des films avant chargement.
- **Feuille** (`--feuille`) : le document, l'onglet au repos.
- **Encre** (`--encre`) : texte, bouton principal, onglet choisi. Survol du bouton : `#2A2C31` (`globals.css:173`).
- **Doux** (`--doux`) : chapeau, légende, surtitre, onglet non choisi à ≥ 900 px.
- **Texte atténué hérité** (`--text-dim` `#5E6167`, `globals.css:35`).
- **Ligne** / **ligne forte** : filets, bordure de l'onglet, cadre du gros plan et de la scène 3D.
- **Écran** (`--ecran`) : cadre des interfaces sombres (`.ecran`, `globals.css:232`).
- `--card-hover` `#F4F4F1`, aussi le dos de la feuille 3D (`globals.css:26`, `:338`).

**La règle du marqueur.** L'or ne remplit rien : il marque (carré de 8 px, rayon 2) ou il souligne (`globals.css:200-207`, `:217-224`, `:184`). « Aucune pastille » (`DA.md:40`).

**La règle sans dégradé, sauf la lumière.** `DA.md:25` : « Aucun dégradé ». Le code n'en emploie que pour la lumière du volume (tranches, ombrage, reflet, ombre de contact, `globals.css:339-351`), autorisée par H3 (03/12/2026).

### Contrastes mesurés (WCAG 2.x ; script `contrastes.cjs`, sortie `contrastes.txt`)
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
| or-texte sur papier | 5.96:1 | texte 4.5 |
| or-texte sur table | 5.31:1 | texte 4.5 |
| or-texte sur feuille | 6.18:1 | texte 4.5 |
| blanc sur encre (bouton) | 17.92:1 | texte 4.5 |
| blanc sur `#2A2C31` (bouton survolé) | 13.97:1 | texte 4.5 |
| **or sur papier (anneau de focus)** | **2.59:1** | non-texte 3 |
| **or sur table (anneau de focus)** | **2.30:1** | non-texte 3 |
| **or sur feuille (anneau de focus)** | **2.68:1** | non-texte 3 |
| or sur écran (anneau `.film-toucher`) | 6.93:1 | non-texte 3 |
| ligne-forte sur feuille (bordure de l'onglet) | 1.66:1 | non-texte 3, si la bordure seule identifie le contrôle |
| ligne sur papier (filet décoratif) | 1.33:1 | sans seuil |

Les affirmations de `DA.md` tiennent pour le texte (« doux ≥ 6:1 sur papier » : 6.89 ; « or-texte ≥ 5:1 » : 5.96 sur papier, 5.31 sur table). **L'anneau de focus or sur fond clair est sous 3:1** : défaut relevé, pas canonisé (voir la fin du fichier).

### 3 bis. Profondeur et formes
- **Ombre de papier**, la seule ombre du système : `--ombre-papier` (`globals.css:19`), portée par `.doc` et le recto 3D (`:229`, `:336`). La description 3D porte une variante plus dense, `0 24px 48px -28px rgba(22, 23, 26, .45)` (`:355`).
- Ombres hors système : `components/AutomationFlow.tsx:295-375` (lueur or animée, non servie : voir section 4) et `SectorPageContent.tsx:331` (anneau `0 0 0 4px var(--bg), 0 0 0 5px var(--gold-border)`).
- **Rayons hiérarchisés** (`DA.md:36`) : pilule 999 px (bouton, onglet), capture et film 10 px, table et scène 3D 20 px, document 2 px. Présents aussi : 2 px (carré marqueur), 4 px (anneau de focus, `globals.css:96`), 8 px (lien d'évitement, aperçu du héros, `:106`, `:319`), et les anciens `--radius: 12px`, `--radius-sm: 6px` (`:38-39`). Inventaire en ligne : 999 ×4, `var(...)` ×4, 2 ×3, 10 ×2, 6, 8, 12, 50 % ×1 ; Tailwind `rounded-full` ×1.

---

## 4. Mouvement

### Ce qui est servi
| Mouvement | Durée | Courbe | Source |
|---|---|---|---|
| Survol : bouton, lien secondaire, anciens boutons | 150 ms | `ease-out` | `globals.css:171`, `:185`, `:237-239` |
| Filet de la barre fixe au défilement | 150 ms | `ease-out` | `components/Nav.tsx:62` |
| Apparition de la vidéo sur son affiche | 200 ms | `ease-out` | `globals.css:286` |
| Étape et vue du récit collant | 300 ms | `--ease-out` | `globals.css:269-270` |
| Caméra du volume (devis, guide, projet) | liée au défilement, un rAF par défilement, interpolation `doux(t) = t²(3 − 2t)` | | `components/da/volume.ts:1-17` |

- **Courbe du système** : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (`globals.css:20`). `ease-out` ×5 en style en ligne (`FAQ.tsx:78` ×2, `LanguageSwitcher.tsx:43` ×2, `Nav.tsx:62`), aucune classe Tailwind de courbe ; aucune classe `duration-*` ni `delay-*`.
- **Récit** : l'étape active est celle qui traverse la bande centrale (`rootMargin: "-45% 0px -45% 0px"`, `components/da/Recit.tsx:22-28`) ; les autres à `opacity: 0.42` (`globals.css:268`).
- **Le volume ne pose que des transformations et des opacités** (`volume.ts:3`, `globals.css:325`), `will-change` seulement pendant l'animation (`:353`, `:365`).

### Définis mais non servis (mesuré : aucun `className` ne les emploie)
- `.remplit` (le devis qui se remplit, `@keyframes nbhcLigne` 520 ms, délais 0/160/320/480/700/900 ms, `globals.css:250-259`). C'est le « seul moment » de l'accueil selon `DA.md:54` ; il n'est pas servi.
- `.feuille-guide` (la page qui tourne, 260 ms d'opacité, 520 ms de rotation, `globals.css:388-392`).
- `components/AutomationFlow.tsx` (framer-motion : 0.3 s, 0.4 s `[0.22, 1, 0.36, 1]`, ressort 400/28, décalage 0.16 s, impulsion 1.15 s) : son `animated` vaut `false` par défaut (`:256`, `:319`, `:439`) et **aucun appelant ne le passe à `true`** ; les onze pages `automatisation-*` le rendent fixe.
- GSAP et Lenis sont dans `package.json` (l. 16-17) mais **importés nulle part** ; framer-motion n'est importé que par `AutomationFlow.tsx:22`.

### Ce qui ne bouge jamais
Le contenu n'entre pas en fondu-montée par section ; pas de défilement lissé ; pas de préchargeur (`DA.md:56`, confirmé : aucun import de Lenis, aucun préchargeur dans les composants lus). `html { scroll-behavior: auto }` (`globals.css:71`).

### Mouvement réduit
- Règle globale : animations et transitions à 0.01 ms, une itération (`globals.css:245-247`).
- Récit : toutes les étapes pleinement visibles (`globals.css:274-276`).
- Volume : l'image finale, fixe, et les gros plans lisibles sous chaque étape (`globals.css:359-364`, `:380-383`) ; les scripts n'animent qu'à `(min-width: 900px) and (prefers-reduced-motion: no-preference)` (`Devis3D.tsx:79`, `Pages3D.tsx:37`).
- Crochet commun `hooks/usePrefersReducedMotion.ts` (`:36-47`, abonné aux changements).
- **Exception voulue : les films.** Ils se jouent seuls, muets, en boucle, **y compris en mouvement réduit et avec l'économiseur de données** (H13, 08/12/2026, `CLAUDE.md` ; `components/da/Film.tsx:5-11`).

### Lecture automatique (H13)
Affiche WebP seule dans la page ; source posée à l'approche (`rootMargin: "0px 0px 160px 0px"`, `Film.tsx:82`), `preload="none"` (`:168`) ; arrêt hors écran ; un film mis en pause par la personne ne repart pas seul (`Film.tsx:12-21`). Pause invisible : clic ou toucher sur le film ; au clavier, bouton transparent visible au seul focus (`globals.css:287-295`). Source `/da/<nom>-916.mp4` sous 900 px pour un film vertical, `-169.mp4` sinon (`Film.tsx:55-58`).

---

## 5. États

- **Survol** : bouton → `#2A2C31` ; lien secondaire → soulignement or vers encre ; `.lien-or` → texte encre ; `.bouton-discret` → bordure encre (`globals.css:173`, `:187`, `:236`, `:240`). Aucun soulèvement, aucune ombre au survol.
- **Focus** : `outline: 2px solid var(--or)`, décalé de 2 px, rayon 4 px, sur `a`, `button`, `[tabindex]` (`globals.css:91-97`). Film : 3 px, décalé de -3 px, à l'intérieur du cadre (`:295`). Bouton son de F4 : 2 px, rayon 2 (`:302`). Lien d'évitement visible au seul focus (`:100-114`).
- **Actif / choisi** :
  - onglet métier `aria-selected="true"` : encre pleine, texte blanc sous 900 px ; à ≥ 900 px, texte encre 600 et carré or (`globals.css:417`, `:427-428`) ;
  - étape du récit `data-actif` (`Recit.tsx:18-19`) ;
  - lien de nav `aria-current="page"` (`Nav.tsx:74`) ; étape en cours de la frise `aria-current="step"`, filet de 2 px encre au lieu de `--ligne` (`components/da/Blocs.tsx:62`).
- **Défilé** : la barre fixe (`rgba(251, 251, 250, 0.94)`) gagne un filet `--ligne` (`Nav.tsx:57-63`).
- **Chargement** : le film réserve sa place (`aspect-ratio: 16 / 9`, fond `--table`, `globals.css:283`), l'affiche est l'élément peint d'abord, `eager` et `fetchPriority="high"` pour le héros et les pages métier (`Film.tsx:156-157`) ; la vidéo apparaît en 200 ms.
- **Erreur et vide** : **aucun état servi.** `components/Contact.tsx` n'a pas de formulaire (un appel, un lien, une liste de coordonnées). `app/api/contact/route.ts` renvoie des erreurs JSON en français seulement (429, 400, 500, l. 18-104), mais **aucun composant ni aucune page n'appelle `/api/contact`** (recherche dans les `.ts`/`.tsx`). Pas de règle à écrire.
- **Désactivé** : aucun dans le code lu.

---

## 6. Images et vidéo

Ce qui suit vient de `CLAUDE.md` et de `REGLES_AGENTS.md`, rien d'autre.

- **Trois sortes de visuels** : capture ou film de la vraie interface sur des données inventées ; sortie réelle d'un produit sur ces données ; schéma ou animation dessinés dans le système. Pour les deux premières, la mention « Démonstration » est visible à côté (`REGLES_AGENTS.md:29`).
- **Généré (Higgsfield), dans le cadre de G2 seulement** (03/12/2026) : ambiance, fonds, textures, mouvement abstrait. Jamais une interface, un document, du texte, un chiffre, une personne, un visage, un client, un logo, un lieu identifiable, ni un « résultat » ; jamais présenté comme une capture (`CLAUDE.md`, G2 ; `REGLES_AGENTS.md:52`).
- **Provenance (H2, 03/12/2026)** : manifeste C2PA déclarant l'original Higgsfield comme ingrédient, vérifié sur le fichier servi ; ordinateur seulement ; jamais en `<img>` ; sinon rien de généré n'est servi.
- **F6, héros de l'accueil (H11, 07/12/2026)** : abstrait (une pièce dorée, un bloc blanc).
- **Démonstrations par métier (H12, 07/12/2026, précisée les 08 et 09/12/2026)** : décor généré, lieu du métier ; le professionnel au travail sans visage (mains, bras, buste), jamais un client ; panneau mis en page par-dessus ; « Exemple · <métier> » dans l'image, légende HTML qui dit « données inventées ». Texte incrusté permis ici, repris dans la description pour lecteurs d'écran et en liste HTML sur les pages métier (`globals.css:431-434`).
- **F4 (H10)** : vidéo d'introduction d'InternBulletAI, 16:9 seulement, « EXEMPLE DE MONTAGE » d'un bout à l'autre ; le son par le bouton texte de la légende, « Écouter avec le son » / « Couper le son » (H13). Mise en ligne en attente du « GO fusion ».
- **Aucune mention d'IA** dans les légendes ni dans les films (demande écrite du fondateur du 08/12/2026) ; la provenance reste dans les fichiers.
- **H9** : le dépôt est public ; aucun client livré affirmé ni cité.
- **Plan 3D (G4)** : le vrai PDF Devizly rendu à 4x comme texture, jamais redessiné ni généré.
- **Budgets (G3)** : Lighthouse mobile performance ≥ 95, accessibilité et bonnes pratiques 100, CLS 0 ; vidéo ≤ 2 Mo (≤ 1,2 Mo en vertical, `REGLES_AGENTS.md:33`) ; affiche d'abord.
- **Lisibilité des captures** (`DA.md:49-50`) : texte rendu ≥ 11 px à 390 et ≥ 12 px à 1440 ; jamais un A4 entier à 390, un gros plan (`.gros-plan`, rayon 10, filet `--ligne`, `globals.css:309`).
- Aucune photo de banque d'images, aucune icône ni police tirée d'un CDN (`outils-design.md`).

---

## 7. Texte

**La règle NBHC contre les allégations** (`CLAUDE.md`, « La règle NBHC » ; `REGLES_AGENTS.md:20-25`). Jamais, où que ce soit :
- « anonymisé », « on anonymise avant tout traitement LLM » ;
- « conforme », toute allégation de conformité ;
- « sécurisé », « traitement sécurisé » ;
- « hébergé en … », « données en France » : l'hébergement (n8n, Mistral) est **SUSPENDU** tant qu'il n'est pas établi sur deux sources, dont une de l'éditeur, portant sur l'offre réellement utilisée ;
- allégations d'existence : « catalogue » (y compris pour le catalogue d'une entreprise d'exemple), « standardisée », « déjà construit », « clé en main ».

Et toujours :
- vouvoiement, « on » pour NBHC, phrases courtes, **aucun tiret cadratin au milieu d'une phrase** ;
- aucune promesse, aucun taux ; un chiffre porte sa source et sa date, ou il ne s'écrit pas ;
- **le futur pour ce qui n'est pas livré** : `/sur-mesure` (08/12/2026), et les étapes du récit de l'accueil `e1Texte` à `e3Texte` (09/12/2026) ; au présent ce que montre un film ou une image, la demande inventée, les textes alternatifs, `recitTitre`, `recitChapeau`, `recitLegende` (`REGLES_AGENTS.md:95`, `:102`) ;
- aucun témoignage, avis, client, logo de client ni chiffre inventé ; l'invitation à déposer un avis public ne dépend jamais de la note ;
- Devizly : aucun prix sur nbhc.fr ; Vlogyz : liste d'attente ; le guide : InternBulletAI, « en préparation », ni prix, ni lien (G1, G5).
- Titre de l'accueil arrêté le 09/12/2026 : « Votre façon de travailler d'abord. Le logiciel ensuite. » / « Your way of working first. The software second. »

**En anglais** : la règle anglaise **n'est pas écrite**. Ni `CLAUDE.md`, ni `REGLES_AGENTS.md`, ni le code (aucune liste de mots anglais dans les scripts du dépôt, hors skills) ne donne d'équivalent de « anonymisé », « conforme », « sécurisé », « hébergé en », « catalogue », etc. Le seul texte anglais fixé par une règle est le titre de l'accueil ci-dessus. Question ouverte pour le fondateur.

---

## 8. Écarts entre les sources

Signalés, **non tranchés**.

1. **Palette.** `CLAUDE.md` (« Palette — la vraie ») et `.claude/rules/outils-design.md` disent fond **#09090b**, texte atténué **#8C8880**, « or clair : `--gold-light` ». Le code servi dit fond `--papier #FBFBFA`, texte atténué `--doux #55585E` (et `--text-dim #5E6167`), et `--gold-light` vaut `--or-texte #7E5B1C` (`globals.css:9-35`), conformément à la direction D2 (`DA.md:11-23`). Seul `--or #C4973A` est commun. Mesure utile : #8C8880 sur le papier servi ne fait que 3.41:1.
2. **Display.** `DA.md:29` : `clamp(2.25rem, 6vw, 4rem) / 1.04`. Code : `clamp(2.125rem, 5.2vw, 3.5rem) / 1.05`, approche -0.018em (`globals.css:120-122`). `DA.md:30` dit -0.015em pour les titres ; le display du code est à -0.018em.
3. **Lecteur de film.** `DA.md:46` et `REGLES_AGENTS.md:32` : bouton pause visible, aucun texte incrusté, en mouvement réduit l'affiche seule. Code et H13 (08/12/2026) : aucun bouton dessiné, lecture automatique partout, texte incrusté permis pour F4, `exemple-*`, F1 et F5 (`Film.tsx:24-28`). Les décisions datées passent après `DA.md`.
4. **Le « seul moment » de l'accueil.** `DA.md:54` : le devis se remplit (1,2 s). `.remplit` existe (`globals.css:250-259`) mais n'est servi nulle part ; l'accueil porte F6 (H11).
5. **Bibliothèques de mouvement.** `outils-design.md` cite « framer-motion, GSAP, Lenis, déjà là ». `DA.md:56` dit Lenis retiré. Code : les trois sont dans `package.json`, seul framer-motion est importé (`AutomationFlow.tsx:22`), et son animation n'est jamais activée.
6. **Jeton de focus.** `DA.md:23` déclare `--focus`. Le code n'a pas ce jeton ; il emploie `var(--or)` directement (`globals.css:94`).
7. **Rayons.** `DA.md:36` : « rien d'autre » que 999 / 10 / 20 / 2. Le code a aussi 4, 6, 8, 12 (section 3 bis). `.table-doc` (rayon 20) n'est employée nulle part ; le 20 vient de `.d3-scene`. `components/Contact.tsx:55-56` sert un bouton de 52 px de haut, rayon 10, contre `.bouton` 48 px, rayon 999.
8. **Points de rupture.** Système à 900 px ; `SectorPageContent.tsx` et `AutomationFlow.tsx` emploient `lg:` (1024 px) et `max-[700px]`.
9. **Mesure de ligne.** `DA.md:30` : 60–70 caractères. Code : bornes en `em` (36em pour le chapeau) et en px ; aucune en `ch` ; non vérifié au rendu.
10. **Tailles sous le plancher.** `DA.md:29` : légende 0.8125rem, « jamais plus petit ». Inventaire : 11 px, 11.5 px, 12 px, 12.5 px présents (pages non refaites).
11. **Dégradés.** `DA.md:25` : « Aucun dégradé ». Code : dégradés de lumière du volume, permis ensuite par H3.
12. **Chiffres tabulaires.** `DA.md:30` : montants en `tabular-nums`. `.chiffres` existe mais n'est employée nulle part ; un seul emploi en ligne (`Contact.tsx:93`).
13. **Graphe.** `CLAUDE.md` dit que `graphify-out/graph.json` existe ; il est absent du dépôt (`graphify query` : « graph file not found »). Ce relevé s'est fait par lecture directe et recherche.
14. **REGLES_AGENTS.md, internes et résolus par date** (pour mémoire) : H10 « Activer le son » (l. 79) remplacé le 09/12 (l. 100) ; H11 « sa légende dit qu'il est généré par une IA » (l. 83) remplacé le 08/12 (l. 88).

---

## 9. Proposition, en attente de GO

Rien ici n'est une règle. Chaque valeur existe déjà dans le code ; rien n'est ajouté.

- **Espacements** : retenir les valeurs à la fois dans `DA.md:34` (4, 8, 12, 16, 24, 32, 48, 72, 112) et dans le code : 8, 12, 16, 24, 32, 48 (fréquentes en ligne et en classes), 56 et 112 (`.section`), 64 (récit), 72 (`gap-[72px]`, un emploi). 4 n'apparaît qu'une fois (`mt-1`). Les valeurs 10, 14, 20, 28, 40 sont fréquentes dans le code mais hors de `DA.md` : à décider.
- **Tailles de texte** : les six rôles `.t-*` et le corps, plus 0.875rem (`.etat`), 0.9375rem (onglet) et 1.0625rem (onglet à ≥ 900 px, ×9 en ligne). Les tailles en px des pages non refaites basculeraient vers ces rôles.
- **Rayons** : 2 (document, marqueur), 10 (capture, film), 20 (table, scène), 999 (pilule), plus 4 (anneau de focus). 6, 8, 12 resteraient des héritages à retirer.
- **Durées** : 150 ms (survol), 200 ms (apparition), 300 ms (changement d'étape), courbe `--ease-out`. 520 ms n'est servie par aucun mouvement.
- **Points de rupture** : 900 px seul ; `lg:` et `max-[700px]` de `SectorPageContent.tsx` et `AutomationFlow.tsx` à ramener à 900.
- **Focus** : choisir une couleur d'anneau qui passe 3:1 sur papier, table et feuille parmi les jetons existants (encre 17.31:1, or-texte 5.96:1 sur papier) ; c'est une décision de marque, au fondateur.

## 10. Corrections du fondateur (learn-taste)

Tirées de ses consignes `PROMPT_CC_NBHC_SITE.md` à `_7c.md` (dossier `outil-stage\nbhc-da\`), une ligne par correction, avec sa date et sa source. Une raison n’est écrite que s’il l’a donnée. Relevé complet, avec ses mots exacts : `outil-stage\nbhc-da\site8-travail\design\corrections-fondateur.md` (hors dépôt). Quand deux corrections se contredisent, la plus récente l’emporte.

- **1.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2 G2, l. 61-64) Une image ou un film généré (Higgsfield) ne sert que l'ambiance : fond, texture, mouvement abstrait, décor. Il ne montre jamais une interface, un document, du texte, un chiffre, un client, un logo, un lieu identifiable ni un résultat, et il n'est jamais présenté comme une capture. (Les personnes : voir les n° 19 et 56.) *Raison :* « un contenu généré ne doit jamais passer pour une image réelle d'une personne, d'un lieu ou d'un objet existants » (renvoi à `SOURCES_AI_ACT.md`, l. 64)
- **2.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2 G3, l. 65-70) Un effet (héros cinématographique, récit au scroll, 3D) est permis s'il ne cache ni ne retarde le contenu et s'il tient les budgets : Lighthouse mobile perf ≥ 95, a11y et BP 100, CLS 0, vidéo ≤ 2 Mo (≤ 1,2 Mo en vertical), l'affiche d'abord. Sinon il reste sur ordinateur, avec une version fixe sur téléphone.
- **3.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2 G4, l. 73) Un document de produit montré en volume (3D) est la vraie sortie du produit (PDF rendu à 4x comme texture), jamais redessinée ni générée.
- **4.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2 G5, l. 85-90) Aucun texte servi ne présente Vlogyz comme disponible, ne donne un prix ou ne décrit le projet de l'agence au présent. Ce qui n'est pas construit s'écrit au futur.
- **5.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2 G1, l. 53-60) Sur toute page qui parle du guide : jamais « Nom à choisir » ; Claude seulement pour décrire, avec « Guide indépendant, sans lien avec Anthropic » ; « en préparation », sans prix ni lien d'achat. (Le nom : voir n° 44.)
- **6.** (03/12/2026, `PROMPT_CC_NBHC_SITE.md` §2 G6, l. 91-93) D'un site de référence, on retient un principe (rythme, échelle typographique, récit au scroll, gros plan de produit, retenue), jamais une mise en page, une image ou du code.
- **7.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H1, l. 52-55) La navigation du haut et l'accueil ne parlent qu'aux entreprises (dirigeants de TPE et PME). Ce qui vise un autre public (les étudiants) va au pied de page, avec son public dans le libellé, et sur sa propre page. *Raison :* « nbhc.fr parle aux dirigeants de TPE et PME, le guide aux étudiants. Quatre juges t2 sur six ont trouvé la section du guide hors sujet sur l'accueil. » (l. 47)
- **8.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H1, l. 57-58) Une page destinée à un public autre que les entreprises dit ce public dans sa première ligne, et dit en une seule phrase pourquoi elle est sur nbhc.fr. *Raison :* voir n° 7
- **9.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H1, l. 49, 59-60 et 69) Sur nbhc.fr, aucun texte ne raconte l'origine de la méthode du guide ni ne cite ses chiffres, `metaDescription` comprise. *Raison :* anonymat du narrateur, et « nbhc.fr vend « l'outil prépare, vous validez » » (l. 48-49)
- **10.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H1, l. 66) Les textes de nbhc.fr vouvoient le lecteur ; le texte visible dans une capture n'est jamais réécrit pour s'y plier.
- **11.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H1, l. 67) Un titre ne décrit jamais un effet visuel que l'écran ne montre pas : si l'effet ne se lit pas à 1440 px, le titre change.
- **12.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H3, l. 107-115) Un objet en volume porte trois indices : un reflet qui suit sa rotation, du côté de la lumière du fond ; une ombre de contact qui change avec l'angle ; une épaisseur visible de trois quarts et de côté. Sous 900 px et en mouvement réduit, rien ne change. *Raison :* l'expert t2 ne voyait pas l'inclinaison (l. 109)
- **13.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H1 l. 68, H3 l. 114) À 1440 px, aucune étape collante ne garde plus de la moitié de l'écran vide sur plus d'une hauteur d'écran de défilement ; aucune colonne ne laisse une zone vide sous elle. *Raison :* « de longues zones mortes à 1440 » relevées par l'expert t2 (l. 109)
- **14.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H4, l. 119, 125-127) Le projet de l'agence se montre comme un prototype : légende « Exemple inventé », construction au futur, aucun fournisseur de modèle (LLM) nommé dans ses textes.
- **15.** (03/12/2026, `PROMPT_CC_NBHC_SITE_2.md` §2 H5, l. 130-136) Un défaut visible dans un film (mot masqué, personne de trop, texte coupé) se corrige dans la source du film, puis le film est réencodé dans les budgets ; jamais par un cache posé dans le site. *Raison :* un rectangle noir masquait un mot du sous-titre (l. 132)
- **16.** (04/12/2026, `PROMPT_CC_NBHC_SITE_3.md` §1, l. 7) Un film de démonstration montre un résultat entier et réel (un vrai montage), pas un échantillon d'une fonction (une phrase sous trois styles). *Raison :* « il le trouve incomplet », et juges t3 et expert le désignaient comme le point faible
- **17.** (04/12/2026, `PROMPT_CC_NBHC_SITE_3.md` §3, l. 24 ; `_4.md` l. 38 (A.3)) Aucune légende ni description ne dit qu'un film a été fait par Vlogyz ou par son moteur tant que Vlogyz n'est pas ouvert.
- **18.** (04/12/2026, `PROMPT_CC_NBHC_SITE_3.md` §2, l. 16) Le texte incrusté dans un film n'est permis que s'il est le sujet du film (sous-titres de F4, étapes des films métier) ; le même texte est alors aussi en HTML (description, liste). *Raison :* « c'est le sujet du film »
- **19.** (05/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §1, l. 7) Le film de démonstration de Vlogyz (F4) montre le fondateur et fait entendre sa voix. Pour ce film seulement.
- **20.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §1, l. 9) Le fondateur n'apparaît jamais sur le fond de sa pièce. (« détouré » a été levé le 07/12 : voir Contradictions.)
- **21.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §2, l. 15) Un film repris d'un autre produit porte, sur nbhc.fr, une étiquette qui dit ce qu'il est ici (« EXEMPLE DE MONTAGE »), pas son titre d'origine. *Raison :* « Pour limiter le lien » (entre nbhc.fr et le guide)
- **22.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §1, l. 7 ; §4.B, l. 43 ; le point vient de la relecture de Claude reprise dans la consigne, l. 11) L'affiche d'un film montre le point de départ compréhensible du récit (la prestation décrite), jamais un gros plan isolé (un total) qui ne se comprend pas seul. *Raison :* « hors contexte, on ne comprend pas ce qu'on regarde » (l. 43)
- **23.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.B, l. 45) Une capture où le produit écrit sans accents n'est jamais affichée en grand ; le défaut se corrige dans le produit, puis on recapture.
- **24.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.B, l. 46 ; point de la relecture de Claude repris dans la consigne, l. 11) La page de contact ne finit pas sur un film en boucle : une image fixe. *Raison :* « un film en boucle n'aide pas quelqu'un qui vient prendre contact »
- **25.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.C, l. 50) Aucune capture ne commence ni ne finit sur un bout de phrase coupé.
- **26.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.D, l. 54 ; point de la relecture de Claude repris dans la consigne, l. 11) Aucune illustration ne porte de barres grises de remplissage : elles se lisent comme un chargement. On garde l'étape et le document. *Raison :* « elles se lisent comme des chargements en cours »
- **27.** (06/12/2026, `PROMPT_CC_NBHC_SITE_4.md` §4.A, l. 39) Au téléphone, une hauteur minimale de héros (`min-height: calc(100svh - 104px)`) ne s'applique que s'il y a un aperçu à pousser en bas d'écran ; jamais de vide d'un écran entre un texte et son visuel.
- **28.** (07/12/2026, `site5\faits-fondateur.md` (cité par H10)) La démonstration de Vlogyz est la vidéo d'introduction du guide, en version site. *Raison :* « c'est la vidéo qui est gratuite et ça montre bien quand même le montage »
- **29.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1, l. 9) Le titre de l'accueil s'écrit à la place d'un visiteur extérieur, dirigeant de TPE ou PME. (Il ne porte aucune allégation : voir n° 49.) Un film de héros qui « se fond » dans la page est le résultat voulu.
- **30.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1, l. 9 ; §2 H11, l. 20-21) Le film du héros de l'accueil illustre ce que fait NBHC (du logiciel fait sur mesure pour l'entreprise), pas un produit en particulier. Il reste abstrait (G2).
- **31.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1, l. 11 ; §4.4, l. 113-127) L'accueil ne montre que les métiers principaux (six), avec un seul exemple visible à la fois ; les autres gardent leur page, leur démonstration et leur lien en pied de page. *Raison :* « elles ne font vraiment pas pro et ça fais tout much »
- **32.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1, l. 11) Une démonstration par métier est concrète et simple : un exemple type, compréhensible sans lecture préalable. *Raison :* « augmenter la valeur perçu »
- **33.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §2 H12, l. 28-31) Chaque démonstration par métier : un panneau mis en page (pas généré), trois étapes, puis une fin où la personne valide. Ses textes ne citent ni client, ni chiffre, ni durée gagnée, ni promesse.
- **34.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.1, l. 41) Un surtitre au-dessus d'un `h1` est en petites capitales, précédé du carré or de `DA.md`.
- **35.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.1, l. 45 et 48) Le `h1` de l'accueil tient en trois lignes au plus à 1440 px ; aucun mot court (« à ») ne reste seul en fin de ligne ; espaces insécables devant la ponctuation haute. (`typo()` n'existe pas : `RAPPORT_SITE_6.md`, question 7, toujours ouverte.)
- **36.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §4.2, l. 97 ; §4.4, l. 118-123) Les films d'exemple sont en 9:16 sous 900 px et en 16:9 au-delà. Un sélecteur ne charge qu'un film à la fois. Le cadre d'un film a la hauteur de son rapport d'image : changer de film ne déplace rien.
- **37.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §4.4, l. 115 ; l. 121-122) Un choix entre plusieurs exemples est un motif d'onglets WAI-ARIA, maniable au clavier. Sous 900 px, les onglets sont des pastilles sur une ligne qui défile, au-dessus du film.
- **38.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.4, l. 81) Une phrase qui décrit ce que fait un produit avec l'IA reste ; seule sort la mention qu'un visuel ou un film est fait par une IA.
- **39.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §3.4, l. 83) Choix confirmé, provisoire : un bouton peut chevaucher des sous-titres incrustés à 390 px. Sans objet depuis H13 (plus aucun bouton sur un film).
- **40.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, demande, l. 14 ; A1, l. 22-36) Aucune légende, description, `alt` ni `aria-label` ne dit qu'un visuel ou un film est généré ou fait par une IA (ni « (IA) », ni « Higgsfield », ni « AI-generated »). La provenance reste dans les fichiers (C2PA).
- **41.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, demande, l. 14) Un film d'exemple se comprend à l'image seule, sans lire la légende : il montre l'automatisation en train de se faire. *Raison :* « pour qu'on comprenne directement juste en voyant »
- **42.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, demande l. 14 ; A2, l. 41-50) Aucun bouton dessiné sur ni sous un film. Tous les films se jouent seuls, muets, en boucle, dans la page, y compris en mouvement réduit et avec l'économiseur de données. La pause reste invisible (clic ou toucher ; bouton transparent visible au seul focus clavier). Le son de F4 passe par un bouton texte dans sa légende HTML. *Raison :* [prompt] « sur un Windows aux animations désactivées, `prefers-reduced-motion` vaut `reduce`, et ses films restaient sur l'affiche avec un bouton » (l. 42)
- **43.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, demande, l. 14) Le début d'un film de produit est propre et professionnel dès la première image (pas d'ouverture brute).
- **44.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, réponse 6, l. 43-47) Le guide se nomme InternBulletAI dans les textes servis ; aucun lien vers lui tant qu'il n'est pas public.
- **45.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md`, demande, l. 14 ; B3, l. 112 et 129) Un produit pas encore construit se montre par une maquette de la version visée, aussi proche que possible du résultat final. La légende dit « Maquette de l'outil tel qu'il est visé » et que les données sont inventées ; aucune phrase ne dit au présent que l'outil existe ou fonctionne. *Raison :* « qu'on comprenne directement et instantanément »
- **46.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md` B1, l. 69-72 (réponse à la question 2 de la passe 6)) La dernière phrase de chaque exemple par métier est une validation par la personne, avec le verbe « valider » ; jamais « vous gardez la main » ni « vous fixez les règles » seul.
- **47.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md` B1, l. 74) Une métadonnée (`description`) suit le même régime que le texte visible : un exemple se dit exemple, et rien n'est promis au présent.
- **48.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7.md` B2, l. 79-81) La légende d'un film de démonstration dit exactement ce qui est réel, ce qui est redessiné et ce qui est inventé, et change quand le film change. *Raison :* « ce ne sont plus des captures »
- **49.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, réponse 7, l. 50-54 ; `REGLES_AGENTS.md` l. 103) Le titre de l'accueil ne porte aucune allégation d'existence (« L'IA qui s'adapte… » en était une). Retenu : « Votre façon de travailler d'abord. Le logiciel ensuite. »
- **50.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §1, l. 21-23) La légende d'un film montré sur la page d'un produit pas encore ouvert dit que ce film n'a pas été fait avec ce produit. *Raison :* « C'est cette phrase qui empêche de croire que Vlogyz a fait le film. » (l. 23)
- **51.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §1, l. 30) La phrase « NBHC n'est pas affilié à Anthropic » figure là où un film ou une page nomme Claude ou Anthropic, et seulement là.
- **52.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §2, l. 36 et 52) Ce qu'un outil pas construit fera s'écrit au futur. Ce qu'un film, une image ou son texte alternatif montre s'écrit au présent. Les phrases sur l'offre générale de NBHC restent au présent. *Raison :* « L'outil n'est pas construit »
- **53.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, réponse 2, l. 18) Un titre-légende qui décrit ce que montre une maquette reste au présent ou au participe, même pour un outil pas construit. *Raison :* « Ce sont des légendes d'images, qui décrivent ce que la maquette montre. »
- **54.** (09/12/2026, `PROMPT_CC_NBHC_SITE_7c.md`, réponse 3, l. 20-24) Ce qu'un outil pas construit ne fera pas s'écrit comme une intention (« est prévu pour »), pas comme une garantie (« rien ne sera »).
- **55.** (08/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §4, l. 64-76) « catalogue » / « catalog » n'apparaît dans aucun texte servi ni dans aucune image incrustée (« PARMI VOS CIRCUITS »), même quand il désigne le catalogue d'une entreprise d'exemple. *Raison :* « le mot est sorti du site au gate 89 »
- **56.** (08/12/2026 → 09/12/2026, `PROMPT_CC_NBHC_SITE_7b.md` §3, l. 62 ; `_7c.md` réponse 1, l. 16) Dans un décor généré, le professionnel peut apparaître au travail sans visage (mains, bras, buste). Jamais un client, même de dos.
- **57.** (07/12/2026, `PROMPT_CC_NBHC_SITE_6.md` §1, l. 11 ; §3.4, l. 79) Le pays de l'agence n'est ni écrit, ni dit, ni incrusté nulle part sur le site, films compris (parole et sous-titres).

**Règles qui ont échoué** (corrigées plusieurs fois, à vérifier en premier) : le temps de ce qui n’est pas construit (n° 4, 45, 52, 54) ; le pays de l’agence revenu par un film (57) ; « catalogue » (55) ; la mention d’IA (40) ; la fin des exemples par une validation (33, 46) ; « compréhensible tout de suite » (22, 32, 41, 45) ; le titre de l’accueil (29, 49) ; le début du film Devizly (22, 43) ; les zones vides, au téléphone aussi (13, 27) ; les personnes dans les films générés (56) ; le film de Vlogyz (16, 19, 20, 28).

---

**Défauts relevés, non canonisés** :
- l'anneau de focus or sur fond clair (2.30 à 2.68:1, sous 3:1) ;
- les tailles, graisses (700, 300) et espacements en ligne des pages non refaites ;
- le bouton de `Contact.tsx` (52 px, rayon 10) ;
- les classes mortes `.remplit`, `.feuille-guide`, `.table-doc`, `.bouton-discret`, `.chiffres` ;
- GSAP et Lenis installés sans emploi.

Le **surtitre** (`.surtitre`, `app/[locale]/page.tsx:64`) est un choix validé par le fondateur (passe 6). Il reste tel quel, une seule fois, au héros de l'accueil, et ne s'étend à aucune autre surface.

## 11. Ce que la passe 8 a changé (09/12/2026)

Mesuré dans le navigateur avant et après ; captures et relevés hors dépôt (`outil-stage\nbhc-da\site8-travail\captures\`).
- **Onglets métier de l'accueil, sous 900 px** : bande bord à bord dans la gouttière de 16 px du `.conteneur` (`margin: 0 -16px`, `padding: 2px 16px 4px`), au lieu de 20 px qui faisaient déborder la page de 4 px à 390 (`app/globals.css`, `.metiers-onglets`).
- **Bouton principal** : `padding: 10px 22px`, `line-height: 1.3`, `text-align: center` ; un libellé sur deux lignes à 390 (`/methode`) a de l'air et reste centré ; sur une ligne, la hauteur reste 48 px (`.bouton`).
- **Titres des pages non refaites** (FAQ, blog, article, CGU, CGV, mentions légales, politique de confidentialité) : graisse 700 → 560, celle des titres Fraunces (`.t-display`, `.t-titre`).
- **Libellés des schémas `AutomationFlow`** : 11,5 px → 0.8125rem (13 px), le plancher de la légende ; la classe `lg:text-[12.5px]`, sans effet, est retirée.
- **FAQ (`/faq`)** : boutons `type="button"`, `aria-expanded`, `aria-controls` ; réponses `id` et `aria-hidden` quand elles sont fermées ; chevron `aria-hidden`. La réponse glisse jusqu’à sa hauteur réelle (`grid-template-rows` 0fr → 1fr, 300 ms `var(--ease-out)`), au lieu d’un `max-height` plafonné à 500 px qui la faisait sauter à l’ouverture, marquait un temps mort à la fermeture et aurait coupé une réponse plus haute (614 px mesurés avec un texte agrandi). Chevron et survol 150 ms `ease-out`.
- **Blog** : bordure des cartes au survol en 150 ms `ease-out` ; liens dans le texte des articles soulignés (filet or, décalage 0.2em, comme `.lien-or`), au lieu d'une couleur seule.
- **Liens dans le texte des pages légales** (CGU, CGV, politique de confidentialité) : soulignés comme ceux des articles (axe `link-in-text-block`).
- **Bloc de preuve (`PreuveWorkflow`)** : groupe étiqueté (`role="group"`) au lieu d’une `section` ; deux blocs de même titre sur une page faisaient deux repères de même nom (axe `landmark-unique`, page artisan).
- **`/devizly`** : l'encadré « Pourquoi maintenant » est une `section` étiquetée, plus un `aside` imbriqué dans un autre repère.
