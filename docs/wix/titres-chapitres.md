# X07 — Intitulés de chapitres sourcés et traçabilité

Date : 2027-01-01. Portée : fiches de révision (`bts-cejm.html`, `bts-ndrc.html`, `bts-sam.html`) et kit CMS (`docs/wix/chapitres.csv`).

## Source et méthode

- **Source unique** : référentiel éditorial « Banque Quiz Lot 3 » (Archives Drive, dossier `1Lwi9DBUVD_FBIh8S-eRs5LwoIELpPlvd`, document `1B-lR75egHWSSdEDLRO8OU2taghIJ3-S1dWyBmINtmio`), lu en lecture seule via le connecteur Google Drive (export texte du document). Il comporte 25 intitulés : CEJM ch01–ch12, NDRC module 1–8, SAM ch01–ch05.
- **Appariement** : par jetons distinctifs extraits de chaque chapitre de la banque (`assets/quiz-bts.js`) et comptés dans le texte du référentiel. Un appariement est retenu quand le jeton dominant est net ; à égalité ou en conflit, l'arbitrage se fait à la lecture des 10 questions du chapitre.
- **Règle anti-invention** : un titre appliqué est soit l'intitulé référentiel complet (préfixe « Thème N : » retiré), soit un **segment verbatim** de cet intitulé (initiale capitalisée). Aucun autre mot n'est ajouté. La suite de tests `tests/chapter-titles-tests.mjs` vérifie mécaniquement que chaque titre appliqué est un segment exact de l'intitulé cité ci-dessous.
- **Chapitres sans titre fidèle** : quand aucun intitulé du référentiel ne couvre la majorité du contenu du chapitre banque, aucun titre n'est appliqué ; la fiche affiche « Chapitre NN ». C'est le cas de 4 chapitres sur 25 (motifs dans le tableau).

## Divergences structurelles constatées (banque vs référentiel)

- CEJM : la banque a un chapitre « responsabilité civile et pénale » (ch05) que le référentiel Archives n'a pas, et un chapitre hybride innovation/PI/stratégie/durable (ch11) recoupant trois intitulés sans majorité.
- CEJM : deux chapitres banque de travail (ch07 économie du travail, ch09 droit du travail) correspondent à un seul intitulé référentiel (ch09) ; l'intitulé a été **scindé en segments verbatim**.
- CEJM : idem pour ch10 (financement) et ch12 (stratégie) face à l'intitulé ch11 « Diagnostic stratégique 360°, choix stratégiques et financement du développement ».
- NDRC : les modules 1 et 2 de la banque (omnicanal, e-commerce technique) correspondent à un seul intitulé référentiel (module 1), scindé en segments verbatim.
- NDRC : la relation client à distance opérationnelle (SONCAS, CROC, CSAT — ch07 banque) n'a pas d'équivalent ; le module 7 référentiel est juridique.
- SAM : la communication professionnelle (écoute active, assertivité, DESC — ch04 banque) est absente du référentiel.

## Tableau de traçabilité

