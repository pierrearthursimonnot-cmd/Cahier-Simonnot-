# Rapport de validation

Date du contrôle : 31 décembre 2026.

## Contrôles réussis

- Syntaxe JavaScript validée avec `node --check` pour les cinq fichiers de production et le lanceur de tests.
- Banque BTS : 3 cours, 25 chapitres et 250 QCM.
- Répartition : 120 QCM CEJM, 80 QCM NDRC et 50 QCM SAM.
- Dix questions par chapitre.
- Quatre options distinctes par question.
- Index de bonne réponse compris entre 0 et 3.
- Explication `rule` présente pour chaque question.
- Aucune question dupliquée détectée après normalisation des énoncés.
- Aucun e-mail, identifiant personnel, nom d’établissement, jeton ou clé privée détecté lors du balayage des quatre fichiers.

## Point pédagogique à traiter

La répartition des bonnes réponses dans `assets/quiz-bts.js` n’est pas équilibrée :

| Position | Nombre de bonnes réponses |
| --- | ---: |
| A, index 0 | 71 |
| B, index 1 | 98 |
| C, index 2 | 63 |
| D, index 3 | 18 |

Le contenu initial n’a pas été modifié pendant le contrôle. Une permutation des options avec mise à jour des index `answer` reste recommandée avant usage avec les élèves si l’équilibrage A/B/C/D est requis. La répartition des index n’a pas été modifiée lors des lots correctifs du 31 décembre.

## Audit anti-IA intégré localement

- Scanner `scripts/audit-anti-ia.mjs` et lanceur `tests/run-tests.mjs` intégrés au paquet local le 31 décembre 2026.
- Huit tests automatisés réussis, incluant la non-exécution du code inspecté, les détections, le mode non strict, la sortie JSON et les erreurs.
- Lecture structurelle confirmée sur 250 QCM.
- Premier rapport sur les fichiers de production : 113 alertes, dont 112 biais de longueur potentiels et 1 tiret cadratin. Ces alertes demandent une revue humaine et ne déclenchent aucune correction automatique.
- Le tiret cadratin de l’en-tête de `assets/quiz-bts.js` a été remplacé par deux-points. Après nouvelle validation de la syntaxe et des 8 tests, le rapport compte 112 alertes, toutes de type `qcm-length-bias`, et 0 erreur de lecture.
- Six QCM prioritaires ont été retravaillés : RFM, objection client, triangle d’or, RACI A, RACI I et modèle de Lewin. Leurs questions, index `answer` et règles pédagogiques sont inchangés. Après validation de la syntaxe et des 8 tests, le rapport compte 106 alertes `qcm-length-bias` et 0 erreur de lecture.
- Six autres QCM ont été retravaillés : CRM analytique, CAP, ROAS et ROI, MOE, accompagnement des utilisateurs et communication non verbale. Les questions, index `answer` et règles sont de nouveau conservés. Après validation de la syntaxe et des 8 tests, le rapport compte 100 alertes `qcm-length-bias` et 0 erreur de lecture.
- Six QCM supplémentaires ont été retravaillés : NPS, RACI C, WBS, jalon, évitement du risque et résistance au changement. Les questions, index `answer` et règles sont conservés. Après validation de la syntaxe et des 8 tests, le rapport compte 94 alertes `qcm-length-bias` et 0 erreur de lecture.
- Quatre QCM sourcés ont été retravaillés : droit sui generis des bases de données, subordination juridique, Core Web Vitals et ratio LTV/CAC. Les questions et index `answer` sont conservés. Les règles sont précisées et celle du LTV/CAC ne présente plus le seuil de 3:1 comme une garantie de rentabilité. Après validation de la syntaxe et des 8 tests, le rapport compte 90 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des quatre lignes modifiées n’est signalée.
- Six QCM supplémentaires ont été retravaillés : ZMOT, up-selling, réassurance sur une fiche produit, calendrier éditorial, lead magnet et date au plus tôt dans un réseau PERT. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plus plausibles et de longueur comparable. La comparaison structurelle confirme exactement six objets modifiés et une répartition des réponses inchangée. Après validation de la syntaxe et des 8 tests, le rapport compte 84 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée.
- Six QCM supplémentaires ont été retravaillés : Social Selling Index LinkedIn, bad buzz, zero-party data, date au plus tard dans un réseau PERT, marge totale et marge libre. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plausibles et de longueur comparable. La comparaison structurelle confirme exactement six objets modifiés et une répartition des réponses inchangée. Après validation de la syntaxe des 8 fichiers JavaScript et des 8 tests, le rapport compte 78 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée.
- Statut du paquet : instantané technique sans validation pédagogique par l’enseignant et sans publication Wix. Les publications GitHub sont journalisées séparément dans le tableau de suivi.

