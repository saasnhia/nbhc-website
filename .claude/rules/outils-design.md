# Outils de design (installés le 09/12/2026)

CLAUDE.md et `C:\finpilote\outil-stage\nbhc-da\REGLES_AGENTS.md` passent avant ce fichier, et ce fichier passe avant tout skill. Un écart entre un skill et une décision du fondateur (G1 à G5, H1 à H13) se signale dans le rapport, avec une capture ; il ne se corrige pas sans GO.

## Ce qui est installé
- Dans `.claude/skills/`. Provenance, commits, licences et empreintes : `.claude/skills/SOURCES_SKILLS.md`.
- Emil Kowalski (emilkowalski/skills, 1251a9da) : emil-design-eng, animate, choreograph, review-animations, improve-animations, remove-animations, animation-performance, interrupt-ui, fix-layout-shift, break-ui, mobile-native, learn-taste, animation-vocabulary, find-animation-opportunities. Petits fichiers texte : ils peuvent se committer, comme ceux de d1a6a3e.
- impeccable (pbakaus/impeccable, 446a8aa6, moteur 0.1.35 dans `scripts/bin/windows-x64/`) et ses agents impeccable-finish-reviewer, impeccable-motion-reviewer, impeccable-documenter. Ses hooks ne sont pas installés.
- design-taste-frontend (Leonxlnx/taste-skill, 952435f6, version 2.5.1), sans son hook d'arrêt.
- impeccable, design-taste-frontend et les trois agents impeccable restent hors git (`.git/info/exclude`) : 25 Mo de binaire et 40 Mo de ressources.
- `eslint.config.mjs` ignore `.claude/skills/**` (sinon `npm run lint` lit les scripts des skills).
- MCP, installés par le fondateur : `playwright` (Edge sans fenêtre, profil en mémoire) et `figma`.
- `.claude/settings.json` coupe le réseau d'impeccable (ni tirage, ni mise à jour, ni données d'usage, ni proposition de compte).

## Le rôle de chaque outil ici
- impeccable : `audit`, `critique`, `polish`, `typeset`, `layout`, `adapt`, `harden`, `clarify`, `optimize`, `animate`, `document`, et `detect` après une modification visible. Accueil, pages métier, démonstrations : mode « Persuade ». Pages de contenu : mode « Read ».
- Emil : le mouvement (faut-il animer, durée, courbe, ordre, interruption) et la relecture des animations.
- design-taste-frontend : des références et un regard critique (« est-ce que ça fait gabarit ? »), jamais un générateur.
- Les skills déjà là (better-typography, core-web-vitals, find-skills, frontend-design) gardent leur rôle.

## Ce que les skills ne changent pas
- Sur `da/refonte-2026` : la direction D2 « Le document » de `C:\finpilote\outil-stage\nbhc-da\DA.md` (papier #FBFBFA, encre #16171A, or #C4973A, or-texte #7E5B1C), ses polices et ses jetons. La palette sombre de CLAUDE.md (#09090b) est celle de `master`, jusqu'au « GO fusion ». Aucun nouveau monde visuel, aucune police, couleur ni jeton inventé, aucun tirage (roll, deal, concept-seed).
- Le mouvement : CSS et `requestAnimationFrame` (`components/immersif/moteur.ts`) ; framer-motion, GSAP et Lenis sont sortis à la passe 9 et ne sont pas revenus (passe 10, R1 : GSAP et ScrollTrigger peuvent revenir si une scène en a besoin, raison écrite dans le rapport). Aucune autre bibliothèque. Le mouvement réduit est respecté partout.
- Les visuels : le régime Higgsfield et la signature C2PA, H9, H11, H12 et H13. Aucune photo de banque d'images, aucune icône ni police tirée d'un CDN, aucune mention d'IA dans les légendes.
- Le texte : la règle NBHC contre les allégations vaut aussi pour un texte proposé par un skill (`clarify`, `copy-lint.mjs`).
- Les « bans » d'impeccable (surtitre, numéros de section…) et les règles maison du taste skill (une section par écran, aucune légende…) ne retirent rien de ce que le fondateur a validé (légende de F4, titre de l'accueil choisi par les juges t3…).

## Interdit sans GO écrit
- impeccable : `live`, `generate`, `hooks on`, `pin`, `foundations`, `update`, `font-fetch`, la connexion à un compte, un nouveau monde par `shape`, `craft` ou new-work.
- taste skill : `gate.mjs --start`, `start.mjs`, `moments.mjs pick`, `assets/layout/deal.mjs`, `photos.mjs`, `icons.mjs`, la copie d'un fichier de `assets/` dans le site.
- fix-layout-shift : ni `npm i -D playwright-core`, ni ffmpeg. `shifts.cjs` ne se lance jamais depuis la racine du dépôt (il écrit dans `out/`).
- Figma : seulement sur un lien donné par le fondateur, en lecture. Offre Starter, siège View : 20 appels par mois, aucune écriture.

## Sessions sans le fondateur
Aucune question en cours de session : ni AskUserQuestion, ni page de décision d'impeccable, même quand impeccable demande une interview (`AUTONOMY_DIRECTIVE_CHECK`). C'est une décision du fondateur, pas un réglage par défaut. Déduire du brief (CLAUDE.md, REGLES_AGENTS.md, DESIGN.md, le prompt de la session) et écrire les questions dans le rapport.

## Voir le site après chaque changement (Playwright MCP)
1. `npm run dev`, puis `http://localhost:PORT`, jamais `127.0.0.1` (CLAUDE.md, « Serveur de dev »). Pour une mesure : `npm run build`, port libéré, `next start`.
2. 1440 × 900, puis 390 × 844 (`browser_resize`), en `/fr` et en `/en` : capture de la zone changée, et de la page entière une fois par session.
3. `browser_console_messages` : aucune erreur ni avertissement nouveau. `browser_network_requests` : aucune requête en erreur.
4. `browser_emulate_media` en mouvement réduit : l'état final s'affiche d'emblée.
5. `browser_snapshot` : titres, libellés, ordre au clavier. Un texte se mesure par `innerText`, jamais par le HTML.
- Jamais de nom de fichier dans `browser_take_screenshot` : sans nom, la capture va dans `C:\finpilote\outil-stage\captures-cc\`, hors du dépôt.
- Un changement se fait relire par un agent qui ne l'a pas fait (juge-aveugle, impeccable-finish-reviewer, impeccable-motion-reviewer, juges t3).
