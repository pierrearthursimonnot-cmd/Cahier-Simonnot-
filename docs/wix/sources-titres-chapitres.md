# Inventaire des sources de titres de chapitres — lecture seule

Relevé du 31 décembre 2026, en préparation du lot J (`Tableau de Bord V5`, tâches J01 à J03 et blocage X07). Le lot J reste **bloqué sur décision du pilote** : aucun `assets/chapter-titles.js` n'a été créé, aucune fiche régénérée, aucun contenu importé. Ce document consigne uniquement où les intitulés observés se trouvent, avec leur source, pour rendre l'exécution immédiate en cas d'autorisation.

Banque concernée : `assets/quiz-bts.js` porte 25 chapitres sans intitulé — `bts-cejm` ch01 à ch12, `bts-ndrc` ch01 à ch08, `bts-sam` ch01 à ch05 (`node --test` et `docs/wix/volumes.csv` le confirment). Outils utilisés : `Google Drive — search_files` et `read_file_content` ; chaque constat cite le document lu.

## bts-cejm — 12 chapitres attendus

Source observée : dossier Drive « BTS - NDRC et GPME - ECM Nancy » (dans « MES COURS »), contenant douze documents `BTS CEJM - CH1` à `BTS CEJM : CH12` (Google Docs). Chaque document est une fiche d'évaluation par chapitre et porte la progression annuelle du cycle ; la progression listée compte **treize** chapitres là où le plan en attend douze — écart à signaler, non arbitré.

Intitulés observés dans la progression annuelle (relevés identiques dans les douze documents) :

1. Chapitre 1 : Les agents économiques et leurs relations avec l'entreprise
2. Chapitre 2 : Le fonctionnement des marchés et les mécanismes concurrentiels
3. Chapitre 3 : Les relations contractuelles et la sécurisation des échanges
4. Chapitre 4 : Les finalités, les parties prenantes et la performance de l'entreprise
5. Chapitre 5 : L'intervention de l'État et les finalités des politiques économiques
6. Chapitre 6 : Les politiques économiques conjoncturelles et structurelles
7. Chapitre 7 : La régulation des marchés par le droit et les autorités administratives
8. Chapitre 8 : L'environnement global de l'entreprise et la dynamique concurrentielle
9. Chapitre 9 : Les facteurs et les choix de production
10. Chapitre 10 : Le choix d'une structure juridique adaptée au projet d'entreprise
11. Chapitre 11 : La gestion des risques et la responsabilité civile et pénale de l'entreprise
12. Chapitre 12 : L'organisation des ressources humaines et le management opérationnel
13. Chapitre 13 : Le financement de l'exploitation et des investissements (au-delà des 12 chapitres du plan)

## bts-ndrc — 8 chapitres attendus

Deux séries concurrentes observées ; le choix entre elles n'est pas arbitré ici.

**Série A — Bloc 2 (E5), architecture WordPress.** Dossier Drive « BTS NDRC », trois documents Google portant les intitulés des modules 1 à 4 dans leur progression :

1. Module 1 : Architecture du CMS WordPress, paramétrage stratégique du Back-Office et structuration d'un site vitrine commercial (4h)
2. Module 2 : Production éditoriale avec Gutenberg, stratégie de contenu (Inbound Marketing) et référencement naturel (SEO) (4h)
3. Module 3 : Génération de prospects (formulaires, Call-To-Action), modération de la relation client et conformité juridique (RGPD, mentions légales)
4. Module 4 : Animation d'un site marchand avec l'extension WooCommerce et préparation à l'épreuve pratique E5 (6h)

Les modules 5 à 8 ne sont pas observés dans les dossiers explorés à ce jour.

**Série B — session 2027, sept chapitres.** Document Google « COURS BTS NDRC DIGITALISATION E5 2026 » (dossier « COURS » du projet Portail Site Web). Intitulés observés :

1. Chapitre 1 : L'écosystème digital, le parcours client omnicanal et les modèles de distribution
2. Chapitre 2 : La relation client à distance (RCD) et l'assistance omnicanale
3. Chapitre 3 : L'animation de l'espace commercial digital (CMS WordPress/PrestaShop & SEO)
4. Chapitre 4 : L'acquisition de trafic et la prospection digitale
5. Chapitre 5 : Réseaux sociaux, Social Selling et E-réputation
6. Chapitre 6 : La gestion de la donnée client et l'outil CRM
7. Chapitre 7 : Analyse et pilotage de la performance digitale (Webanalyse et KPI)

Écart : le plan attend huit chapitres ; les deux séries observées en comptent respectivement quatre titrés (sur huit annoncés) et sept. Aucun des deux jeux ne couvre ch01 à ch08 tel quel.

