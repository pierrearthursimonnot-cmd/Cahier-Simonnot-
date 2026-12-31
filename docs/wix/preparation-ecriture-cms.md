# Préparation de l'écriture CMS — relevé de formes exactes

Document produit le 31 décembre 2026 en **lecture seule**, à partir des outils de documentation du connecteur (`BrowseWixRESTDocsMenu`, `ReadFullDocsMethodSchema`), en application de `docs/wix/runbook-mcp.md` (étape 2, « Capacités REST utiles » et « Formes exactes ») et après `docs/wix/etat-des-lieux.md`. Aucun appel REST n'a été exécuté : `ExecuteWixAPI`, `CallWixSiteAPI` et `GenerateVisitorToken` sont restés interdits, conformément à `docs/wix/brief-lecture-seule.md`.

Chaque forme ci-dessous est reprise de l'article de documentation cité, consulté le 31 décembre 2026. Règle du runbook maintenue : **ne jamais deviner un endpoint** ; à l'exécution, repasser par `SearchSiteApiDocs` ou relire l'article si la session est plus ancienne.

## 1. Correspondance avec `collections.csv`

| Champ de `collections.csv` | Type Wix Data observé | Source |
| --- | --- | --- |
| Texte | `TEXT` | `ReadFullDocsMethodSchema`, énumère `Type` de l'article Create Data Collection |
| Nombre | `NUMBER` | Même énumération |
| Référence parcours | À arbitrer à l'ouverture de l'étape 3 : champ `TEXT` portant `id_parcours` (slug stable, ex. `bts-cejm`), ou champ référence Wix pointant l'`_id` de l'item parent. Les champs référence Wix référencent le GUID système de l'item, pas un identifiant métier. | Même énumération ; description de `id` dans l'objet Data Item |

Point d'attention relevé (non arbitré ici) : l'écriture idempotente du runbook s'appuie sur les clés métier (`id_parcours`, `id_chapitre`, `id_question`). L'insertion d'items accepte un identifiant personnalisé dans `dataItem.id` (maxLength 128) et échoue si l'identifiant existe déjà, ce qui rend les rejeux défaillants plutôt que dupliqués. (`ReadFullDocsMethodSchema`, article Bulk Insert Data Items)

## 2. Créer les trois collections — étape 3.1 du runbook

