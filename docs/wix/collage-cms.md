# Collage CMS — guide ordonné pour le pilote (X02, voie collage manuelle)

Date : 1er janvier 2027. Rôle : le pilote exécute dans Wix Studio (mode CMS) ; la session ne peut ni écrire ni relire via l'API (connecteur visiteur, 403 prouvé — `VALIDATION.md`) et reprend après pour la recette.

Sources, à reprendre telles quelles : `docs/wix/collections.csv` (définition des collections), `docs/wix/chapitres.csv` (97 lignes), `docs/wix/questions.csv` (970 lignes), `docs/wix/volumes.csv` (11 parcours). Données déjà équilibrées (X06) et intitulés sourcés (X07).

## 1. Créer les trois collections (dans cet ordre)

Créer d'abord `parcours`, puis `chapitres`, puis `questions` — le champ « Référence parcours » de `chapitres` pointe la collection `parcours`.

| Collection | Champs (dans l'ordre) | Permissions conseillées |
| --- | --- | --- |
| `parcours` | `id_parcours` (Texte), `nom` (Texte), `code_court` (Texte), `ordre` (Nombre), `nb_chapitres` (Nombre), `nb_questions` (Nombre) | Lecture : tout le monde · Écriture : admin |
| `chapitres` | `id_chapitre` (Texte), `parcours` (Référence → `parcours`), `numero` (Nombre), `libelle` (Texte), `nb_questions` (Nombre) | Lecture : tout le monde · Écriture : admin |
| `questions` | `id_question` (Texte), `parcours` (Référence → `parcours`), `chapitre` (Référence → `chapitres`), `enonce` (Texte), `option_a`…`option_d` (Texte ×4), `index_correct` (Nombre), `regle` (Texte) | **Lecture : admin seulement** · Écriture : admin |

- Permissions = conseil enregistré (accès minimal) ; arbitrage final à la création. `id_parcours`/`id_chapitre`/`id_question` servent de clés d'écriture idempotente (préfixer l'ID d'item si Wix le demande : `bts-cejm`, `bts-cejm-ch01`, `bts-cejm-ch01-01`…).
- La collection `questions` contient `index_correct` (la bonne réponse) et `regle` (la correction) : elle ne doit **pas** être lisible par un visiteur — c'est la règle pédagogique du projet (la correction ne se voit qu'après réponse, dans le QCM interactif qui embarque la banque côté client).
- Interdits : aucune collection de progression, de score, de nom d'élève ou de classe ; aucune modification des collections existantes du site.

## 2. Remplir `parcours` — 3 lignes (`volumes.csv`)

`bts-cejm` / « BTS CEJM » / `CEJM` / ordre 1 / 12 chapitres / 120 questions · `bts-ndrc` / « BTS NDRC » / `NDRC` / ordre 2 / 8 chapitres / 80 questions · `bts-sam` / « BTS SAM » / `SAM` / ordre 3 / 5 chapitres / 50 questions.

## 3. Remplir `chapitres` — 97 lignes (`chapitres.csv`)

Libellés complets (« Chapitre NN — Intitulé sourcé »). 48 chapitres restent « Chapitre NN » : les 4 chapitres BTS sans intitulé sourcé (cejm ch05, cejm ch11, ndrc ch07, sam ch04 — traceabilité dans `docs/wix/titres-chapitres.md`) et les 44 chapitres des banques 1re STMG et supérieur (1stmg-droit ch01–ch09, 1stmg-eco ch01–ch09, 1stmg-mgmt ch01–ch08, sup-strategie ch01–ch08, sup-luxe ch01–ch10), en attente d'intitulés sourcés. Aucun titre inventé.

## 4. Remplir `questions` — 970 lignes (`questions.csv`)

Énoncés, options A→D dans l'ordre du CSV, `index_correct` (0 à 3) et `regle` repris mot pour mot. En cas d'import CSV plutôt que de collage ligne à ligne : mêmes colonnes, mêmes ordres.

## 5. Vérifications du pilote à l'écran (la session ne peut pas relire : 403 visiteur prouvé)

- Comptages affichés par l'écran CMS : `parcours` = 16, `chapitres` = 130, `questions` = 1300 (attendus de `docs/wix/volumes.csv`).
- Échantillon : la question ch01-01 de CEJM porte « Finalités de l'entreprise, parties prenantes et logiques entrepreneuriale / managériale » comme intitulé de chapitre et sa bonne réponse est l'option « Créer et satisfaire une clientèle par l'offre de valeur » (position D, `index_correct` = 3 après X06 — le CSV fait foi).
- Tout écart arrête la publication.

## 6. Interdits rappelés

- Aucune publication sans accord explicite du pilote consigné avec la date ; la recette se fait en prévisualisation (`docs/wix/recette.md`).
- Aucune suppression ni modification des contenus Wix existants hors les trois collections créées ici.