| Chapitre banque | Décision | Intitulé référentiel (verbatim) | Segment retenu / motif |
|---|---|---|---|
| bts-cejm ch01 | Titre appliqué | Thème 1 : Finalités de l'entreprise, parties prenantes et logiques entrepreneuriale / managériale | Finalités de l'entreprise, parties prenantes et logiques entrepreneuriale / managériale |
| bts-cejm ch02 | Titre appliqué | Thème 1 : L'intégration de l'entreprise dans son environnement économique et contractuel | L'intégration de l'entreprise dans son environnement économique et contractuel |
| bts-cejm ch03 | Titre appliqué | Thème 2 : La régulation de l'activité économique par l'État et les AAI | La régulation de l'activité économique par l'État et les AAI |
| bts-cejm ch04 | Titre appliqué | Thème 3 : Le choix de la structure juridique et la gouvernance de l'entreprise | Le choix de la structure juridique et la gouvernance de l'entreprise |
| bts-cejm ch05 | Sans titre | aucun candidat fidèle | Responsabilité civile et pénale (art. 1242/1245/1246, devoir de vigilance, RSE) : aucun intitulé du référentiel ne couvre ce contenu |
| bts-cejm ch06 | Titre appliqué | Thème 4 : L'impact du numérique sur la création de valeur, les marchés et le management | L'impact du numérique sur la création de valeur, les marchés et le management |
| bts-cejm ch07 | Titre appliqué | Thème 5 : Les mutations du travail et le cadre juridique de la relation d'emploi | Les mutations du travail |
| bts-cejm ch08 | Titre appliqué | Thème 5 : La GEPP (ex-GPEC), la motivation, la marque employeur et le dialogue social | La GEPP (ex-GPEC), la motivation, la marque employeur et le dialogue social |
| bts-cejm ch09 | Titre appliqué | Thème 5 : Les mutations du travail et le cadre juridique de la relation d'emploi | le cadre juridique de la relation d'emploi |
| bts-cejm ch10 | Titre appliqué | Thème 6 : Diagnostic stratégique 360°, choix stratégiques et financement du développement | financement du développement |
| bts-cejm ch11 | Sans titre | aucun candidat fidèle | Chapitre hybride (innovation, brevets INPI, externalisation/franchise, industrie 4.0, économie circulaire) : aucun intitulé ne couvre la majorité des 10 questions |
| bts-cejm ch12 | Titre appliqué | Thème 6 : Diagnostic stratégique 360°, choix stratégiques et financement du développement | Diagnostic stratégique 360°, choix stratégiques |
| bts-ndrc ch01 | Titre appliqué | Architecture E-Commerce, CMS et parcours client omnicanal | parcours client omnicanal |
| bts-ndrc ch02 | Titre appliqué | Architecture E-Commerce, CMS et parcours client omnicanal | Architecture E-Commerce, CMS |
| bts-ndrc ch03 | Titre appliqué | Référencement naturel SEO, sémantique et données structurées JSON-LD | Référencement naturel SEO, sémantique et données structurées JSON-LD |
| bts-ndrc ch04 | Titre appliqué | Inbound Marketing, Content Marketing et Social Selling | Inbound Marketing, Content Marketing et Social Selling |
| bts-ndrc ch05 | Titre appliqué | Cadre juridique du digital, RGPD/CNIL et vente à distance | Cadre juridique du digital, RGPD/CNIL et vente à distance |
| bts-ndrc ch06 | Titre appliqué | CRM, Marketing Automation, segmentation RFM et Emailing | CRM, Marketing Automation, segmentation RFM et Emailing |
| bts-ndrc ch07 | Sans titre | aucun candidat fidèle | Relation client à distance opérationnelle (SONCAS, CROC, CSAT, FCR) : le module 7 référentiel est juridique, aucun intitulé ne couvre ce contenu |
| bts-ndrc ch08 | Titre appliqué | Web Analytics, KPIs e-commerce, CAC et LTV | Web Analytics, KPIs e-commerce, CAC et LTV |
| bts-sam ch01 | Titre appliqué | Gouvernance de projet, MOA / MOE et matrice RACI | Gouvernance de projet, MOA / MOE et matrice RACI |
| bts-sam ch02 | Titre appliqué | Planification opérationnelle : WBS, Gantt, PERT et chemin critique | Planification opérationnelle : WBS, Gantt, PERT et chemin critique |
| bts-sam ch03 | Titre appliqué | Budgétisation, cartographie des risques et pilotage | Budgétisation, cartographie des risques et pilotage |
| bts-sam ch04 | Sans titre | aucun candidat fidèle | Communication professionnelle (écoute active, assertivité, DESC, QQOQCP) : absente des intitulés du référentiel |
| bts-sam ch05 | Titre appliqué | Conduite du changement, clôture REX et soutenance Jury E5 SAM | Conduite du changement, clôture REX et soutenance Jury E5 SAM |