Méthode `createDataCollection` — `POST https://www.wixapis.com/data/v2/collections`. (`ReadFullDocsMethodSchema`, article [Create Data Collection](https://dev.wix.com/docs/api-reference/business-solutions/cms/collection-management/data-collections/create-data-collection))

- Corps requis : `collection` avec `collection.id` (minLength 1, maxLength 256, immuable), au moins un champ (`collection.fields[].key` et `collection.fields[].type`), et un objet `collection.permissions` renseignant `insert`, `update`, `remove`, `read`. Sans ces éléments, la collection n'est pas créée.
- `displayName` optionnel (maxLength 1000), `displayField` optionnel (champ affiché par le CMS ; défaut : premier champ).
- Champs : 1000 au maximum ; `displayName` optionnel par champ ; type dans l'énumération `Type` (§ 1).
- Conséquence directe pour `collections.csv` : les niveaux d'accès du bloc `permissions` ne sont pas définis par le modèle du dépôt — à arbitrer au démarrage de l'étape 3, dans le respect de l'interdit « aucune donnée d'élève côté serveur » et de l'exposition minimale des questions (le `index_correct` et la `regle` ne doivent pas être exposés au visiteur).

Méthodes de relecture de structure : `getDataCollection` — `GET https://www.wixapis.com/data/v2/collections/{dataCollectionId}` (relecture champ par champ exigée par le runbook) ; `listDataCollections` — `GET https://www.wixapis.com/data/v2/collections`, pagination par offset, `paging.limit` par défaut 1000, maximum 1000. (`ReadFullDocsMethodSchema`, articles Get Data Collection et List Data Collections)

Note d'exécution : `getDataCollection` distingue la vue visiteur (non authentifiée), limitée, de la vue complète — la relecture de contrôle doit être faite avec l'identité authentifiée de la phase d'écriture. (`ReadFullDocsMethodSchema`, article Get Data Collection)

## 3. Insérer les items — étapes 3.2 à 3.4 du runbook

Méthode `bulkInsertDataItems` — `POST https://www.wixapis.com/wix-data/v2/bulk/items/insert`. (`ReadFullDocsMethodSchema`, article [Bulk Insert Data Items](https://dev.wix.com/docs/api-reference/business-solutions/cms/data-items/bulk-insert-data-items))

- Corps requis : `dataCollectionId` (maxLength 256) et `dataItems` (maximum 1000 par appel ; les lots de 100 du runbook tiennent largement).
- Chaque item : `data` (objet de paires champ-valeur) et, pour l'écriture idempotente, `id` personnalisé (maxLength 128) — par exemple la clé `id_question` du modèle. Toute collision d'identifiant fait échouer l'insertion de l'item concerné.
- `returnEntity: true` pour que chaque résultat porte l'item créé : le runbook exige de toujours retourner les identifiants.
- Réponse : `results[]` avec `originalIndex` (raccordement requête/réponse), `success`, et en cas d'échec `error.code` et `error.description` ; `bulkActionMetadata.totalSuccesses` et `totalFailures` pour le comptage immédiat. Un échec partiel n'annule pas les items réussis : traiter les `success: false` avant de rejouer, sinon les items déjà insérés échouent par collision d'identifiant.

## 4. Relecture de contrôle — étape 3.5 du runbook

- `countDataItems` — `POST https://www.wixapis.com/wix-data/v2/items/count`, corps requis `dataCollectionId`, filtre WQL optionnel (`$eq`, `$in`, `$hasAll`, …). Attendu par collection : 3, 25 et 250, d'après `docs/wix/volumes.csv`. Tout écart arrête la suite. (`ReadFullDocsMethodSchema`, article Count Data Items ; `docs/wix/volumes.csv`)
- `queryDataItems` — `POST https://www.wix-data/v2/items/query`, corps requis `dataCollectionId` ; `query.paging` (offset) ou `query.cursorPaging`, `query.filter` WQL, `query.sort`, `returnTotalCount: true` pour obtenir `pagingMetadata.total`. Échantillonnage de contrôle : filtrer par `parcours` et `chapitre`, trier par `id_question`. (`ReadFullDocsMethodSchema`, article Query Data Items)
- Cohérence éventuelle : les deux méthodes acceptent `consistentRead` (défaut `false`). Pour une relecture immédiatement après insertion, passer `consistentRead: true` ou relire après un délai — à choisir à l'exécution. (`ReadFullDocsMethodSchema`, articles Query Data Items et Count Data Items)

## 5. Forme des appels à l'exécution

Rappel de `docs/wix/runbook-mcp.md` : `ExecuteWixAPI` attend une expression `async function() { ... }` ; toute mutation part en un seul appel avec `hasMutations: true` et `sourceDocUrls` renseigné — pour les écritures de cette étape, les articles cités ci-dessus servent de source. En cas d'erreur, corriger la cause nommée par l'identifiant de requête Wix, ne jamais rejouer à l'identique.

## 6. Reste à décider par le pilote avant l'étape 3

Inchangé par rapport à `docs/wix/etat-des-lieux.md` et `docs/wix/runbook-mcp.md` :

1. Fermeture de l'accès anonyme de l'endpoint (étape 0 du runbook : un appel sans jeton doit échouer).
2. Accès d'administration pour la phase d'écriture (le connecteur visiteur ne crée ni pages ni collections).
3. Arbitrage du mapping « Référence parcours » (TEXT slug vs champ référence Wix) et des niveaux `permissions` des trois collections.

Ce document ne préjuge d'aucune de ces décisions et n'autorise aucune écriture.
