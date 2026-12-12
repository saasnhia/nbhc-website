# NBHC — contexte projet

**Ce fichier existe parce que `nbhc-website` n'en avait pas et héritait de celui
de Worthifast**, dont la palette émeraude a contaminé un juge aveugle et dont
deux règles étaient fausses ici. Ce qui suit vaut pour **ce dépôt et lui seul**.

---

## Palette — la vraie

**Sur la branche `da/refonte-2026`** (décision du fondateur du 10/12/2026) : la
direction D2 « Le document » de `C:\finpilote\outil-stage\nbhc-da\DA.md` fait
foi : papier **#FBFBFA**, encre **#16171A**, or **#C4973A**, or-texte **#7E5B1C**.
C'est aussi ce que dit `.claude/rules/outils-design.md`.

**La palette sombre ci-dessous est celle de `master`**, jusqu'au « GO fusion » :

- Fond : **#09090b** · Or : **#C4973A** · Or clair : `--gold-light`
- Texte atténué : **#8C8880**

**Ce n'est pas la palette de Worthifast (#22D3A5 / #0F172A).** Ne jamais prendre
celle du fichier parent comme référence pour ce dépôt.

## Architecture

`app/[locale]/` (App Router, pas de `src/`) · `components/` · `content/` ·
`messages/fr.json` et `en.json` · `public/`
Le dossier `[locale]` contient des **crochets littéraux** : les motifs shell les
interprètent comme une classe de caractères. Utiliser `Glob`, `Grep`, ou
`GIT_LITERAL_PATHSPECS=1` avec git.

## La règle NBHC, non négociable

### L'HÉBERGEMENT EST **SUSPENDU**, PAS ACQUIS

« n8n en Allemagne, Mistral en UE » est **un fait sur des fournisseurs, pas une
règle de projet** — et **rien dans ce chantier ne l'établit.** Une version
antérieure de ce fichier l'écrivait « fait vérifiable, pas une promesse » :
**vérifiable n'est pas vérifié**, et cette phrase reproduisait exactement la
faute qu'elle prétendait corriger — le fichier parent marque la même
information **suspendue**, ce qui faisait deux statuts contradictoires sur le
même fournisseur, dans deux fichiers qui gouvernent ce qui s'écrit sur les pages.

**Tant que ce n'est pas établi sur DEUX SOURCES, dont une de l'éditeur et
portant sur l'offre RÉELLEMENT utilisée — pas sur l'offre entreprise — la
phrase ne s'écrit ni ici, ni sur une page.** Ce qui est déjà publié est relevé
dans `nbhc-broll/RELEVE_HEBERGEMENT_PUBLIE.md` et traité en phase B.

### Le reste de la règle, lui, est acquis

**Jamais** « données en France ». **Jamais** « on anonymise avant tout traitement
LLM ». **Jamais** « traitement sécurisé » ni aucune allégation de conformité.
Ces formulations ont été retirées d'une vidéo, d'une source Remotion, d'une
capture de référence et de dix pages — **et elles sont revenues trois fois
depuis un fichier de contexte.** Voir le §7 de `nbhc-broll/PIEGES_D_INSTRUMENT.md`.

**En anglais, la même règle** (décision du fondateur du 10/12/2026) : jamais
« data in France », « hosted in » ; jamais « anonymised » / « anonymized » ;
jamais « secure processing », ni « secure » quand il qualifie le traitement ;
jamais « compliant », « GDPR-compliant », « compliance » ; et, pour les
allégations d'existence, jamais « turnkey », « off-the-shelf », « catalog » /
« catalogue », « standardised » / « standardized », « already built ». Ces termes
entrent dans la recherche dans le diff faite avant chaque push (H8, H9).

**Aucun chiffre non vérifiable sur une page publique.** Un chiffre porte sa
source ou il ne s'écrit pas.

**L'invitation à déposer un avis public ne dépend JAMAIS de la note recueillie
en amont — on invite tout le monde, ou personne.** Arbitrage client du
19/08/2026, il vise **le produit**, pas seulement la page. Reste : mesurer la
satisfaction et **alerter sur une note basse** pour un rappel personnel. Sort :
envoyer le lien vers la fiche publique aux uns et pas aux autres. Le tri n'est
pas établi comme illicite ; il sort parce que le risque dépasse le gain, et
parce que corriger la page en gardant la pratique reviendrait à **cacher une
allégation au lieu de la retirer**. Voir `nbhc-broll/REGLE_AVIS_EN_LIGNE.md`.

