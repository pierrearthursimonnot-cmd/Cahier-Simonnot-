# État des lieux Wix — lecture seule

Constaté le 31 décembre 2026 sur `https://www.cahiers-simonnot.fr` avec le connecteur `cahiers_simonnot_5172`, en appliquant `docs/wix/brief-lecture-seule.md`. Aucune écriture, aucune publication, aucun jeton demandé : seuls `WixREADME` (une fois), `GetBusinessDetails` et `SearchInSite` (sept recherches) ont été appelés. Chaque constat cite l'outil qui l'a produit ; ce qui n'a pas pu être observé est écrit « non observé », jamais supposé.

## 1. Fonctionnalités

| Constat | Outil |
| --- | --- |
| Site et activité : « Pierre-Arthur SIMONNOT », fuseau `Europe/Paris`. Téléphone et adresse postale : non retournés. | `GetBusinessDetails` |
| Applications installées annoncées par l'endpoint : Blog (liste et lecture d'articles), Bookings (services, rendez-vous, personnel), CMS (lecture d'articles de collections), E-commerce (panier et paiement), Forms (liste et envoi). | `GetBusinessDetails` |
| Applications absentes, confirmées par la notice du serveur : boutique (catalogue produit), événements, restaurant et réservation de table — les recettes correspondantes sont exclues car l'app n'est pas installée. | `WixREADME` |
| Le plan exige des collections CMS (`parcours`, `chapitres`, `questions`, voir `collections.csv`) : l'app CMS est bien installée, mais l'existence et le contenu des collections ne sont pas observables avec les outils autorisés de cette phase (voir § 6). | `GetBusinessDetails`, `docs/wix/collections.csv` |
| Le plan exige des fonctions interactives (recherche locale, lecteur de QCM, progression, hors-ligne) qui exigent du code Velo ou une architecture Headless ; la documentation embarquée du connecteur désigne `wix-headless-kit`. Aucune trace d'une telle architecture sur le site : non observé. | `WixREADME`, `docs/wix/plan-de-pages.md` |

## 2. Pages du plan

`SearchInSite` couvre les pages régulières et les articles de blog ; sept recherches (accueil, parcours, chapitre, recherche, tableau de bord, mentions légales, contact) n'ont retourné qu'une seule page, `/`, à chaque fois avec `total: 1`. Sa documentation indique que, lorsque le site possède des pages générées depuis des collections, le résultat commence par leurs chemins : aucun n'est apparu.

| Page du plan | État | Écart constaté | Outil |
| --- | --- | --- | --- |
| `index.html` (`/`) | Existe | Contenu très éloigné du plan : le site en ligne annonce « 11 parcours actifs », « 97 Chapitres & modules actifs », « 291 Quiz Vrai / Faux », un CV détaillé, six syllabi, un Serious Game « LorTech Mobilité », cinq simulateurs, des liens LinkedIn et Instagram, et la mention « Directions d'Établissements, Écoles Supérieures & Jurys • Nancy – Metz ». Le plan décrit l'accueil du dépôt : 3 parcours, 25 chapitres, 250 QCM, une recherche locale et l'encadré de confidentialité. Les blocs `recherche`, `parcours` et `confidentialite` du plan ne sont pas identifiables dans le texte retourné. | `SearchInSite` |
| `bts-cejm.html` | Absente | Aucune page correspondante retournée par les recherches « parcours de cours BTS CEJM NDRC SAM » et « chapitres de révision QCM ». | `SearchInSite` |
| `bts-ndrc.html` | Absente | Même constat. | `SearchInSite` |
| `bts-sam.html` | Absente | Même constat. | `SearchInSite` |
| `tableau-de-bord.html` | Absente | La recherche « tableau de bord de progression élève » ne retourne que `/`. | `SearchInSite` |
| `mentions-legales.html` | Absente | La recherche « mentions légales » ne retourne que `/`. | `SearchInSite` |
| `offline.html` | Non observée | Page de repli hors ligne : hors de portée de la recherche de site, aucun outil autorisé de cette phase ne permet de la constater. | `SearchInSite` |

Écart majeur : le site en ligne porte une autre génération du projet (portail CV et 11 parcours de Lycée au Master, session 2026–2027) que celle du plan, qui porte le prototype du dépôt (3 parcours BTS, 250 QCM).

## 3. Ancres

`#parcours`, `#recherche` et `#confidentialite` : non observées. `SearchInSite` retourne le texte des pages, pas les identifiants d'ancres, et aucun outil autorisé de cette phase ne lit le HTML rendu. (`SearchInSite`)

## 4. Navigation

- Attendu (plan) : sur l'accueil, `Parcours`, `Recherche`, `Confidentialité`, `Tableau de bord` ; sur les pages secondaires, `Parcours`, `Recherche`, `Confidentialité`. (`docs/wix/plan-de-pages.md`)
- Observé sur `/` : `CV & Portefeuille de Compétences`, `Business Game STMG`, `Simulateurs Finance & Éco`, `Catalogue Complet`, `Consulter le CV Détaillé`, `6 Syllabi Supérieur`, `LinkedIn`, `Instagram`, onze entrées `Ouvrir le cours`, `ACCÈS IMMÉDIAT`. Aucune des quatre entrées attendues n'apparaît. (`SearchInSite`)

## 5. SEO, comparé à `docs/wix/seo.csv`

| Élément | Attendu (`seo.csv`) | Observé | Outil |
| --- | --- | --- | --- |
| Titre de l'accueil | « Cahiers Simonnot, prototype du portail BTS » (42 car.) | Non observable : la recherche ne retourne pas la balise `title`. | `SearchInSite` |
| Description de l'accueil | « Prototype local de portail pédagogique BTS avec recherche et QCM hors ligne. » (76 car.) | « Portail pédagogique intégral de Pierre-Arthur SIMONNOT : CV détaillé & portefeuille de compétences, 11 parcours complets et 97 chapitres interactifs du Lycée au Master, Serious Game STMG, simulateurs Finance/Économie et entraînement chronométré. » | `SearchInSite` |
| Robots, `og:*`, canonical des 7 pages | Valeurs de `seo.csv` | Non observable : pages non retournées et métadonnées hors de portée de la recherche. | `SearchInSite` |

La description observée ne correspond pas à celle du plan et annonce un périmètre différent (11 parcours et 97 chapitres contre 3 et 25).

## 6. Collections CMS

- L'app CMS est installée ; l'endpoint en déclare la lecture d'articles. (`GetBusinessDetails`)
- Aucune page dynamique de collection n'est apparue dans les sept recherches, alors que la documentation de `SearchInSite` indique que leurs chemins précéderaient les résultats lorsque le site en possède : non observé. (`SearchInSite`)
- L'inventaire complet des collections exigerait `ExecuteWixAPI` ou `CallWixSiteAPI`, interdits en cette phase : existence des collections `parcours`, `chapitres` et `questions` non observée. Si elles n'existent pas, elles sont à créer selon le modèle de `docs/wix/collections.csv`. (`docs/wix/brief-lecture-seule.md`, `docs/wix/collections.csv`)
- `SearchSiteApiDocs` sur « list content collections and items » ne retourne aucune documentation exploitable dans les outils de cette phase. (`SearchSiteApiDocs`)

## 7. Sécurité

Comportement de l'endpoint face à un appel sans jeton : non observé dans cette session. Le constater aurait exigé un appel direct à l'endpoint, hors de la liste d'outils autorisés (`ExecuteWixAPI` et `CallWixSiteAPI` étant interdits, et aucun autre outil de la phase ne le couvre). Pour mémoire, `docs/wix/README.md` consigne d'une session antérieure que `supported_auth_methods` ne contient que `none` et que des outils marqués destructifs sont exposés : constats non re-vérifiés ici. (`docs/wix/brief-lecture-seule.md`, `docs/wix/README.md`)

## 8. Synthèse des écarts site / plan

1. Périmètre : le site en ligne porte une génération différente du projet (11 parcours, 97 chapitres, 291 quiz, CV, Serious Game, simulateurs) ; le plan décrit le prototype du dépôt (3 parcours, 25 chapitres, 250 QCM). (`SearchInSite` vs `docs/wix/plan-de-pages.md`, `docs/wix/volumes.csv`)
2. Six des sept pages du plan manquent ou ne sont pas observables : trois fiches BTS, tableau de bord et mentions légales absentes de la recherche ; page hors ligne non observable. (`SearchInSite`)
3. Navigation et ancres attendues non observées sur l'accueil ; les entrées observées suivent le CV et les onze cours en ligne. (`SearchInSite`)
4. SEO de l'accueil non conforme à `seo.csv` (description et périmètre annoncés différents). (`SearchInSite`, `docs/wix/seo.csv`)
5. Collections CMS non inventoriales sans les outils interdits de cette phase. (`SearchInSite`, `GetBusinessDetails`)

Conformément au brief : ces écarts sont des informations, pas des corrections. La phase d'écriture reste bloquée par les deux décisions du pilote consignées dans `docs/wix/brief-lecture-seule.md` et `docs/wix/runbook-mcp.md` (accès anonyme de l'endpoint, accès d'administration absent).