## bts-sam — 5 chapitres attendus

Source observée : document Google unique « COURS - GESTION DE PROJET - ANNEE 1 BTS SAM CDF SIMONNOT 25 26 » (dossier « BTS SAM 1 ERE ANNEE CHARLES DE FOUCAULT » dans « MES COURS »). Deux séries d'intitulés y coexistent :

- Progression pédagogique : Chapitre 1 : Introduction à la gestion de projet ; Chapitre 2 : Préparation du projet (Formaliser le cadre du projet) ; Chapitre 3 : Veille informationnelle liée au projet ; Chapitre 4 : Conduite du projet (Suivi et contrôle) ; Chapitre 5 : Clôture du projet (Évaluation et bilan).
- Titres par module : ch01 « Cadrage du projet, triangle Qualité-Coût-Délai (QCD) et Cahier des Charges Fonctionnel » ; ch02 « Gouvernance de projet, articulation MOA / MOE et matrice RACI » ; ch03 « Planification opérationnelle : WBS, diagramme de Gantt, réseau PERT et chemin critique » ; ch04 « Budgétisation prévisionnelle, provision pour aléas et cartographie des risques » ; ch05 « Conduite du changement (modèle de Kotter), clôture REX et posture Jury E5 SAM ».

Le choix de la série (et la règle « libellé dérivé de l'identifiant, aucun titre inventé » de `collections.csv`) reste à trancher à l'exécution du lot J.

## Correspondance chNN vers intitulé : non établissable sans arbitrage

Après autorisation X07 du 31 décembre 2026, l'extraction a été poussée jusqu'à la vérification de la correspondance entre les identifiants `chNN` de `assets/quiz-bts.js` et les intitulés observés. Elle n'est pas établissable sans invention ; le lot J s'arrête donc ici, conformément à la règle « ce qui n'est pas observé est écrit non observé ».

Écarts constatés (thèmes des deux premières questions de chaque chapitre de la banque, comparés aux intitulés ci-dessus) :

- **bts-cejm** : la banque suit une rotation droit / économie / management (ch01 agents économiques et parties prenantes, ch02 article 1112 du Code civil et rupture des négociations, ch03 externalités et biens publics, ch04 configurations organisationnelles de Mintzberg, ch05 responsabilité civile art. 1242, ch06 effets de réseau, ch07 marchés concurrentiels et chômage, ch08 GRH et Herzberg, ch09 droit du travail, ch10 analyse financière, ch11 innovation et État, ch12 SWOT et Porter). L'ordre de la progression observée est différent (ch02 de la banque relève de l'intitulé 3, ch03 de l'intitulé 2, ch04 des intitulés 8 ou 12) et plusieurs intitulés (6, 7, 9, 10, 11, 12) ne recouvrent pas un à un les thèmes de la banque.
- **bts-sam** : ch01 correspond à l'intitulé observé (cadrage, QCD, cahier des charges), mais ch02 (WBS et planification opérationnelle) relève de l'intitulé 3 observé, ch03 (optimisation et nivellement des ressources) et ch04 (écoute active, assertivité — thème absent des intitulés observés) n'ont pas d'intitulé établi, ch05 (comité de pilotage, suivi d'exécution) recouvre l'intitulé 4.
- **bts-ndrc** : aucune des deux séries observées ne se recouvre par l'ordre ni par le nombre (8 chapitres attendus, 4 modules titrés d'un côté, 7 chapitres de l'autre).

Conséquence : produire `assets/chapter-titles.js` exigerait d'apparier chaque `chNN` à un intitulé, c'est-à-dire un arbitrage pédagogique du même type que X06, hors de portée d'une session sans décision. Options à trancher par le pilote : arbitrer la correspondance chapitre par chapitre depuis les documents sources, aligner la banque sur l'ordre d'une des séries observées, ou maintenir « Chapitre NN ». Le présent inventaire et le tableau de bord restent la preuve d'exécution de la partie lecture seule du lot J.

## Aide à l'arbitrage — constats observés, propositions non appliquées

Tableau soumis à l'arbitrage du pilote. Colonne « énoncés » : extraits verbatim des deux premières questions de chaque chapitre de `assets/quiz-bts.js` (source dépôt). Colonne « candidats » : intitulés observés ci-dessus (source Drive) qui pourraient correspondre, avec le signe `?` quand la correspondance n'est pas certaine et « aucun » quand aucun intitulé observé ne couvre le thème. Rien de tout cela n'est appliqué : pas de `chapter-titles.js`, pas de fiche régénérée.

| Banque | Énoncés (extraits, `assets/quiz-bts.js`) | Candidats (source Drive) |
| --- | --- | --- |
| cejm ch01 | Drucker, finalité première de l'entreprise ; parties prenantes (Freeman) | Intitulé 1 ? ; intitulé 4 ? (finalités, parties prenantes) |
| cejm ch02 | Article 1112 du Code civil ; rupture fautive des négociations précontractuelles | Intitulé 3 ? (relations contractuelles) — décalé d'un rang |
| cejm ch03 | GES sans compensation ; bien public pur | Intitulé 2 ? (marchés et mécanismes concurrentiels) |
| cejm ch04 | Mécanismes de coordination de Mintzberg ; configurations organisationnelles | Intitulé 12 ? (management opérationnel) |
| cejm ch05 | Responsabilité civile contractuelle ; article 1242 alinéa 5 | Intitulé 11 ? (responsabilité civile et pénale) |
| cejm ch06 | Effet de réseau (Metcalfe) ; désintermédiation | Aucun : l'économie numérique n'apparaît pas dans les intitulés observés |
| cejm ch07 | Salaire d'équilibre néoclassique ; chômage structurel | Intitulé 2 ou 6 ? (marchés ; politiques conjoncturelles) |
| cejm ch08 | GEPP ; facteurs moteurs de Herzberg | Intitulé 12 ? (organisation des ressources humaines) |
| cejm ch09 | Évolution du contrat de travail ; refus de changement | Aucun : le droit du travail n'apparaît pas dans les intitulés observés |
| cejm ch10 | FRNG par analyse fonctionnelle ; égalité trésorerie | Intitulé 13 ? (financement de l'exploitation et des investissements) |
| cejm ch11 | Innovation de produit (Schumpeter) ; délivrance des brevets | Intitulé 6 ? (politiques structurelles) |
| cejm ch12 | SWOT ; domination par les coûts (Porter) | Aucun net : ni la stratégie (SWOT, Porter) ni l'intitulé 8 ne se recouvrent clairement |
| ndrc ch01 | Distribution continue ; ATAWADAC | Série B, intitulé 1 ? (écosystème digital, parcours omnicanal) |
| ndrc ch02 | CMS headless ; CMS e-commerce open-source | Série B, intitulé 3 ? (CMS WordPress/PrestaShop) ; série A, module 1 ? (architecture WordPress) |
| ndrc ch03 | Trois piliers SEO ; balise title | Série B, intitulé 3 ? ; série A, module 2 ? (SEO) |
| ndrc ch04 | Quatre phases Inbound Marketing ; buyer persona | Série A, module 2 ? (Inbound) ; série B, intitulé 4 ? (acquisition, prospection) |
| ndrc ch05 | Zero-party data ; third-party data | Série B, intitulé 6 ? (donnée client, CRM) |
| ndrc ch06 | Lead nurturing ; hard bounce / soft bounce | Série A, module 3 ? (génération de prospects) ; série B, intitulé 4 ? |
| ndrc ch07 | Relance téléphonique ; SONCAS | Série B, intitulé 2 ? (relation client à distance) |
| ndrc ch08 | Équation du CA e-commerce ; taux de rebond | Série B, intitulé 7 ? (webanalyse, KPI) |
| sam ch01 | Définition AFNOR d'un projet ; triangle d'or | Intitulé ch01 ? (cadrage, QCD, cahier des charges) |
| sam ch02 | WBS ; jalons (milestones) | Intitulé ch03 ? (WBS, Gantt, PERT) — décalé d'un rang |
| sam ch03 | Lissage ; nivellement des ressources | Intitulé ch03 ? (planification opérationnelle) — chevauche ch02 |
| sam ch04 | Écoute active ; assertivité | Aucun : aucun intitulé observé ne couvre la communication professionnelle |
| sam ch05 | COPIL vs comité de projet ; écart de coût | Intitulé ch04 ? (conduite du projet, suivi et contrôle) |

Constat général qui découle du tableau : même arbitré, le jeu d'intitulés observé ne couvre pas tous les thèmes de la banque (économie numérique, droit du travail, communication professionnelle pour CEJM et SAM). L'option « aligner la banque sur une série » laisserait des chapitres sans intitulé ; il faudrait soit compléter les sources, soit garder « Chapitre NN » pour ces chapitres.

## Le référentiel éditorial de la banque — 25 intitulés explicites (nouvelle source observée)

Document Drive « Banque Quiz Lot 3 — Pôle BTS (25 Chapitres • 250 QCM) — Validation » (dossier Archives du projet Portail Site Web). Son en-tête se présente comme le « Référentiel éditorial V2 anonymisé pour encodage assets/quiz-bts.js » et porte la mention « Brouillon V1.0 complet — En attente de validation avant encodage JS » : document exclu du ramassage de contenu par la règle des « Fichiers exclus » de `VALIDATION.md`, mais c'est la source documentée de la banque et il porte les intitulés les plus proches d'elle, chacun étiqueté explicitement :

| Parcours | Intitulés du référentiel (verbatim) |
| --- | --- |
| cejm ch01 | Thème 1 : L'intégration de l'entreprise dans son environnement économique et contractuel |
| cejm ch02 | Thème 1 : Finalités de l'entreprise, parties prenantes et logiques entrepreneuriale / managériale |
| cejm ch03 | Thème 2 : La régulation de l'activité économique par l'État et les AAI |
| cejm ch04 | Thème 2 : L'environnement international, européen et les politiques d'ouverture |
| cejm ch05 | Thème 3 : Le choix de la structure juridique et la gouvernance de l'entreprise |
| cejm ch06 | Thème 3 : L'organisation des ressources, les configurations structurelles et la maîtrise des risques |
| cejm ch07 | Thème 4 : L'impact du numérique sur la création de valeur, les marchés et le management |
| cejm ch08 | Thème 4 : La protection des actifs immatériels et la conformité juridique du numérique |
| cejm ch09 | Thème 5 : Les mutations du travail et le cadre juridique de la relation d'emploi |
| cejm ch10 | Thème 5 : La GEPP (ex-GPEC), la motivation, la marque employeur et le dialogue social |
| cejm ch11 | Thème 6 : Diagnostic stratégique 360°, choix stratégiques et financement du développement |
| cejm ch12 | Thème 6 : Croissance durable, RSE, CSRD et méthodologie Jury de l'épreuve E3 |
| ndrc ch01 | Architecture E-Commerce, CMS et parcours client omnicanal |
| ndrc ch02 | Référencement naturel SEO, sémantique et données structurées JSON-LD |
| ndrc ch03 | Référencement payant SEA, Display et Social Ads |
| ndrc ch04 | Inbound Marketing, Content Marketing et Social Selling |
| ndrc ch05 | CRM, Marketing Automation, segmentation RFM et Emailing |
| ndrc ch06 | Web Analytics, KPIs e-commerce, CAC et LTV |
| ndrc ch07 | Cadre juridique du digital, RGPD/CNIL et vente à distance |
| ndrc ch08 | Méthodologie et attendus Jury de l'épreuve E5 (E5A écrit & E5B pratique CMS) |
| sam ch01 | Cadrage du projet, triangle QCD et cahier des charges fonctionnel |
| sam ch02 | Gouvernance de projet, MOA / MOE et matrice RACI |
| sam ch03 | Planification opérationnelle : WBS, Gantt, PERT et chemin critique |
| sam ch04 | Budgétisation, cartographie des risques et pilotage |
| sam ch05 | Conduite du changement, clôture REX et soutenance Jury E5 SAM |

### Preuves de divergence entre la banque et ce référentiel

L'appariement mécanique des deux jeux (4-grammes normalisés des questions de la banque recherchés dans le texte de chaque chapitre du référentiel) n'est pas concluant, et trois constats l'établissent :

1. **Permutation observée** : ch01 de la banque porte sur Drucker, Freeman et Chandler (finalités, parties prenantes — l'intitulé ch02 du référentiel), quand ch01 du référentiel porte sur les négociations et contrats précontractuels (articles 1112-1, 1128, clauses — le thème de ch02 de la banque). L'ordre des deux premiers chapitres est inversé entre les deux sources.
2. **Contenus absents du référentiel** : les jetons les plus distinctifs de la banque — « Metcalfe » (cejm ch06), « ATAWADAC » (ndrc ch01), « AMDEC » (sam ch03) — n'apparaissent, dans tout le Drive, que dans les copies de `quiz-bts.js` et jamais dans le référentiel (recherche plein texte du 31 décembre 2026). Une partie de la banque a donc été écrite au-delà du référentiel (corrections des lots 2 à 15).
3. **Ressemblances localisées** : quelques chapitres s'apparient nettement (cejm ch10 vers l'intitulé « financement du développement », ndrc ch03 vers « Référencement naturel SEO »), les autres ne se recouvrent pas de façon tranchée.

Conséquence : appliquer les intitulés du référentiel à la banque telle quelle produirait des libellés partiellement faux (ch01 et ch02 au minimum). C'est un arbitrage pédagogique : reprendre les intitulés du référentiel en corrigeant la correspondance, ou maintenir « Chapitre NN ». Rien n'est appliqué.

## Rappel de périmètre

- Aucune écriture pédagogique dans le dépôt : pas de `chapter-titles.js`, pas de fiche régénérée, aucun intitulé importé dans la banque ou `VALIDATION.md`.
- Les intitulés ci-dessus sont observés et cités ; rien n'a été inventé, réordonné ni apparié.