**Une allégation d'existence est une allégation, même discrète** : « catalogue »,
« standardisée », « déjà construit », « clé en main » sont sorties du site au
gate 89 (leurs équivalents anglais, plus haut, aussi).

## Serveur de dev — y accéder par `localhost`, jamais par `127.0.0.1`

Next 16 bloque l'accès *cross-origin* à ses ressources de développement.
`localhost` est autorisé, **`127.0.0.1` ne l'est pas**. Conséquence mesurée : le
WebSocket HMR reçoit une réponse non-HTTP (Chrome `ERR_INVALID_HTTP_RESPONSE`,
Node `Parse Error: Expected HTTP/`) et **l'application ne s'hydrate pas du
tout** — préchargeur figé, ni Lenis, ni curseur, aucun effet React. Seul le
journal du serveur le dit : *« Blocked cross-origin request to Next.js dev
resource /_next/webpack-hmr from "127.0.0.1" »*.

- Ouvrir `http://localhost:PORT`. Sondes Playwright : `NBHC_BASE=http://localhost:PORT`.
- Alternative non appliquée : `allowedDevOrigins: ['127.0.0.1']` dans `next.config.ts`.
- Trois causes écartées **par mesure** : ce n'est pas le bundler (webpack et
  Turbopack échouent identiquement), ce n'est pas ce dépôt (une app Next 16.2.1
  vide échoue aussi), et ce n'est **pas** un `npm run build` lancé pendant un
  `next dev`.
- `next start` n'est pas concerné.

## Mesurer avant d'affirmer

**Les pièges déjà payés sont écrits** : `C:\finpilote\nbhc-broll\PIEGES_D_INSTRUMENT.md`.
Les lire avant d'écrire un instrument. Les trois qui coûtent le plus souvent :

- **`innerText`, jamais le HTML** — next-intl embarque tout le catalogue de
  messages dans la charge RSC de chaque page ;
- **libérer le port** avant toute mesure sur `next start` ;
- **parser l'AST, jamais le texte** pour inventorier des blocs.