## Arbitrages notables

- **bts-cejm ch01 ↔ ch02** : la banque inverse les deux chapitres du Thème 1 du référentiel (jetons : finalités/parties prenantes/Drucker/Freeman dans ch01 banque ; articles 1112/1128/1130/1217 du Code civil dans ch02 banque). Les titres suivent le **contenu** de la banque, pas son rang.
- **Segments scindés** : pour les couples ch07/ch09 et ch10/ch12 (CEJM) et ch01/ch02 (NDRC), l'intitulé référentiel unique a été découpé à la conjonction « et » ; chaque segment reste verbatim.
- **Préfixe « Thème N : »** retiré des intitulés complets appliqués : il appartient au référentiel, pas à la fiche.
- **Non bijection** : l'appariement banque → référentiel n'est pas bijectif (chapitres fusionnés, scindés ou absents). C'est constaté et assumé : la règle retenue est la fidélité du titre au contenu, pas l'alignement des rangs.

## Parcours ajoutés le 1er janvier 2027 (ses-seconde, tstmg-droit, tstmg-eco)

Même méthode : intitulés verbatim, dossiers Drive cités dans `docs/wix/referentiel-editorial-source.md`. Chaque chapitre de ces banques a été construit pour l'intitulé correspondant : le titre appliqué est l'intitulé complet (préfixe « Chapitre N : » retiré).

| Chapitre banque | Décision | Intitulé référentiel (verbatim) | Segment retenu / motif |
|---|---|---|---|
| ses-seconde ch01 | Titre appliqué | Comment les économistes, les sociologues et les politistes raisonnent-ils et travaillent-ils ? | Comment les économistes, les sociologues et les politistes raisonnent-ils et travaillent-ils ? |
| ses-seconde ch02 | Titre appliqué | Comment la richesse se crée-t-elle et se répartit-elle ? | Comment la richesse se crée-t-elle et se répartit-elle ? |
| ses-seconde ch03 | Titre appliqué | Comment se forment les prix sur un marché ? | Comment se forment les prix sur un marché ? |
| ses-seconde ch04 | Titre appliqué | Comment devenons-nous des acteurs sociaux ? | Comment devenons-nous des acteurs sociaux ? |
| ses-seconde ch05 | Titre appliqué | Comment s'organise la vie politique ? | Comment s'organise la vie politique ? |
| ses-seconde ch06 | Titre appliqué | Quelles relations entre le diplôme, l'emploi et le salaire ? | Quelles relations entre le diplôme, l'emploi et le salaire ? |
| tstmg-droit ch01 | Titre appliqué | La formation du contrat | La formation du contrat |
| tstmg-droit ch02 | Titre appliqué | L'exécution du contrat | L'exécution du contrat |
| tstmg-droit ch03 | Titre appliqué | Le dommage réparable | Le dommage réparable |
| tstmg-droit ch04 | Titre appliqué | Les différents régimes de responsabilité | Les différents régimes de responsabilité |
| tstmg-droit ch05 | Titre appliqué | Le contrat de travail | Le contrat de travail |
| tstmg-droit ch06 | Titre appliqué | La rupture du contrat de travail | La rupture du contrat de travail |
| tstmg-droit ch07 | Titre appliqué | Les libertés individuelles et collectives des salariés | Les libertés individuelles et collectives des salariés |
| tstmg-droit ch08 | Titre appliqué | L'entreprise individuelle et la société commerciale | L'entreprise individuelle et la société commerciale |
| tstmg-droit ch09 | Titre appliqué | Le respect de la concurrence | Le respect de la concurrence |
| tstmg-droit ch10 | Titre appliqué | Les partenariats contractuels | Les partenariats contractuels |
| tstmg-eco ch01 | Titre appliqué | L'intervention de l'État | L'intervention de l'État |
| tstmg-eco ch02 | Titre appliqué | Défaillances des marchés et défaillances de l'État | Défaillances des marchés et défaillances de l'État |
| tstmg-eco ch03 | Titre appliqué | Les politiques économiques de l'État et de l'Europe | Les politiques économiques de l'État et de l'Europe |
| tstmg-eco ch04 | Titre appliqué | Les politiques sociales | Les politiques sociales |
| tstmg-eco ch05 | Titre appliqué | Activité et chômage | Activité et chômage |
| tstmg-eco ch06 | Titre appliqué | L'offre et la demande de travail | L'offre et la demande de travail |
| tstmg-eco ch07 | Titre appliqué | Politiques de l'emploi | Politiques de l'emploi |
| tstmg-eco ch08 | Titre appliqué | Les transformations du commerce mondial | Les transformations du commerce mondial |
| tstmg-eco ch09 | Titre appliqué | Des politiques commerciales divergentes | Des politiques commerciales divergentes |
| tstmg-eco ch10 | Titre appliqué | Une organisation mondiale pour gérer les différends | Une organisation mondiale pour gérer les différends |
| tstmg-eco ch11 | Titre appliqué | Les sources d'une croissance économique soutenable | Les sources d'une croissance économique soutenable |
| tstmg-eco ch12 | Titre appliqué | La réduction de la pauvreté et le rôle de l'éducation | La réduction de la pauvreté et le rôle de l'éducation |

