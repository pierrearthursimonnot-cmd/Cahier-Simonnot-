# Rapport de validation

Date du contrôle : 31 décembre 2026.

## Contrôles réussis

- Syntaxe JavaScript validée avec `node --check` pour les huit fichiers du paquet, scripts, tests et fixtures compris.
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
- Six QCM supplémentaires ont été retravaillés : clause de non-concurrence, télétravail, prospection électronique B2B, premier e-mail de panier abandonné, Cost Variance et clôture de projet. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plausibles et de longueur comparable, avec un ratio entre la longueur de la réponse et la longueur moyenne des distracteurs compris entre 0,92 et 1,01. La comparaison structurelle confirme exactement six objets modifiés aux lignes 89, 92, 214, 225, 307 et 313, sans changement de la répartition des réponses. Après validation de la syntaxe des 8 fichiers JavaScript et des 8 tests, le rapport compte 72 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée.
- Six QCM supplémentaires ont été retravaillés : double clic, attributions du CSE, avantages comparatifs, retour d’expérience, capitalisation des savoirs et devenir de l’équipe projet. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plausibles et de longueur comparable, avec un ratio entre la longueur de la réponse et la longueur moyenne des distracteurs compris entre 0,92 et 1,04. La comparaison structurelle confirme exactement six objets modifiés aux lignes 74, 101, 150, 310, 311 et 314, sans changement de la répartition des réponses. Après validation de la syntaxe des 8 fichiers JavaScript et des 8 tests, le rapport compte 66 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée.
- Six QCM supplémentaires ont été retravaillés : responsabilité du commettant, devoir de vigilance, politique passive de l’emploi, GEPP, FRNG et BFR d’exploitation. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plausibles et de longueur comparable, avec un ratio entre la longueur de la réponse et la longueur moyenne des distracteurs compris entre 0,888 et 1,005. La comparaison structurelle confirme exactement six objets modifiés aux lignes 61, 65, 93, 96, 120 et 122, sans changement de la répartition des réponses. Après validation de la syntaxe des 8 fichiers JavaScript et des 8 tests, le rapport compte 60 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée.
- Six QCM supplémentaires ont été retravaillés : effet de réseau direct, réintermédiation, Capacité d’Autofinancement, franchise commerciale, Industrie 4.0 et économie circulaire. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plausibles et de longueur comparable, avec un ratio entre la longueur de la réponse et la longueur moyenne des distracteurs compris entre 0,900 et 1,009 et un écart maximal de 17 caractères. La comparaison structurelle confirme exactement six objets modifiés aux lignes 72, 78, 124, 137, 138 et 139, sans changement de la répartition des réponses. Après validation de la syntaxe des 8 fichiers JavaScript et des 8 tests, le rapport compte 54 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée.
- Six QCM supplémentaires ont été retravaillés : CMS headless, différence UX/UI, accessibilité numérique, robots.txt, Coût d’Acquisition Client et attribution linéaire. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plausibles et de longueur comparable, avec un ratio entre la longueur de la réponse et la longueur moyenne des distracteurs compris entre 0,878 et 0,997 et un écart maximal de 20 caractères. La comparaison structurelle confirme exactement six objets modifiés aux lignes 171, 174, 180, 187, 245 et 251, sans changement de la répartition des réponses. Après validation de la syntaxe des 8 fichiers JavaScript et des 8 tests, le rapport compte 48 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée.
- Six QCM supplémentaires ont été retravaillés : modification du contrat de travail, licenciement économique, innovation de procédé, domination par les coûts, protectionnisme éducateur et délocalisation. Les questions, index `answer`, règles et options correctes sont conservés. Les distracteurs sont réécrits pour être plausibles et de longueur comparable, avec un ratio entre la longueur de la réponse et la longueur moyenne des distracteurs compris entre 0,953 et 1,026 et un écart maximal de 11 caractères. La comparaison structurelle confirme exactement six objets modifiés aux lignes 108, 114, 132, 145, 151 et 152, sans changement de la répartition des réponses. Après validation de la syntaxe des 8 fichiers JavaScript et des 8 tests, le rapport compte 42 alertes `qcm-length-bias` et 0 erreur de lecture. Aucune des six lignes modifiées n’est signalée. Les lignes 64, 69 et 190 n’ont pas été modifiées dans ce lot.
- Statut du paquet : l’enseignant a déclaré le 31 décembre 2026 valider pédagogiquement les 64 corrections des onze lots et les trois signalements des lignes 64, 69 et 190. Les six corrections du douzième lot sont validées techniquement mais restent soumises à une validation pédagogique distincte avant usage avec les élèves ou publication Wix. La déclaration précédente ne vaut pas publication Wix et ne couvre pas les évolutions futures. Les publications GitHub sont journalisées séparément dans le tableau de suivi.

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