Instruments dans `C:\finpilote\nbhc-broll\airbnb-demo\`. Le comptage des blocs
passe par `inventaire_blocs_ast.js`, qui **calcule** son total depuis
`journal-verdicts.json` — **aucun chiffre ne s'écrit à la main**.

## Skills

Skills : ce fichier passe avant tout skill. En cas de conflit, applique ce fichier
et signale-le. Un skill s'installe au niveau du projet, après lecture de tous ses
fichiers, jamais au niveau global.

## Ce qui ne bouge pas sans GO

**`master` ne bouge pas sans GO explicite du client.** Push sur branche, URL à
chaque fois. **Pathspec explicite, jamais `git add -A`.**
**Rien en production n8n sans GO.**
**Un agent ne juge jamais son propre travail.**

## Décisions du fondateur du 03/12/2026 (chantier DA, branche `da/refonte-2026`)

Elles complètent ce fichier ; le détail est dans `C:\finpilote\outil-stage\nbhc-da\REGLES_AGENTS.md`.

- **G1 (03/12/2026) — le guide entre sur nbhc.fr** (page FR/EN ; **sa section d'accueil est retirée par H1**), à la place d'internbullet. Il garde les règles de son propre `CLAUDE.md` : **son nom est InternBulletAI** (décision du fondateur du 09/12/2026 ; jamais « Nom à choisir » en public ; pas de lien vers le guide tant qu'il n'est pas public) ; « Claude » seulement pour décrire, avec « Guide indépendant, sans lien avec Anthropic » ; « en préparation », **ni prix ni lien d'achat** ; chiffres seulement depuis `GUIDE_METHODE.md`, ceux de la première recherche présentés comme tels ; le stage jamais attribué à Claude Code, aucun taux ; **aucun visage**, ni nom, ni ville, ni pays du narrateur ; visuels = captures existantes du guide (jeu fictif Camille Exemple, Léa Martin).
- **G2 (03/12/2026) — images générées (Higgsfield) pour l'ambiance seulement** : fonds, textures, mouvement abstrait. **Jamais** une interface, un document, du texte, un chiffre, une personne, un visage, un client, un logo, un lieu identifiable, ni un « résultat » ; jamais présentées comme une capture.
- **G3 (03/12/2026) — effet « waouh » permis** (héros, récit au scroll, 3D) **dans les budgets** : Lighthouse mobile perf ≥ 95, a11y et BP 100, CLS 0 ; vidéos ≤ 2 Mo ; mouvement réduit = version fixe complète. Ce qui ne tient pas sur téléphone reste sur ordinateur.
- **G4 (03/12/2026) — plan 3D** : le vrai PDF Devizly rendu à 4x comme texture, **jamais redessiné ni généré**. Plan : `outil-stage\nbhc-da\PIPELINE_3D.md`.
- **G5 (03/12/2026) — l'état des produits ne change pas** : Devizly ouvert (aucun prix ici), Vlogyz en liste d'attente, Worthifast sans trace, le projet de l'agence au futur et inventé. **Aucun client livré n'est affirmé ni cité** (H9 : le dépôt est public).

## Décisions du 03/12/2026, après-midi (H1 à H9, branche `da/refonte-2026`)

Détail et raisonnement : `C:\finpilote\outil-stage\nbhc-da\REGLES_AGENTS.md`.

- **H1 (03/12/2026) — le guide à sa juste place.** Il sort de l'accueil et de la nav du haut (celle des entreprises). Il reste au pied de page (« Le guide, pour les étudiants (en préparation) »), sur sa page `/guide`, dans le plan du site et `llms.txt`. La page dit son public en première ligne, et une seule phrase dit pourquoi elle est ici (NBHC l'édite ; l'outil prépare, vous relisez et vous décidez). **L'origine de la méthode et ses chiffres ne s'écrivent pas sur nbhc.fr** : ils restent sur le site du guide.
- **H2 (03/12/2026) — images générées servies seulement avec leur provenance** : manifeste C2PA qui déclare l'original Higgsfield comme ingrédient, vérifié sur le fichier servi ; ordinateur seulement ; jamais en `<img>`. Sinon, rien de généré n'est servi.
- **H3 (03/12/2026) — le volume se voit** : lumière, ombre de contact, épaisseur (`components/da/volume.ts`) ; aucune étape collante ne garde un demi-écran vide plus d'une hauteur d'écran à 1440.
- **H4 (03/12/2026) — le projet de l'agence en volume**, sur les captures du banc aux données inventées, relu par le contrôle des 70 motifs avant commit ; G5 inchangé pour l'agence.
- **H5 à H7** : un défaut d'un film se corrige à sa source, pas dans le site ; les médias de démo reviennent à `HEAD` quand leurs empreintes égalent celles de leur origine ; Vlogyz inchangé, rien de préparé pour `pivot/guide-ia`.
- **H8, H9** : juges et expert t3 contre la production ; avant tout push, liste des fichiers et recherche dans le diff (agence, « Nom à choisir », données personnelles, prospects, `.env`).

## Décision du 06/12/2026, réécrite le 07/12/2026 (passes 4 et 5, branche `da/refonte-2026`)

- **H10 (06/12/2026, réécrite le 07/12/2026, complétée le 09/12/2026) — le film de Vlogyz (F4) est la vidéo d'introduction d'InternBulletAI, le guide pour les étudiants, en version site**, à la demande écrite du fondateur du 07/12/2026 (fichiers et contrôles : `outil-stage\nbhc-da\vlogyz-intro\LISEZMOI.md`). On y voit et on y entend le fondateur, face caméra, dans une rue de Tokyo : il n'est pas détouré, parce que le film n'est pas tourné chez lui ; jamais sur le fond de sa pièce. Des passants et un agent de sécurité sont dans l'image ; aucun n'est le sujet d'un plan. Conséquence, à garder écrite : les mentions légales de nbhc.fr le nomment, le pied de page renvoie au guide, et le film parle du guide (ses chiffres, sa méthode, ses modules) ; le lien entre nbhc.fr et le guide est assumé pour ce film. **L'anonymat du narrateur posé par H1 ne tient plus pour ce film** (ni « aucun visage » de G1 et H7, pour ce film seulement). Le film porte « EXEMPLE DE MONTAGE » d'un bout à l'autre, en 16:9 seulement. Le son ne part que sur un geste : le bouton texte de sa légende HTML, « Écouter avec le son » / « Couper le son » (H13) ; la lecture automatique reste muette. La légende nomme le guide (InternBulletAI, en préparation, sans lien tant qu'il n'est pas public : décision du fondateur du 09/12/2026), dit que Vlogyz n'est pas encore ouvert et que le film a été monté sans lui ; aucune mention d'IA (demande écrite du fondateur du 08/12/2026, 6 h 05) ; jamais écrit qu'il est fait par Vlogyz ou par son moteur. **La mise en ligne attend le « GO fusion » du fondateur, qui vaut confirmation.**

## Décisions du 07/12/2026 (passe 6, branche `da/refonte-2026`)

- **H11 (07/12/2026) — le héros de l'accueil porte un film généré par Higgsfield (F6)**, à la demande écrite du fondateur du 07/12/2026 à 12 h 23 (fichiers : `outil-stage\nbhc-da\hero-v6\LISEZMOI.md`). Il reste dans le cadre de G2 : abstrait (une pièce dorée et un bloc blanc), sans interface, sans texte, sans chiffre, sans personne, sans logo et sans lieu. **Aucune mention d'IA dans les légendes ni dans les films (demande écrite du fondateur du 08/12/2026) ; la provenance C2PA reste dans les fichiers (H2).** La clause de H2 qui retire tout contenu généré si l'expert ou trois juges t3 le trouvent décoratif ne s'applique pas à F6, puisque le fondateur l'a demandé : l'avis des juges est rapporté. F1, la démo Devizly, quitte le héros de l'accueil ; il reste sur `/devizly` et dans `VisuelDemo`.
- **H12 (07/12/2026) — les démonstrations par métier (`exemple-*`)**, à la demande écrite du fondateur du 07/12/2026 à 14 h 11 (fichiers : `outil-stage\nbhc-da\metiers-v6\LISEZMOI.md` ; films v7 du 08/12/2026 : `outil-stage\nbhc-da\site7\LISEZMOI.md` ; salon de coiffure refait le 08/12/2026 : `outil-stage\nbhc-da\site7b\LISEZMOI.md`). **Le décor** : généré par Higgsfield, un lieu du métier, sans personne reconnaissable : le professionnel peut apparaître au travail, sans visage (mains, bras, buste) ; jamais un client (films v7, précision validée par le fondateur le 08/12/2026, élargie au buste le 09/12/2026) ; sans texte, sans chiffre, sans logo, sans lieu identifiable ; jamais présenté comme réel. **Le panneau** : par-dessus, mis en page, pas généré : un exemple en trois étapes, puis la validation par la personne. **Ce qui le dit** : dans l'image, « Exemple · <métier> » ; la légende HTML dit que c'est un exemple sur des données inventées. **Aucune mention d'IA dans les légendes ni dans les films (demande écrite du fondateur du 08/12/2026) ; la provenance C2PA reste dans les fichiers (H2).** **Le texte incrusté** est une exception à la règle de `Film.tsx`, comme F4 : les étapes sont le sujet du film ; le même texte est dans la description lue par les lecteurs d'écran et, sur les pages métier, en liste HTML. **Les textes** suivent le régime anti-allégation : un exemple, sans client, sans chiffre, sans durée gagnée, sans promesse. **Provenance** C2PA comme H2 ; la clause de H2 sur les juges ne retire pas ces films (demandés par le fondateur) ; l'avis des juges est rapporté. **Sur les pages métier**, ils remplacent les scènes 3D (`SceneSecteur`) et les maquettes d'interface (`ChatMockup`, `CallBookingMockup`, `DocMockup`, `StockTableMockup`, `ChecklistMockup`) ; les blocs de preuve (gate 89) et les schémas `AutomationFlow` restent.

## Décision du 08/12/2026 (passe 7, branche `da/refonte-2026`)

- **H13 (08/12/2026) — pas de lecteur visible, lecture automatique partout**, à la demande écrite du fondateur du 08/12/2026 à 6 h 05. **Aucun bouton dessiné** sur ni sous un film (ni « Pause », ni « Lire », ni « Activer le son »). **Tous les films se jouent seuls**, muets, en boucle, dans la page, y compris en mouvement réduit (`prefers-reduced-motion: reduce`) et avec l'économiseur de données. Le chargement reste tardif (l'affiche d'abord, la source à l'approche, arrêt hors écran). **La pause reste, invisible** (WCAG 2.2.2) : un clic ou un toucher sur le film le met en pause ou le relance ; au clavier, un bouton transparent couvre le film, visible seulement au focus clavier. **Le son de F4** passe par un bouton texte dans sa légende HTML, sous le film : « Écouter avec le son » / « Couper le son ». Détail : commentaire d'en-tête de `components/da/Film.tsx`.

## Décision du 10/12/2026 (passe 9, branche `da/refonte-2026`)

- **H14 (10/12/2026) — sur ordinateur, le héros de l'accueil suit le défilement (film F6d)**, à la demande écrite du fondateur du 10/12/2026 à 0 h 26, heure de Tokyo (fichiers : `outil-stage\nbhc-da\hero-v9\LISEZMOI.md`). **Où :** sur ordinateur (900 px et plus), quand le mouvement est permis. **Ce qui se passe :** le héros reste en place le temps d'une hauteur d'écran de défilement ; le film F6d avance avec le défilement, sans lecteur ni bouton ; le défilement de la page n'est ni lissé ni détourné. **Les exceptions écrites :** à `DA.md` §6 (c'est le second moment de l'accueil) ; à H13, pour ce seul film (il ne se joue pas seul). **En mouvement réduit :** F6, comme aujourd'hui. **Au téléphone (moins de 900 px) :** l'affiche de F6, sans vidéo (réponse du 10/12/2026 à la question 7 de la passe 7c). **G2, H2 et G3 s'appliquent :** abstrait (aucun texte, chiffre, personne, logo ni écran) ; C2PA ; 2 Mo au plus, signé.

## Décisions du 10/12/2026 (passe 10, branche `da/refonte-2026`)

- **R1 (10/12/2026) : la refonte immersive**, à la demande écrite du fondateur du 10/12/2026 à 7 h 31 (heure de Paris) : « je donne toutes les autorisations pour faire tous les changements tant qu'ils vont dans la direction que je t'ai dit ». La direction : `outil-stage\nbhc-da\DIRECTION_IMMERSIVE_NBHC.md`.
  - **Sont levées, pour ce qui sert cette direction :** `DA.md` §6 (un seul moment par page, et GSAP seulement si le CSS ne suffit pas) ; H13 pour les films pilotés par le défilement ; H14 (F6d est remplacé par « L'atelier », et le trajet F7 ne garde que son emboîtement) ; G3, 2 Mo par vidéo, pour les films de l'ordinateur chargés après le LCP ; aucun média ajouté ou retiré dans `public/` ; aucune dépendance ajoutée (GSAP et ScrollTrigger reviennent si la scène en a besoin ; rien d'autre, sans raison écrite dans le rapport).
  - **Restent :** G2, amendée (ci-dessous), G4, G5, H2 et H9 ; les règles d'allégation, en français et en anglais ; WCAG AA et la version fixe complète en mouvement réduit ; Lighthouse au téléphone : 95 au moins ; CLS : 0 ; `master`, la production et le « GO fusion ».
- **G2 (amendée le 10/12/2026, films v11)**, à la demande écrite du fondateur du 10/12/2026 à 9 h 33 (heure de Paris) : Higgsfield pour l'ambiance et le décor : un lieu qu'on ne peut pas reconnaître, des objets sans marque, un ordinateur dont l'écran est blanc uni. Higgsfield ne génère jamais une interface, un document, un texte, un chiffre, une personne, un client, un logo ni un lieu reconnaissable. Ce qu'on voit sur l'écran d'un film est toujours un vrai écran (F5, F1, une capture réelle), incrusté après coup, et la légende le dit.

## Décisions du 10/12/2026, soir (passe 11, branche `da/refonte-2026`)

À la demande écrite du fondateur du 10/12/2026 à 17 h 11 (heure de Paris), et ses réponses du même jour (`outil-stage\nbhc-da\PROMPT_CC_NBHC_SITE_11.md`, §1).

- **R2 (10/12/2026) : le prix, sur mesure, expliqué.** Aucun chiffre. Un bloc visible de l'accueil (« Combien ça coûte ? ») dit de quoi dépend le prix (ce que l'outil doit faire, le nombre de personnes qui s'en servent, les logiciels et les données à relier, ce qui existe déjà), quand il est écrit (avant de commencer, avec le périmètre, validé avant la construction) et ce qui est gratuit (le premier échange de 30 minutes en visio). Le même bloc est sur `/sur-mesure` et `/methode` ; la FAQ dit la même chose.
- **R3 (10/12/2026) : « Anonyme partout ».** Aucun visage, aucun nom, aucune voix reconnaissable du fondateur dans le site, hors des mentions légales que la loi impose. Le site ne nomme plus le guide et n'y renvoie plus : le guide est anonyme, et le relier à NBHC le relie au nom du fondateur.
  - **Sortent :** F4 partout (accueil, `/vlogyz`) ; la page `/guide` (elle répond 410) ; le lien du pied de page vers le guide ; toute mention d'InternBulletAI, du guide ou du stage du fondateur, en français comme en anglais ; leurs entrées du plan du site et de `llms.txt`.
  - **H1 redevient sans exception.** H10 ne s'applique plus : F4 n'est servi nulle part.
- **R4 (10/12/2026) : F7, la pièce dorée, quitte l'accueil.** Le projet en cours, dit en clair (sa frise, ses quatre états), prend sa place. Les fichiers F7 restent dans `public/da`, sans référence.
- **Réponses aux questions de la passe 10 :** pas de numéro de téléphone (la visio reste l'offre ; un rendez-vous par téléphone ne s'écrit que quand Calendly le propose) ; le salon de coiffure entre dans les onglets de l'accueil (sept métiers, le garage ouvert d'office) ; les films verticaux des métiers sont refaits à la source (ils commencent sur leur état plein) ; « PAYEE » et « signe electroniquement » se corrigent dans le dépôt de Devizly, et d'ici là le site ne montre plus ces fragments ; une question de plus dans la FAQ sur les données, sans rien affirmer sur l'hébergement ; en mode fixe sur ordinateur, les affiches des paliers en `<img>` sont acceptées ; le site du guide a sa propre session, hors de ce dépôt.

## Décision du 12/12/2026 (passe 12, branche `da/rendu-3d-2026`)

- **R5 (12/12/2026) : plus rien de généré sur nbhc.fr ; des rendus 3D faits en code, qui expliquent**, à la demande écrite du fondateur du 12/12/2026 à 9 h 22 (heure de Paris) : « pour le site NBHC je trouve que les vidéo font trop AI slop et donc decridibilise un peu la boîte , changer ça pour des rendu 3D expliquant bien simple et compréhensible directement pour que ce soit plus clean , premium et professionnel et cohérent le toit toujours à la place d'un client potentiel , change même les animation au scroll s'il faut selon ce qui serait le mieux du point de vue d'un client potentiel , et pareil pour le guide go » (« le toit » : « le tout » ; le guide a sa propre session, hors de ce dépôt).
  - **Sortent** du site et de `public/` (`git rm`, chemins explicites) : tout fichier dont la chaîne, dans `outil-stage\nbhc-da\higgsfield\REGISTRE.md` ou dans son manifeste C2PA, contient Higgsfield ou Kling (« L'atelier », les 88 `exemple-*`, F7) ; et toute référence à eux : code, CSS, messages, plan du site, `llms.txt`.
  - **À leur place, de la 3D faite en code, dans la page :** CSS 3D (`perspective`, `preserve-3d`), le moteur de volume (`components/da/volume.ts`) et `components/immersif/moteur.ts` pour le défilement ; le texte est du HTML, toujours ; un écran est une maquette redessinée en HTML (F5) ou une vraie capture (F1, le PDF de Devizly) ; les objets (feuilles, cartes, un écran ou un téléphone sans marque) sont dessinés ici, en CSS ou en SVG ; aucun moteur 3D dans la page (ni WebGL, ni three.js), aucun film de rendu, aucune nouvelle dépendance. GSAP et ScrollTrigger seulement si une scène en a besoin, raison écrite (R1).
  - **Higgsfield ne sert plus nbhc.fr.** G2 (amendée), H2, H11, H14, et H12 pour son décor, n'ont plus d'objet : ils restent écrits pour l'histoire. Une image ou un film générés ne reviennent sur le site que par une nouvelle décision écrite du fondateur.
  - **H12 garde ses règles de texte** pour les exemples des métiers : un exemple, sans client, sans chiffre, sans durée gagnée, sans promesse ; « Exemple · <métier> » sur la scène ; la légende HTML dit que les données sont inventées.
  - **Restent :** G4 et G5 ; H3 (le volume se voit ; aucune étape collante ne garde un demi-écran vide plus d'une hauteur d'écran, à 1440) ; H4 et H9 (l'agence n'est jamais identifiable, et le contrôle des 70 motifs passe sur tout texte de son exemple avant commit) ; H13 pour les films qui restent (F1, F5) ; R2, R3, R4 ; les règles d'allégation, en français et en anglais, et zéro chiffre inventé ; WCAG AA et la version fixe complète en mouvement réduit ; Lighthouse au téléphone : 95 au moins ; CLS : 0 ; `master` ne bouge pas sans le « GO fusion » ; rien en production n8n ; un agent ne juge jamais son propre travail.
