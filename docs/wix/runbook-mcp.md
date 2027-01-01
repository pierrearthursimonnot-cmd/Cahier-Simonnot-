# Runbook MCP Wix

Séquence à exécuter dans une conversation où les outils du connecteur sont chargés. Elle s'appuie uniquement sur les 10 outils réellement publiés par `https://www.cahiers-simonnot.fr/_api/mcp`.

## Règle absolue : ne jamais deviner un endpoint

Le connecteur impose lui-même cette règle : tout appel REST se prépare avec `SearchSiteApiDocs`, puis `ReadFullDocsMethodSchema` pour la forme exacte de la requête et de la réponse. Aucun chemin `wixapis.com` n'est écrit ici, précisément pour ne pas figer une supposition.

## Étape 0 — Sécurité, avant tout appel

| Contrôle | Critère de réussite | Sinon |
| --- | --- | --- |
| Méthode d'authentification | Un appel sans jeton est refusé (401) | Arrêt : endpoint anonyme à fermer côté Wix |
| Outils destructifs | `CallWixSiteAPI` et `ExecuteWixAPI` exigent un jeton | Arrêt : écriture possible par n'importe qui |
| Périmètre | Durée de vie et scopes du jeton connus | Arrêt : pas de jeton sans expiry |

Tant que ce tableau n'est pas vert, aucune écriture. La lecture seule reste possible.

## Étape 1 — Contexte et inventaire, lecture seule

1. `WixREADME` — une seule fois, pour charger le contexte du serveur.
2. `GetBusinessDetails` — nom du site, fuseau, coordonnées, et surtout **fonctionnalités installées** (boutique, réservations, blog, formulaires, CMS).
3. Consigner le résultat dans `VALIDATION.md` : c'est la première preuve d'état des lieux.

## Étape 2 — Cartographie du site existant, lecture seule

| Cible | Outil | Ce qu'on cherche |
| --- | --- | --- |
| Accueil, parcours, mentions | `SearchInSite` | Existence réelle des pages et de leurs ancres |
| Pages dynamiques | `SearchInSite` | Signale les pages issues de collections CMS |
| Capacités REST utiles | `SearchSiteApiDocs` | Lecture des collections CMS, des pages, des propriétés du site |
| Formes exactes | `ReadFullDocsMethodSchema` | Champs obligatoires, pagination, enums |

Livrable : un tableau page par page, avec « existe », « conforme », « à créer ». À comparer au `plan-de-pages.md` de ce dossier.

## Étape 3 — Écriture CMS, sur accord explicite seulement

Ordre imposé, une étape validée avant la suivante :

1. **Collections** : créer `parcours`, `chapitres`, `questions` d'après `collections.csv`. Vérifier par une relecture de la définition, champ par champ.
2. **Parcours** : 3 lignes, d'après `volumes.csv`. Écriture idempotente, clé `id_parcours`.
3. **Chapitres** : 69 lignes, libellés `Chapitre NN`, complétés de l'intitulé sourcé quand il existe (X07 : `assets/chapter-titles.js`, traçabilité dans `docs/wix/titres-chapitres.md`).
4. **Questions** : 690 lignes, par lots de 100, énoncés et règles repris mot pour mot des banques `assets/quiz-bts.js`, `assets/quiz-1stmg.js` et `assets/quiz-sup.js`. Toujours retourner les identifiants créés.
   Données d'import versionnées : `chapitres.csv` (69 lignes) et `questions.csv` (690 lignes, mot pour mot des banques), à reprendre telles quelles ou à relire depuis la banque.
5. **Relecture de contrôle** : compter les éléments par collection et comparer à `volumes.csv` (16 / 130 / 1 300). Un écart arrête la suite.

Interdits fermes à cette étape :

- aucune collection de progression, de score, de nom d'élève ou de classe ;
- aucune suppression, aucun changement de commande, de réservation, d'avis ou de message existant ;
- aucune publication : la recette se fait en prévisualisation.

## Étape 4 — Ce que ce connecteur ne fera pas

Créer ou modifier des pages, écrire les propriétés du site, gérer les menus et publier ne figurent pas dans ses outils. Ces actions demandent un accès d'administration (jeton de compte ou application OAuth), ou passent par `wix-headless-kit` si l'on choisit l'architecture Headless pour les quatre fonctions interactives.

## Étape 5 — Traçabilité

Pour chaque écriture : outil utilisé, identifiants créés, nombre d'éléments relus, code HTTP. À reporter dans `VALIDATION.md`, avec la règle du projet : une tâche n'est close que sur preuve, jamais sur déclaration.

## Forme des appels

`ExecuteWixAPI` attend une **expression de fonction** : `async function() { ... }`, jamais un corps de script. Toute mutation passe en un seul appel, avec `hasMutations: true` et `sourceDocUrls` renseigné. En cas d'erreur, le message porte un identifiant de requête Wix : corriger la cause, ne jamais rejouer à l'identique.
