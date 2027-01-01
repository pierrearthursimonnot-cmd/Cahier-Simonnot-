# Paquet de collage manuel — portage Wix Studio

Contenu prêt à coller dans l'éditeur Wix, extrait **mot pour mot** des pages du dépôt le 31 décembre 2026. Aucune phrase n'est inventée : ce qui est dynamique dans le socle (recherche, lecteur de QCM, progression) est signalé comme fonction à recoder, pas comme texte. Les champs entre crochets de la page légale restent tels quels : ils se complètent avec l'identité réelle de l'éditeur, jamais avec une valeur fabriquée.

Ce paquet matérialise l'option « livrer un paquet de collage manuel » du blocage X02 du tableau de bord. Il ne choisit pas l'option : si un accès d'administration est accordé à la session, la voie API du runbook (`docs/wix/runbook-mcp.md`, `docs/wix/preparation-ecriture-cms.md`) reste disponible avec les mêmes données.

## 0. Réglages généraux

| Élément | Valeur à saisir | Source |
| --- | --- | --- |
| Nom du site affiché | Cahiers Simonnot | `index.html`, en-tête |
| SEO de chaque page | Titre, description, robots, `og:type`, `og:locale` : une ligne par page | `docs/wix/seo.csv` |
| Canonical et `og:url` | Attendre le domaine définitif (décision X05) : aucune URL absolue fictive | `docs/wix/seo.csv`, colonne canonical |
| Icônes et manifeste | `assets/icon.svg`, `assets/icons-sprite.svg`, `manifest.webmanifest` | `docs/wix/medias.csv` |

Navigation de l'accueil (quatre entrées, ancres obligatoires) : `Parcours` → `#parcours`, `Recherche` → `#recherche`, `Confidentialité` → `#confidentialite`, `Tableau de bord` → page tableau de bord. Pages secondaires : `Parcours`, `Recherche`, `Confidentialité`. (`docs/wix/plan-de-pages.md`, section Navigation)

## 1. Accueil

**En-tête (hero)**
- Surtitre : `Portail pédagogique BTS`
- Titre : `Réviser avec des repères clairs.`
- Introduction : `Retrouvez les chapitres, recherchez une notion et entraînez-vous avec les QCM, dans une interface légère et lisible.`
- Boutons : `Choisir un parcours` (vers `#parcours`) et `Rechercher` avec l'indice clavier `Ctrl / Cmd + K`.

**Chiffres du hero** (`hero-stats`, alimentés par `docs/wix/volumes.csv`) : `11` parcours · `97` chapitres · `970` QCM locaux.

**Note de statut** (encart d'avertissement, mot pour mot) : `Prototype technique. Contenu pédagogique validé par le pilote le 1er janvier 2027 (quinze lots de corrections, banques SES Seconde et Terminale STMG, signalements des lignes 162, 213 et 244 en l'état). Toute révision ultérieure fera l'objet d'une nouvelle validation.`

**Recherche** (`#recherche`) — fonction à recoder (Velo ou Headless), aucun champ natif ne couvre la recherche locale :
- Surtitre : `Recherche locale` — Titre : `Trouver une notion`
- Précision : `Aucune requête réseau, la recherche porte sur les questions, les options et les règles.`
- Étiquette du champ : `Rechercher dans les 970 QCM`
- Texte indicatif du champ : `Par exemple : PESTEL, contingences, communication`
- Message d'état initial : `Saisissez au moins deux caractères pour lancer la recherche.`

**Parcours** (`#parcours`) — répéteur relié aux collections `parcours` et `chapitres` :
- Surtitre : `Parcours de révision` — Titre : `Choisir un chapitre`
- Précision : `Chaque chapitre contient 10 questions avec correction et règle pédagogique.`
- Liste statique des fiches imprimables (titre de la liste : `Fiches imprimables`) : `BTS CEJM, 12 chapitres et 120 QCM` · `BTS NDRC, 8 chapitres et 80 QCM` · `BTS SAM, 5 chapitres et 50 QCM`.
- Message sans script : `Activez JavaScript pour afficher les chapitres et utiliser les QCM locaux. Les fiches de révision ci-dessous restent consultables sans script.`

**Confidentialité** (`#confidentialite`) :
- Surtitre : `Confidentialité` — Titre : `La progression reste sur votre appareil`
- Texte : `Les scores sont enregistrés dans le stockage local du navigateur. Aucun compte, aucun traceur et aucune transmission à un serveur.`
- Bouton : `Gérer mes données locales`

**Pied de page** : `Cahiers Simonnot, prototype du nouveau portail pédagogique.` · lien `Mentions légales et données personnelles` vers la page légale · `Polices système, contenus locaux, aucune requête tierce.`

## 2. Fiches de parcours — `bts-cejm.html`, `bts-ndrc.html`, `bts-sam.html`

Pages générées depuis la banque : ne jamais les ressaisir à la main. Deux voies :

- **Voie API** (étape 3 du runbook) : les collections `parcours`, `chapitres` et `questions` alimentent les pages.
- **Voie collage** : importer `docs/wix/chapitres.csv` (97 lignes) et `docs/wix/questions.csv` (970 lignes) dans les collections, en associant chaque colonne du CSV au champ correspondant de `docs/wix/collections.csv`.

