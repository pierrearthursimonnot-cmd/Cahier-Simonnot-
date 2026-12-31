# Brief — état des lieux Wix en lecture seule

À coller tel quel dans une **nouvelle conversation**, une fois le connecteur Wix chargé. Il ne demande aucune écriture.

## Objectif

Produire `docs/wix/etat-des-lieux.md` : ce que le site Wix `https://www.cahiers-simonnot.fr` contient réellement, comparé page par page à `docs/wix/plan-de-pages.md`.

## Outils autorisés dans cette phase

- `WixREADME`, une seule fois, pour charger le contexte du serveur ;
- `GetBusinessDetails` ;
- `SearchInSite` ;
- `SearchSiteApiDocs`, `ReadFullDocsArticle`, `ReadFullDocsMethodSchema`, `BrowseWixRESTDocsMenu`.

## Outils interdits dans cette phase

- `ExecuteWixAPI` : ne pas l'appeler, même pour une lecture, tant que la phase d'écriture n'est pas autorisée.
- `CallWixSiteAPI` : même raison.
- `GenerateVisitorToken` : aucune session visiteur n'est nécessaire pour un état des lieux.

Raison : ces trois outils sont marqués destructifs ou créateurs de session. Un état des lieux n'en a pas besoin, donc on ne les charge pas.

## Séquence

1. `GetBusinessDetails` : nom, fuseau, coordonnées, fonctionnalités installées (boutique, réservations, blog, formulaires, CMS, membres).
2. `SearchInSite` sur chaque notion du plan : accueil, parcours, chapitre, recherche, tableau de bord, mentions légales, contact.
3. `SearchSiteApiDocs` uniquement si un doute subsiste sur l'existence d'une ressource ; puis `ReadFullDocsMethodSchema` pour la forme exacte.
4. Rien d'autre. Aucune écriture, aucune publication.

## Ce que le livrable doit contenir

| Section | Contenu |
| --- | --- |
| Fonctionnalités | Applications réellement installées, et celles qu'exige le plan |
| Pages | Pour chacune des sept pages du plan : existe, absente, ou partielle, avec l'écart constaté |
| Ancres | Présence réelle de `#parcours`, `#recherche`, `#confidentialite` |
| Navigation | Entrées de menu observées, comparées aux quatre attendues |
| SEO | Titres et descriptions observés, comparés à `docs/wix/seo.csv` |
| Collections CMS | Collections existantes, s'il y en a, et celles à créer |
| Sécurité | Comportement de l'endpoint face à un appel sans jeton, si l'information est accessible sans mutation |

## Règles

- Aucun contenu inventé : ce qui n'est pas observé est écrit « non observé », jamais supposé.
- Chaque constat cite l'outil qui l'a produit.
- Aucune écriture, aucun jeton affiché, aucun secret recopié.
- Un écart entre le site et le plan est une information, pas une correction : on constate, on ne modifie pas.
- Clôture par un commit sur la branche de travail et une ligne dans `VALIDATION.md`, selon la règle du projet : une tâche n'est close que sur preuve.

## Après ce brief

La phase d'écriture (collections, contenus, prévisualisation) reste bloquée par deux décisions du pilote : fermeture de l'accès anonyme à l'endpoint, et obtention d'un accès d'administration pour les pages et la publication. Voir `runbook-mcp.md`.
