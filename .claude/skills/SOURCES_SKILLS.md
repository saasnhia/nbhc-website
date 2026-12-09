# Provenance des skills de design installés le 09/12/2026

Installés par Claude (session claude.ai du fondateur), à la demande écrite du fondateur du 09/12/2026 à 14 h 50 : « le skill de design d'Emil Kowalski », « le skill d'impeccable », « la compétence Taste Skill ». Même arbre dans `C:\finpilote\guide\.claude\` et `C:\finpilote\finpilote\nbhc-website\.claude\`. Manifeste complet (empreinte SHA-256 de chaque fichier) : `C:\finpilote\outil-stage\design-skills\MANIFESTE_SHA256.txt`.

## Sources

| Skill | Dépôt | Commit | Licence | Fichiers | SKILL.md (SHA-256, 12 premiers) |
|---|---|---|---|---|---|
| emil-design-eng | github.com/emilkowalski/skills | 1251a9da920a3bb161f5210fa812c0d5e3405712 | MIT | 2 | cdbfe467e6c9 |
| animate | idem | idem | MIT | 3 | 4ce49ea635ec |
| choreograph | idem | idem | MIT | 3 | 0a6802bb2fd5 |
| review-animations | idem | idem | MIT | 3 | 9ceb5072ce5d |
| improve-animations | idem | idem | MIT | 4 | 632be90e0426 |
| remove-animations | idem | idem | MIT | 2 | 228d98a3d056 |
| animation-performance | idem | idem | MIT | 2 | 6481e7a611b5 |
| interrupt-ui | idem | idem | MIT | 2 | bc11d2c366eb |
| fix-layout-shift | idem | idem | MIT | 4 | 939dfd9f3e2d |
| break-ui | idem | idem | MIT | 3 | fb126d176f3b |
| mobile-native | idem | idem | MIT | 2 | 705e267bc47e |
| learn-taste | idem | idem | MIT | 2 | d624b8cd475e |
| animation-vocabulary | idem | idem | MIT | 2 | 42df33f15834 |
| find-animation-opportunities | idem | idem | MIT | 2 | 331479e0d867 |
| impeccable | github.com/pbakaus/impeccable (dossier `plugin/skills/impeccable`) | 446a8aa66ce04ca9cfc5290c8b6352507cb57942 (skill 4.13.1, moteur 0.1.35) | Apache 2.0 (LICENSE et NOTICE.md joints) | 66 | 0642b66d4ccc |
| design-taste-frontend | github.com/Leonxlnx/taste-skill (dossier `skills/taste-skill`) | 952435f63acece7d2fcb4b4d3c1786c1c43603e0 (tasteskill 2.5.1) | MIT | 1 632 | e8325213eede (modifié, voir plus bas) |

Agents (dans `.claude/agents/`, même commit d'impeccable, `plugin/agents/`) : impeccable-finish-reviewer (2ac34bc0806f), impeccable-motion-reviewer (4f64705713e7), impeccable-documenter (7ee1d7ca89bf).

Déjà présents et identiques à ce commit (aux fins de ligne près), gardés tels quels : choreograph, mobile-native et review-animations dans le guide ; animate dans nbhc-website.

## Ce qui a été changé par rapport aux sources
- **design-taste-frontend/SKILL.md** : le bloc `hooks:` de l'en-tête est retiré (6 lignes). Il lançait `node scripts/gate.mjs --hook claude` à chaque arrêt de session pour imposer les règles maison du skill. Le reste du fichier est identique. Original : SHA-256 0c7a5852a5217be7…, gardé dans `C:\finpilote\outil-stage\design-skills\originaux\`.
- **impeccable/scripts/bin/windows-x64/impeccable.exe** : ajouté. C'est le moteur 0.1.35 publié par le projet (github.com/pbakaus/impeccable/releases/download/engine-v0.1.35/impeccable-windows-x64.exe), SHA-256 e1c43dcb3affab0c6a06e37ecdba4a81f10f05b904ae918164636542901e1bd8, identique à la ligne `0.1.35 impeccable-windows-x64.exe` de `scripts/engine-checksums.txt` au commit ci-dessus. Posé à côté du lanceur, il évite le téléchargement au premier lancement dans `%USERPROFILE%\.impeccable\`.
- **LICENSE** ajouté dans chaque dossier d'Emil et du taste skill ; LICENSE et NOTICE.md dans celui d'impeccable.

## Ce qui n'est pas installé, et pourquoi
- Les hooks du plugin impeccable (`plugin/hooks/hooks.json` : SessionStart, PostToolUse sur Edit et Write, Stop) : aucun hook tiers ne s'exécute tout seul.
- Les agents impeccable-asset-producer (il régénère des images, donc des crédits Higgsfield sans estimation) et impeccable-manual-edit-applier (mode `live` seulement).
- Chez Emil : animate-expo, write-swift, ask-sonner (React Native, Swift, une bibliothèque absente), gestures, prototype, pick-ui-library (ajout de bibliothèques ou de code de maquette dans l'application), apple-design (une autre direction que celles des deux sites), ask-emil (aiguillage vers des skills non installés).

## Ce qui a été vérifié avant l'installation
- Lus en entier : tous les SKILL.md, les 5 agents d'impeccable, `reference/craft-floor.md`, `scripts/impeccable` (lanceur), l'en-tête et le mode hook de `gate.mjs`, `shifts.cjs`.
- Passés au crible, fichier par fichier (adresses réseau, `fetch`, processus lancés, installations, suppressions) : tous les scripts, les références et les ressources des trois dépôts ; le code source du moteur d'impeccable (`crates/`).
- Réseau d'impeccable : le « tirage » (api.impeccable.style, `/api/roll`) et la vérification de mise à jour sont coupés par `IMPECCABLE_OFFLINE=1` ; les données d'usage par `IMPECCABLE_NO_TELEMETRY=1` ; la proposition de compte par `IMPECCABLE_NO_SIGN_IN_OFFER=1`. Les envois (DESIGN.md, critiques, captures) n'existent qu'avec un compte connecté et un interrupteur ouvert, fermé par défaut. Essai fait avec le même moteur (version Linux, empreinte vérifiée) : `impeccable context` sort sans réseau, n'écrit rien dans le dossier personnel ni dans le projet.
- Taste skill : `photos.mjs` (Unsplash, Picsum, Wikimedia), `icons.mjs` (jsDelivr) et les références à Google Fonts dans `assets/` restent sur le disque, mais leur usage est interdit par `.claude/rules/outils-design.md`.
- Emil : `fix-layout-shift/scripts/shifts.cjs` écrit dans `<dossier courant>/out/layout-shift/` et vide ce sous-dossier avant chaque passage ; il demande `playwright-core`, que ni le guide ni nbhc-website n'ont.

## Réglages posés
- Guide : `.claude/settings.local.json` (nouveau, hors git). nbhc-website : `.claude/settings.json` (non suivi), sauvegarde de l'original dans `C:\finpilote\outil-stage\design-skills\sauvegardes\`.
- Variables : `IMPECCABLE_OFFLINE`, `IMPECCABLE_NO_TELEMETRY`, `IMPECCABLE_NO_SIGN_IN_OFFER` à `1`.
- Permissions : outils `mcp__playwright` permis, sauf `browser_run_code_unsafe`, `browser_file_upload` et `browser_drop` (refusés) ; Figma en lecture seule (`get_design_context`, `get_screenshot`, `get_metadata`, `get_variable_defs`, `whoami`).
- Règles d'usage : `.claude/rules/outils-design.md`, chargé à chaque session.

## Retirer
Supprimer les dossiers listés plus haut dans `.claude/skills/`, les trois agents `impeccable-*.md`, `.claude/rules/outils-design.md`, et remettre le fichier de réglages depuis la sauvegarde.