### Sources du quatrième lot

- Bases de données : [Your Europe, protection des bases de données](https://europa.eu/youreurope/business/growing/protecting-intellectual-property/database-protection/index_fr.htm) et [Commission européenne, législation sur les bases de données](https://digital-strategy.ec.europa.eu/fr/policies/protection-databases).
- Subordination juridique : [Code du travail numérique, contrat de travail](https://code.travail.gouv.fr/fiche-ministere-travail/contrat-de-travail-les-principales-caracteristiques) et [glossaire du lien de subordination](https://code.travail.gouv.fr/glossaire/lien-de-subordination).
- Core Web Vitals : [web.dev, Web Vitals](https://web.dev/articles/vitals?hl=fr) et [définition des seuils](https://web.dev/articles/defining-core-web-vitals-thresholds?hl=fr).
- LTV/CAC : [David Skok, modèle de vente reproductible](https://www.forentrepreneurs.com/accelerate-your-startup-develop-a-repeatable-sales-model/), [précautions d’usage du ratio](https://www.forentrepreneurs.com/ltv-cac/) et [Bessemer Venture Partners, Scaling to $100 Million](https://www.bvp.com/atlas/scaling-to-100-million).

### Sources du cinquième lot

- ZMOT : [Think with Google, Why it matters now more than ever](https://www.thinkwithgoogle.com/_qs/documents/2014/zmot-why-it-matters-now-more-than-ever_articles_KjXNzhH.pdf), qui décrit la recherche d’informations en ligne et la décision des consommateurs.
- Up-selling : [HubSpot, définition et différence avec le cross-selling](https://blog.hubspot.fr/sales/upsell).
- Réassurance produit : [DGCCRF, règles du e-commerce entre professionnels et consommateurs](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/e-commerce-les-regles-entre-professionnels-et-consommateurs), notamment les informations sur la livraison, les frais de retour et la rétractation.
- Calendrier éditorial : [France Num, outil de planification des contenus](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/strategie-de-communication/le-calendrier-editorial-un).
- Lead magnet : [HubSpot, définition et fonctionnement](https://blog.hubspot.fr/marketing/lead-magnet).
- PERT : [F2School, calcul des dates au plus tôt et au plus tard](https://f2school.com/pert-definition-diagramme-dates-et-marges/), avec la formule `tj = Max(ti + dij)` pour les tâches convergentes.

### Sources du sixième lot

- Social Selling Index : [Shopify, les quatre catégories mesurées par le SSI](https://www.shopify.com/blog/social-selling-index) et [Neal Schaffer, composantes et limites du SSI](https://nealschaffer.com/linkedin-ssi-social-selling-index/). Ce dernier source signale aussi que l’accès au score a été retiré aux comptes sans Sales Navigator en septembre 2026. Le QCM porte sur les composantes, pas sur les conditions actuelles d’accès.
- Bad buzz : [France Num, usage professionnel des réseaux sociaux](https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/reseaux-sociaux/comment-utiliser-les-reseaux-sociaux), qui définit le bad buzz comme un bouche-à-oreille négatif et recommande une veille des mentions, et [France Num, gestion de la réputation sur Internet](https://www.francenum.gouv.fr/guides-et-conseils/protection-contre-les-risques/gestion-de-la-reputation-de-lentreprise/comment-0).
- Zero-party data : [Salesforce, définition et exemples](https://www.salesforce.com/ca/marketing/personalization/zero-party-data/), qui reprend la définition de Forrester et distingue ces données déclaratives des données comportementales et des données tierces.
- PERT : [F2School, dates et marges](https://f2school.com/pert-definition-diagramme-dates-et-marges/), avec `Ti = Min(Tj - dij)`, `MLij = tj - ti - dij` et `MTij = Tj - ti - dij`.

## Limites

- Aucun test d’import réel dans Wix n’a été effectué.
- Aucun test navigateur, iPhone, iPad ou TBI n’a été effectué.
- Les scripts médias n’ont pas été exécutés avec un véritable `assets/media-bank.js`, car ce fichier validé n’est pas disponible.
- L’exactitude pédagogique des 250 questions n’a pas été intégralement revérifiée. Les trente-quatre questions des six lots correctifs restent à valider par l’enseignant avant utilisation avec les élèves ou publication Wix, malgré les sources consultées pour les quatrième, cinquième et sixième lots.

## Fichiers exclus

- Les Google Docs dont le contenu indique « Brouillon V1.0 » et « en attente de validation », même lorsque leur titre contient le mot « Validation ».
- Les notebooks qui ne sont pas marqués comme validés.
- Les doublons et anciennes banques d’archives.
- Le code miroir contenant des liens Google Docs génériques et des URLs audio `placeholder`.
