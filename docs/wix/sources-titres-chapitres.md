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

## Rappel de périmètre

- Aucune écriture dans le dépôt au-delà de ce constat : pas de `chapter-titles.js`, pas de fiche régénérée, pas de ligne de titre importée dans `VALIDATION.md`.
- Les intitulés ci-dessus sont observés et cités ; les correspondances chapitre de la banque vers document source (par exemple ch05 CEJM vers le document portant la case cochée) restent à établir lors du lot J.
- Le lot J demeure soumis à la décision X07 du pilote : autoriser ou refuser l'import des archives Drive.