### Sources du septième lot

- Clause de non-concurrence : [Code du travail numérique, conditions de validité](https://code.travail.gouv.fr/fiche-service-public/quest-ce-quune-clause-de-non-concurrence), qui énumère les critères cumulatifs, la limitation dans le temps et l’espace, la protection des intérêts légitimes et la contrepartie financière. La fiche précise aussi que la contrepartie reste due en cas de démission ou de licenciement pour faute grave.
- Télétravail : [Code du travail, article L. 1222-9](https://code.travail.gouv.fr/code-du-travail/l1222-9), qui prévoit l’accord collectif ou, à défaut, la charte de l’employeur après avis du CSE, puis la formalisation de l’accord mutuel en l’absence de ces deux dispositifs.
- Prospection B2B : [CNIL, prospection commerciale électronique](https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique-sms-mms-et-automate-dappel), qui demande une information et une opposition simple et gratuite lorsque la sollicitation est en rapport avec la profession de la personne démarchée.
- Panier abandonné : [Mailchimp, conseils et délais](https://mailchimp.com/marketing-glossary/abandoned-cart/), qui recommande un premier e-mail sous 1 à 2 heures, [Klaviyo, création d’un flux](https://help.klaviyo.com/hc/fr-fr/articles/115002779411), qui recommande généralement 2 à 4 heures, et [Shopify, bonnes pratiques](https://www.shopify.com/blog/abandoned-cart-emails), qui propose aussi 2 à 4 heures en demandant d’affiner avec les statistiques de la boutique. La fourchette de 1 à 4 heures conservée dans le QCM est un repère pédagogique indicatif, pas une règle universelle.
- Clôture de projet : [Visual Paradigm, clôture et leçons apprises](https://skills.visual-paradigm.com/fr/docs/pmbok-essentials-for-beginners/pmbok-practices-explained/pmbok-project-closure-complete-guide/), qui présente la libération des ressources, la clôture des contrats, l’archivage et la capitalisation des enseignements.
- Cost Variance : [Project Management Institute, lecture de la valeur acquise](https://www.pmi.org/blog/earned-value-management), avec `CV = EV - AC` et l’interprétation d’un CV négatif comme un dépassement budgétaire.

### Sources du huitième lot

- Double clic : [DGCCRF, achats sur internet de façon sécurisée](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/comment-realiser-des-achats-sur-internet-de-facon-securisee), qui présente la vérification de la commande et la correction des erreurs avant la confirmation définitive.
- CSE : [Code du travail numérique, attributions du CSE](https://code.travail.gouv.fr/fiche-ministere-travail/cse-attributions), qui décrit l’expression collective des salariés et les consultations selon les attributions et l’effectif.
- Avantages comparatifs : [Britannica, comparative advantage](https://www.britannica.com/money/comparative-advantage), qui distingue l’avantage relatif et le coût d’opportunité de la seule productivité absolue.
- Retour d’expérience, capitalisation et équipe projet : [Visual Paradigm, clôture et leçons apprises](https://skills.visual-paradigm.com/fr/docs/pmbok-essentials-for-beginners/pmbok-practices-explained/pmbok-project-closure-complete-guide/), qui présente l’analyse des enseignements, l’archivage des actifs de processus et la libération des ressources.

### Sources du neuvième lot

- Responsabilité du commettant : [Petroff Avocats, responsabilité du commettant du fait des préposés](https://www.petroff.law/bibliotheque/responsabilite-du-commettant-du-fait-de-ses-preposes), qui confirme que l’absence de faute de surveillance ne suffit pas et que l’exonération repose sur l’abus de fonctions.
- Devoir de vigilance : [Direction des affaires juridiques, devoir de vigilance des entreprises](https://www.economie.gouv.fr/daj/lettre-de-la-daj-le-devoir-de-vigilance-des-entreprises-en-matiere-de-durabilite-rapport-de), qui présente le plan destiné à prévenir les atteintes graves aux droits humains, à la santé, à la sécurité et à l’environnement.
- Politique passive de l’emploi : [Commission européenne, base de données sur les politiques du marché du travail](https://employment-social-affairs.ec.europa.eu/policies-and-activities/analysis-evaluation-impact-assessment-and-databases/databases-and-indicators/labour-market-policies-lmp-database_fr), qui distingue les mesures d’activation du soutien financier compensant une perte de salaire ou facilitant le départ anticipé à la retraite.
- GEPP : [Code du travail numérique, gestion prévisionnelle de l’emploi et des compétences](https://code.travail.gouv.fr/fiche-ministere-travail/gestion-previsionnelle-de-lemploi-et-des-competences-gpec), qui décrit l’adaptation prospective des emplois, effectifs et compétences à la stratégie et aux évolutions de l’entreprise.
- FRNG : [Sage, BFR et fonds de roulement net global](https://www.sage.com/fr-fr/blog/glossaire/besoin-en-fonds-roulement-definition/), avec `FRNG = Ressources stables – Emplois stables`.
- BFR : [Bpifrance Création, besoin en fonds de roulement](https://bpifrance-creation.fr/besoin-fonds-roulement-bfr) et [Sage, BFR et FRNG](https://www.sage.com/fr-fr/blog/glossaire/besoin-en-fonds-roulement-definition/), qui relient le BFR aux décalages entre dépenses et recettes, aux stocks, aux créances clients et au crédit fournisseur.

### Sources du dixième lot

- Effet de réseau direct : [OCDE, The evolving concept of market power in the digital economy](https://one.oecd.org/document/DAF/COMP(2022)5/en/pdf), paragraphe 22, qui décrit l’augmentation de la valeur d’un service numérique avec son usage pour les effets directs, et [Loi de Metcalfe](https://fr.wikipedia.org/wiki/Loi_de_Metcalfe), qui présente la modélisation quantitative et ses critiques. La réponse conservée décrit le mécanisme qualitatif, sans présenter la proportion `n²` comme une garantie.
- Réintermédiation : [Fiche CEJM, Réintermédiation](https://www.cejm.fr/notion/reintermediation) et [AlloSTMG, Réintermédiation dans la distribution numérique](https://www.allostmg.fr/reponses/qu-est-ce-que-la-reintermediation-dans-la-distribution-numerique), qui décrivent l’apparition de nouveaux intermédiaires numériques et distinguent la mise en relation de l’achat-revente.
- Capacité d’Autofinancement : [Bpifrance Création, Capacité d’autofinancement](https://bpifrance-creation.fr/capacite-dautofinancement), qui relie les ressources générées par l’activité au financement des investissements, au remboursement des emprunts et au renforcement de la trésorerie.
- Franchise commerciale : [Fédération Française de la Franchise, La franchise c’est quoi ?](https://www.franchise-fff.com/entreprendre/la-franchise-c-est-quoi/) et [BNP Paribas Professionnels, Franchise : définition et notions essentielles](https://mabanquepro.bnpparibas/fr/vos-besoins-pro/votre-activite/franchise/definition), qui confirment l’indépendance des entreprises, les signes de ralliement, le savoir-faire secret, l’assistance et la rémunération du franchiseur.
- Industrie 4.0 : [Commission européenne, Digitising European Industry](https://digital-strategy.ec.europa.eu/en/library/digitising-european-industry-roundtable-commissioner-oettinger-and-key-industry-leaders-18), qui associe l’Industrie 4.0 au big data, à l’IoT, à la robotique et aux systèmes cyber-physiques, et [Industrial AI blueprint](https://commission.europa.eu/topics/artificial-intelligence/industrial-ai-blueprint_en), qui documente l’intégration de l’IA dans les usines et la fabrication avancée.
- Économie circulaire : [ADEME, Économie circulaire : définition, enjeux et concepts](https://economie-circulaire.ademe.fr/economie-circulaire), qui présente l’écoconception, l’allongement de la durée d’usage, le réemploi, la réparation, la réutilisation et le recyclage.

### Sources du onzième lot

- CMS headless : [Contentful, Headless CMS explained](https://www.contentful.com/headless-cms/), qui sépare la gestion des contenus dans le back-end de leur présentation dans le frontend et relie ces couches par des API.
- Différence UX/UI : [Nielsen Norman Group, The Definition of User Experience](https://www.nngroup.com/articles/definition-user-experience/), qui distingue l’expérience globale de l’interface, et [HubSpot, UX vs. UI](https://blog.hubspot.com/marketing/ux-vs-ui), qui décrit le parcours et le ressenti pour l’UX ainsi que les éléments visuels pour l’UI.
- Accessibilité numérique : [W3C WAI, contraste minimal](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) et [W3C WAI, contenus non textuels](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html), qui demandent respectivement un contraste suffisant et des alternatives textuelles équivalentes, avec les exceptions prévues.
- Robots.txt : [Google Search Central, Présentation du fichier robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=fr), qui décrit la gestion de l’exploration et précise les limites concernant l’indexation et la protection des contenus.
- Coût d’Acquisition Client : [HubSpot France, calcul du CAC](https://blog.hubspot.fr/sales/cout-acquisition-client), avec la formule `(coûts commerciaux + coûts marketing) / nouveaux clients acquis`.
- Attribution linéaire : [Aide Google Analytics, modèles d’attribution](https://support.google.com/analytics/answer/1662518?hl=fr-AT), qui répartit le crédit à parts égales entre les points de contact. Cette source décrit le modèle conceptuel, sans affirmer sa disponibilité actuelle dans GA4.

### Sources du douzième lot

- Modification du contrat de travail : [Code du travail numérique, La modification du contrat de travail](https://code.travail.gouv.fr/fiche-ministere-travail/la-modification-du-contrat-de-travail?q=avenant%20au%20contrat%20de%20travail), qui distingue la modification d’un élément essentiel nécessitant l’accord du salarié du simple changement des conditions de travail relevant du pouvoir de direction.
- Licenciement économique : [Code du travail numérique, article L. 1233-3](https://code.travail.gouv.fr/code-du-travail/l1233-3) et [définition du licenciement pour motif économique](https://code.travail.gouv.fr/fiche-ministere-travail/la-definition-du-licenciement-pour-motif-economique?q=PSE), qui présentent les motifs non inhérents au salarié et les causes économiques, technologiques, organisationnelles ou de cessation d’activité.
- Innovation de procédé : [Ministère de l’Économie, FACILECO, La fonction Recherche & Développement](https://www.economie.gouv.fr/facileco/la-fonction-recherche-developpement), qui présente les cinq formes d’innovation de Schumpeter, [Insee, Innovation](https://www.insee.fr/fr/metadonnees/definition/c1182) et [Insee, L’innovation dans les entreprises en 2022](https://www.insee.fr/fr/statistiques/8627506), qui distinguent les produits des procédés de production, distribution, organisation ou marketing.
- Domination par les coûts : [Stratégies génériques de Porter](https://fr.wikipedia.org/wiki/Strat%C3%A9gies_g%C3%A9n%C3%A9riques_de_Porter), qui distingue la domination par les coûts, la différenciation et la focalisation, et présente les leviers de réduction des coûts dans la chaîne de valeur.
- Protectionnisme éducateur : [Encyclopaedia Britannica, Friedrich List](https://www.britannica.com/money/Friedrich-List) et [Protectionnisme éducateur](https://fr.wikipedia.org/wiki/Protectionnisme_%C3%A9ducateur), qui présentent la protection tarifaire des industries naissantes, son caractère temporaire et ciblé, ainsi que l’absence de succès garanti.
- Délocalisation : [Insee, Délocalisation](https://www.insee.fr/fr/metadonnees/definition/c2376) et [Insee, Externalisations, délocalisations et sous-traitance en 2012](https://www.insee.fr/fr/statistiques/1892857). La réponse conservée décrit un cas concret avec fermeture et transfert, tandis que la définition générale de l’Insee couvre tout transfert total ou partiel d’activité vers l’étranger. La notice d’enquête précise aussi qu’une nouvelle ligne à l’étranger sans réduction de l’activité en France n’est pas comptée comme une délocalisation dans ce dispositif statistique.

### Signalements pédagogiques validés

L’enseignant a déclaré le 31 décembre 2026 que sa validation couvrait également ces trois signalements. Ils sont donc consignés comme validés dans leur forme actuelle, sans modification du quiz dans ce jalon documentaire. Toute révision ultérieure devra faire l’objet d’une nouvelle validation.

- Ligne 64, préjudice écologique : l’énoncé mentionne l’article 1246 alors que la définition reproduite correspond à l’article 1247. [Doctrine, article 1247 du Code civil](https://www.doctrine.fr/l/texts/codes/LEGITEXT000006070721/articles/LEGIARTI000033019111). La question n’a pas été modifiée dans les neuvième à douzième lots et son contenu actuel est couvert par la validation déclarée.
- Ligne 69, RSE : la formulation reprise dans le QCM correspond à l’ancienne définition volontaire, alors que [la page actuelle de la Commission européenne](https://single-market-economy.ec.europa.eu/industry/sustainability/corporate-sustainability-and-responsibility_en?prefLang=sk) présente un référentiel actualisé de conduite responsable. Le contenu actuel est couvert par la validation déclarée, sans modification dans les neuvième à douzième lots.
- Ligne 190, Quality Score : la règle associe directement le niveau de qualité au coût par clic, alors que [l’Aide Google Ads](https://support.google.com/google-ads/answer/6167118?hl=fr-001) le présente comme un outil de diagnostic non pris en compte pour les enchères publicitaires. La question n’a pas été modifiée dans les onzième et douzième lots et son contenu actuel est couvert par la validation déclarée.

## Limites

- Aucun test d’import réel dans Wix n’a été effectué.
- Aucun test navigateur, iPhone, iPad ou TBI n’a été effectué.
- Les scripts médias n’ont pas été exécutés avec un véritable `assets/media-bank.js`, car ce fichier validé n’est pas disponible.
- L’exactitude pédagogique des 250 questions n’a pas été intégralement revérifiée. L’enseignant a néanmoins déclaré le 31 décembre 2026 valider les 64 questions corrigées dans les onze premiers lots et les trois signalements des lignes 64, 69 et 190. Les six questions corrigées dans le douzième lot restent à valider pédagogiquement séparément. Cette validation ne couvre pas les corrections ou évolutions futures et ne constitue pas une autorisation de publication Wix.

## Fichiers exclus

- Les Google Docs dont le contenu indique « Brouillon V1.0 » et « en attente de validation », même lorsque leur titre contient le mot « Validation ».
- Les notebooks qui ne sont pas marqués comme validés.
- Les doublons et anciennes banques d’archives.
- Le code miroir contenant des liens Google Docs génériques et des URLs audio `placeholder`.