Structure de chaque fiche (source `scripts/build-course-pages.mjs`) :
- Surtitre : `Fiche de révision` — `h1` unique : le nom du parcours (`BTS CEJM`, `BTS NDRC`, `BTS SAM`).
- Introduction : « N chapitres et M questions à choix multiple. Les corrections et les règles pédagogiques restent dans le QCM interactif, pour permettre de s'entraîner sans voir la réponse. » (N et M réels du parcours : 12/120, 8/80, 5/50.)
- Une section par chapitre : `h2` `Chapitre NN — Intitulé sourcé` (X07 : 21 intitulés appliqués sur 25, segments verbatim du référentiel ; les 4 chapitres sans intitulé fidèle restent `Chapitre NN`), méta « 10 questions, correction disponible dans le QCM interactif. », puis la liste ordonnée des énoncés et de leurs quatre options.
- **Contrainte** : jamais la règle pédagogique, jamais l'index de la bonne réponse sur ces pages (`index_correct` et `regle` restent dans la collection `questions`, non exposés au visiteur).
- Pied de fiche : `Cahiers Simonnot, fiche de révision statique du parcours <nom>.` · `Aucun script, aucune requête tierce, progression conservée sur l'appareil.`

## 3. Tableau de bord — `tableau-de-bord.html` (en `noindex, follow`)

- Surtitre : `Suivi de progression` — Titre : `Mon tableau de bord`
- Introduction : `Chapitres terminés, moyenne, chapitres à rattraper et code de progression. Tout reste dans le stockage local de cet appareil.`
- Blocs (titres observés) : `Où j'en suis` (détail par parcours) · `À retravailler en priorité` (panier de rattrapage) · `Mon code de progression` (sans serveur). Fonctions à recoder en Velo ou Headless : calcul local des indicateurs, panier de rattrapage, code de progression, copie, lien `#sync=`, export et import `.cahier` — aucun envoi réseau.

## 4. Mentions légales — `mentions-legales.html`

Encart d'état, à conserver tant que les crochets ne sont pas complétés : `Document à compléter avant publication. L'éditeur et l'hébergeur sont renseignés (X05) ; les champs entre crochets restants (adresse électronique de contact, immatriculation le cas échéant, contact de l'hébergeur) attendent les informations du pilote. Aucune donnée d'identité n'a été inventée dans ce fichier.`

1. **Éditeur du site** : Nom ou dénomination : `Pierre-Arthur SIMONNOT` · Qualité : `Particulier (personne physique)` · Adresse de contact : `pierre.arthur.simonnot@gmail.com` · Numéro d'immatriculation, s'il s'applique : `Sans objet (éditeur personne physique, choix du pilote)` · Responsable de la publication : `Pierre-Arthur SIMONNOT`.
2. **Hébergement** : Hébergeur : `Wix Online Platform Limited` · Adresse : `1 Grant's Row, Dublin 2, D02 XH96, Irlande` · Téléphone ou contact : `[À compléter : contact de l'hébergeur]`.
3. **Objet du site** : `Le site publie des parcours de révision, des questions à choix multiple corrigées et des supports pédagogiques destinés aux élèves et aux étudiants des filières concernées. L'espace apprenant est strictement anonyme : aucun nom d'enseignant, d'élève ou d'établissement n'y figure.`
4. **Données personnelles** : `Aucun compte utilisateur n'est créé, aucune base nominative distante n'est alimentée et aucun traceur publicitaire n'est déposé.` puis la liste à puces : scores et progression en stockage local sans transmission à aucun serveur ; transfert inter-appareils uniquement par action volontaire (export local, code de progression ou lien de synchronisation) ; effacement disponible à tout moment depuis le tableau de bord et l'accueil ; polices et ressources servies localement sans appel à un service tiers.
5. **Cookies et stockage local** : `Le stockage local utilisé est strictement nécessaire au fonctionnement demandé par l'utilisateur : il conserve les scores de révision et le choix exprimé en matière de mesure d'audience. Il ne sert ni au profilage publicitaire ni au suivi d'un site à l'autre.` — `Une mesure d'audience n'est chargée que sur les pages institutionnelles, et seulement après un consentement explicite. Elle n'est jamais chargée sur les pages de cours, de quiz ou de suivi de progression.`
6. **Propriété intellectuelle** : `Les contenus pédagogiques, les énoncés, les corrections et les éléments graphiques restent la propriété de leur auteur. Aucune licence de réutilisation ou de rediffusion n'est accordée par la simple consultation du site.` — `Les références aux textes officiels, aux articles de loi et aux publications citées restent soumises aux droits de leurs auteurs respectifs.`
7. **Accessibilité et fonctionnement** : `Le site vise des contrastes conformes, une navigation complète au clavier, des cibles tactiles d'au moins 44 pixels et la prise en compte de la préférence système de réduction des animations. Aucun contenu essentiel ne dépend d'un script tiers.`
8. **Contact et exercice des droits** : `Pour toute demande relative aux contenus ou aux données : pierre.arthur.simonnot@gmail.com.` — `Dernière mise à jour du document : 31 décembre 2026.`

## 5. Page hors ligne — `offline.html`

À créer seulement en architecture Headless avec service worker ; en éditeur classique, la supprimer du plan (décision déjà notée dans `docs/wix/plan-de-pages.md`). Textes : `Connexion indisponible` · `Vous êtes hors ligne` · `Cette page n'est pas encore enregistrée sur cet appareil. Les pages déjà consultées restent accessibles, même sans réseau.` · Bouton `Revenir à l'accueil`.

## 6. Ce que le collage ne couvre pas

- **Fonctions interactives** : recherche locale, lecteur de QCM avec correction et règle, progression, thème clair/sombre, hors ligne — exigent du code Velo ou une architecture Headless (`docs/wix/plan-de-pages.md`, principe de portage 3).
- **Publication** : interdite sans l'accord explicite du pilote et la recette datée (`docs/wix/recette.md`, section Avant publication).
- **Identités** : l'éditeur et l'hébergeur sont renseignés (X05) ; restent les champs entre crochets (immatriculation indiquée « sans objet », contact de l'hébergeur) — voir la page.