| tstmg-msgn ch01 | Titre appliqué | Organisations et business models | Organisations et business models |
| tstmg-msgn ch02 | Titre appliqué | La création de valeur (valeur ajoutée, valeur perçue, valeur financière) | La création de valeur (valeur ajoutée, valeur perçue, valeur financière) |
| tstmg-msgn ch03 | Titre appliqué | Coûts, marges et seuil de rentabilité | Coûts, marges et seuil de rentabilité |
| tstmg-msgn ch04 | Titre appliqué | Bilan fonctionnel, BFR et financement | Bilan fonctionnel, BFR et financement |
| tstmg-msgn ch05 | Titre appliqué | GRH, motivation et QVCT | GRH, motivation et QVCT |
| tstmg-msgn ch06 | Titre appliqué | Transformation numérique, PGI/Cloud et intelligence artificielle | Transformation numérique, PGI/Cloud et intelligence artificielle |
| tstmg-msgn ch07 | Titre appliqué | Personnalisation de l'offre et marketing expérientiel | Personnalisation de l'offre et marketing expérientiel |
| tstmg-msgn ch08 | Titre appliqué | Politique de prix et distribution omnicanale | Politique de prix et distribution omnicanale |
| tstmg-msgn ch09 | Titre appliqué | Communication commerciale et éthique | Communication commerciale et éthique |
| tstmg-msgn ch10 | Titre appliqué | Performance globale, RSE et préparation au Grand Oral | Performance globale, RSE et préparation au Grand Oral |
| bts-ndrc-nego ch01 | Titre appliqué | Ciblage, profilage et qualification (BANT, CRM) | Ciblage, profilage et qualification (BANT, CRM) |
| bts-ndrc-nego ch02 | Titre appliqué | Préparation de la négociation (objectifs, marges de manœuvre, BATNA, OAV) | Préparation de la négociation (objectifs, marges de manœuvre, BATNA, OAV) |
| bts-ndrc-nego ch03 | Titre appliqué | Prise de contact, écoute active et découverte du besoin (SPIN) | Prise de contact, écoute active et découverte du besoin (SPIN) |
| bts-ndrc-nego ch04 | Titre appliqué | Argumentaire structuré (CAP/SONCASE) et traitement des objections (ADERA/CRAC) | Argumentaire structuré (CAP/SONCASE) et traitement des objections (ADERA/CRAC) |
| bts-ndrc-nego ch05 | Titre appliqué | Défense du prix par le ROI, concessions et verrouillage (closing) | Défense du prix par le ROI, concessions et verrouillage (closing) |
| bts-ndrc-nego ch06 | Titre appliqué | Suivi post-vente, up-selling/cross-selling, réclamations et LTV | Suivi post-vente, up-selling/cross-selling, réclamations et LTV |
| bts-ndrc-wp ch01 | Titre appliqué | Architecture CMS WordPress, réglages back-office, rôles et arborescence orientée UX | Architecture CMS WordPress, réglages back-office, rôles et arborescence orientée UX |
| bts-ndrc-wp ch02 | Titre appliqué | Édition Gutenberg, structuration sémantique et optimisation SEO on-page | Édition Gutenberg, structuration sémantique et optimisation SEO on-page |
| bts-ndrc-wp ch03 | Titre appliqué | Génération de prospects (formulaires, CTA), modération et conformité légale (LCEN/RGPD) | Génération de prospects (formulaires, CTA), modération et conformité légale (LCEN/RGPD) |
| bts-ndrc-wp ch04 | Titre appliqué | Déploiement marchand WooCommerce et simulation d'épreuve E5B | Déploiement marchand WooCommerce et simulation d'épreuve E5B |
| bts-sp3s ch01 | Titre appliqué | Premier accueil, écoute active et distinction demande explicite / besoin réel | Premier accueil, écoute active et distinction demande explicite / besoin réel |
| bts-sp3s ch02 | Titre appliqué | Co-construction du diagnostic partagé, autonomie et devis transparent (loi 2002-2) | Co-construction du diagnostic partagé, autonomie et devis transparent (loi 2002-2) |
| bts-sp3s ch03 | Titre appliqué | Logistique administrative, dossier usager informatisé et secret professionnel/RGPD santé | Logistique administrative, dossier usager informatisé et secret professionnel/RGPD santé |
| bts-sp3s ch04 | Titre appliqué | Coordination pluridisciplinaire, animation d'équipe et prévention des ruptures de parcours | Coordination pluridisciplinaire, animation d'équipe et prévention des ruptures de parcours |
| bts-sp3s ch05 | Titre appliqué | Inclusion numérique (FALC, illectronisme), gestion des réclamations et veille médico-sociale | Inclusion numérique (FALC, illectronisme), gestion des réclamations et veille médico-sociale |
| sup-paid-media ch01 | Titre appliqué | Du besoin business à l'objectif SMART et au plan média | Du besoin business à l'objectif SMART et au plan média |
| sup-paid-media ch02 | Titre appliqué | Protocole de lancement et contrôle technique initial (tracking, pixels, UTM, 24-72 h) | Protocole de lancement et contrôle technique initial (tracking, pixels, UTM, 24-72 h) |
| sup-paid-media ch03 | Titre appliqué | Maîtrise des KPI d'acquisition (CPM, CTR, CPC, CPL, CPA, ROAS, MER, LTV) | Maîtrise des KPI d'acquisition (CPM, CTR, CPC, CPL, CPA, ROAS, MER, LTV) |
| sup-paid-media ch04 | Titre appliqué | Pile d'outils d'analytics, attribution et tableaux de bord (Looker Studio) | Pile d'outils d'analytics, attribution et tableaux de bord (Looker Studio) |
| sup-paid-media ch05 | Titre appliqué | Optimisation continue (A/B testing créatifs, audiences, enchères, fatigue publicitaire) | Optimisation continue (A/B testing créatifs, audiences, enchères, fatigue publicitaire) |
| sup-paid-media ch06 | Titre appliqué | Ingénierie complète d'une campagne Meta Ads (Facebook/Instagram) | Ingénierie complète d'une campagne Meta Ads (Facebook/Instagram) |
| sup-paid-media ch07 | Titre appliqué | Ingénierie complète d'une campagne Google Ads (Search et Performance Max) | Ingénierie complète d'une campagne Google Ads (Search et Performance Max) |
| sup-paid-media ch08 | Titre appliqué | Campagnes TikTok Ads, conformité vie privée (Consent Mode) et étude de cas budgétaire | Campagnes TikTok Ads, conformité vie privée (Consent Mode) et étude de cas budgétaire |
