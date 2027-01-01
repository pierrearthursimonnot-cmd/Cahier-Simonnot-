# Cahiers Simonnot

Dépôt public contenant la version définitive du portail pédagogique (16 parcours, 130 chapitres, 1 300 QCM), les fiches de révision statiques et la documentation de déploiement, consignée dans `VALIDATION.md`.

## Contenu

- `index.html` : accueil responsive de la version définitive, recherche, gestion de la progression et liens vers les fiches de révision.
- `bts-cejm.html`, `bts-ndrc.html`, `bts-sam.html`, `1stmg-droit.html`, `1stmg-eco.html`, `1stmg-mgmt.html`, `sup-strategie.html`, `sup-luxe.html`, `ses-seconde.html`, `tstmg-droit.html`, `tstmg-eco.html`, `tstmg-msgn.html`, `bts-ndrc-nego.html`, `bts-ndrc-wp.html`, `bts-sp3s.html` et `sup-paid-media.html` : les seize fiches de révision statiques générées depuis les banques de QCM, sans script et sans publication des règles pédagogiques.
- `assets/styles.css` : thème Bleu et Or avec une couleur d'accent par cours (or, bleu, marine), polices système, thème clair, sombre et automatique, mise en page mobile, styles des fiches et feuille d'impression A4.
- `assets/site-core.js` : noyau pur du portail, contrat de progression version 2, validation des scores, recherche et comptage.
- `assets/home-v3.js` : navigation, lecteur de QCM, export et import local, diffusion de `portail:progress-updated`.
- `assets/search-index.js` : index des 130 chapitres et des 1 300 questions, classement documenté, regroupement par parcours et navigation clavier dans les résultats.
- `assets/quiz-bts.js`, `assets/quiz-1stmg.js`, `assets/quiz-sup.js`, `assets/quiz-ses.js`, `assets/quiz-tstmg.js` (Lot 1) et `assets/quiz-lot2-msgn.js`, `assets/quiz-lot2-nego.js`, `assets/quiz-lot2-wp.js`, `assets/quiz-lot2-sp3s.js`, `assets/quiz-lot2-paid.js` (Lot 2) : banques de 1 300 QCM pour 16 parcours (Lot 1 : BTS CEJM, NDRC, SAM, 1re STMG, SES Seconde, Tle STMG droit/éco, Stratégie & Sourcing, Luxe ; Lot 2 : Tle STMG MSGN, BTS NDRC E4/E5B, BTS SP3S, Master Paid Media).
- `sw.js`, `manifest.webmanifest`, `offline.html`, `assets/pwa-register.js`, `assets/icon.svg` : app-shell hors ligne, installation sur écran d'accueil et page de repli.
- `assets/youtube-lite-rgpd.js`, `assets/consent-analytics.js` : façade vidéo sans cookie et coupe-circuit de mesure d'audience.
- `assets/docs-links.js`, `assets/icons-sprite.svg`, `mentions-legales.html` : liens vers les supports Google Docs, sprite d'icônes et mentions légales conformes au modèle LCEN art. 6-III-2 (édition à titre strictement non professionnel, anonymat public préservé, aucune donnée nominative publiée).
- `confidentialite.html`, `accessibilite.html` : politique RGPD « zéro collecte serveur » (stockage local inventorié, façade YouTube sans cookie, purge locale) et engagement d'accessibilité RGAA 4.1 / WCAG 2.1 AA, toutes deux en `noindex, follow` pour la première et indexées pour la seconde.
- `plan-du-site.html`, `glossaire.html`, `methodologie.html` : pôles transversaux obligatoires du référentiel — arborescence indexable, glossaire unifié filtrable par matière (`assets/glossaire.js`) et portail méthodologique des 7 fiches d'épreuves (M1 à M7).
- `sitemap.xml` : plan de site racine (accueil, 16 parcours, pages éditoriales transversales), référencé par `robots.txt` via la directive `Sitemap:`.
- `scripts/audit-anonymity.mjs` : gatekeeper n°02 du référentiel, bloque la publication en cas de fuite d'identité (courriel personnel, téléphone FR, SIREN/SIRET, plus la liste d'exclusion locale non versionnée `scripts/anonymity-denylist.local.json`).
- `assets/schemas/<parcours>/<chapitre>.svg` : les 97 schémas vectoriels de synthèse du Lot 1, générés par `scripts/build-chapter-schemas.mjs` (mode `--check` en CI). Chaque schéma est une création originale déterministe, accessible (`<title>`/`<desc>`), conforme à la charte (filets 1,5 px, Bleu Nuit / Gris Acier / Laiton Brossé), embarquée dans les fiches statiques et repliable dans le lecteur interactif. Hors précache : mis en cache à l'usage.
- `tests/schemas-tests.mjs` : 6 tests de couverture (130/130), d'accessibilité, de conformité charte, de non-précache et d'embarquement dans les fiches et le lecteur.
- `scripts/audit-css.mjs` : détection et purge des règles CSS mortes, avec constat sur la feuille courante.
- `tableau-de-bord.html` : suivi de progression local, en `noindex`, avec panier de rattrapage et code de progression.
- `assets/student-passport.js` : code de progression base64url signé par CRC16, fusion des scores, export et import `.cahier`.
- `assets/dashboard-app.js` : calcul des acquis, de la moyenne et des chapitres à rattraper, puis rendu du tableau de bord.
- `scripts/build-course-pages.mjs` : génération des fiches statiques, avec mode `--check` de contrôle de dérive.
- `assets/theme.js` : choix du thème `automatique`, `clair` ou `sombre`, conservé dans le stockage local et appliqué avant le premier rendu.
- `scripts/build-sitemap.mjs` : construction du plan de site à partir d'une URL de base absolue.
- `scripts/build-wix-kit.mjs` et `docs/wix/` : kit d'import Wix généré depuis les pages et la banque (SEO, volumes, modèle CMS, médias), avec plan de pages, runbook MCP, brief de lecture seule et recette.
- `scripts/build-seo.mjs` : publication complète dans un dossier de sortie, avec `canonical`, `og:url`, plan de site et `robots.txt` pointant vers le sitemap.
- `scripts/audit-external-links.mjs` et `scripts/external-links-allow.json` : recensement des ressources et liens externes, avec liste d'exceptions motivées.
- `scripts/bump-cache.mjs` : incrémentation contrôlée de `CACHE_VERSION`, qui refuse une version inférieure ou égale et accepte `--dry-run`.
- `scripts/migrate-progress.mjs` : conversion d'un export version 1 ou d'un code de progression vers le contrat version 2.
- `assets/sample-progress.cahier` : exemple de fichier `.cahier` importable, sans données d'élève.
- `assets/media-bank.js` : registre vidéo au contrat normatif (fenêtre MEDIA_BANK) couvrant les 130 chapitres, `youtubeId` et `videoUrl` remplis depuis les cibles validées par le pilote.
- `docs/wix/cibles-medias.csv` : liste versionnée des 130 cibles médias validées par le pilote (16 parcours × chapitres) avec liens directs YouTube et identifiants ; les identifiants sont ceux des liens, aucun ID inventé.
- `scripts/import-cibles-medias-csv.mjs` : remplissage du registre `assets/media-bank.js` depuis `docs/wix/cibles-medias.csv`.
- `scripts/audit-media-bank.mjs` : audit du registre `assets/media-bank.js`.
- `scripts/audit-anti-ia.mjs` : analyse statique des tics, typographie, commentaires et biais possibles des QCM.
- `tests/run-tests.mjs` : 8 tests automatisés du scanner, avec fixtures propres et déclencheurs.
- `tests/site-tests.mjs` : 14 tests du socle, du contrat de progression, de la recherche, des scores, des fiches statiques et du plan de site.
- `tests/home-render-tests.mjs` : 2 tests de rendu réel de l'accueil (DOM minimal) : 16 parcours et 130 chapitres affichés sans erreur, et le clic sur un chapitre ouvre le lecteur avec le quiz.
- `tests/pwa-tests.mjs` : 8 tests du précache, du repli hors ligne, du manifeste, de l'enregistrement et du bandeau réseau.
- `tests/search-tests.mjs` : 10 tests de l'index de recherche, du classement, du regroupement et du pilotage clavier.
- `tests/rgpd-tests.mjs` : 6 tests de la façade vidéo et du coupe-circuit d'analytique.
- `tests/css-tests.mjs` : 4 tests de l'audit et de la purge de la feuille de style.
- `tests/assets-tests.mjs` : 6 tests du sprite, des liens Docs et des mentions légales.
- `tests/passport-tests.mjs` : 13 tests du code de progression, du stockage, du rendu et de la page de suivi.
- `tests/audits-tests.mjs` : 6 tests des audits de contraste, d'accessibilité, de sécurité, de données structurées et d'équilibre des QCM.
- `tests/production-tests.mjs` : 8 tests de l'impression, des métadonnées OpenGraph, de l'activation du service worker, du versionnement du cache, de la migration, du fichier d'exemple et d'un fuzz du codec.
- `tests/theme-tests.mjs` : 12 tests du sélecteur de thème, de la cohérence des jetons sombres et du pilotage clavier du lecteur.
- `tests/publication-tests.mjs` : 10 tests de la publication, de l'idempotence des sorties et de l'audit des adresses externes.
- `tests/wix-kit-tests.mjs` : 11 tests du kit Wix, de la cohérence SEO et des volumes, du modèle CMS et de l'absence de secret.
- `tests/media-bank-tests.mjs` : 7 tests du registre multimédia : couverture exacte des 130 chapitres, contrat des champs, titres sourcés, absence de precache et de placeholder, couverture exacte du CSV des cibles, cohérence lien/ID du CSV et reflet des cibles validées dans le registre.
- `robots.txt` : règles de crawling ouvertes aux moteurs légitimes et directive `Sitemap:` vers `sitemap.xml`.
- `tests/legal-pages-tests.mjs` : 9 tests des pages légales et transversales, du pied de page légal commun, du sitemap, du précache et de l'audit d'anonymat.
- `.github/workflows/ci.yml` : un workflow unique, syntaxe, suites, audits et scan de production à chaque poussée.

## Contrat de progression version 2

L'état d'apprentissage est conservé dans le stockage local sous la clé `portail_acad_progress_v2`, conformément au référentiel maître :

```json
{
  "version": 2,
  "courses": {
    "bts-cejm": {
      "chaptersCompleted": ["ch01"],
      "quizScores": { "ch01": 9, "ch02": 6 },
      "bestScore": 9,
      "lastVisitedChapter": "ch01",
      "updatedAt": 1740873600000
    }
  }
}
```

- `chaptersCompleted` liste les chapitres dont le meilleur score atteint le seuil de maîtrise de 8 sur 10.
- `recordScore` conserve toujours le meilleur score et met à jour `lastVisitedChapter` et `updatedAt`.
- Chaque écriture diffuse l'événement `portail:progress-updated`, avec `progress` et `summary` dans `detail`.
- Les états et exports `.cahier` version 1 sont migrés vers la version 2 au chargement ou à l'import, puis l'ancienne clé `cahiers-simonnot-progress-v1` est retirée après écriture réussie.
- Aucun compte, aucun traceur, aucune transmission : la progression reste sur l'appareil.

## Fiches de révision statiques

Les seize fiches sont produites depuis les banques, sources de vérité des questions :

```bash
node scripts/build-course-pages.mjs
node scripts/build-course-pages.mjs --check
```

Chaque fiche porte un `h1` unique, une section `id="ch01"` à `id="chNN"` par chapitre, les énoncés et leurs options, une `title` de 50 à 65 caractères, une `meta description` de 150 à 160 caractères et des données structurées `Course` anonymes. Les règles pédagogiques et l'index de la bonne réponse ne sont jamais publiés : les corrections restent dans le QCM interactif. Le mode `--check` échoue si les fichiers versionnés divergent de la banque, et la CI l'exécute.

## Publication statique et adresses canoniques

Le plan de site se construit à partir du domaine retenu, qui n'est pas encore arrêté :

```bash
node scripts/build-sitemap.mjs --base-url https://exemple.fr --output sitemap.xml
```

La publication complète se prépare dans un dossier de sortie, ignoré par Git :

```bash
node scripts/build-seo.mjs --base-url https://exemple.fr --output build
```

Le script copie les ressources, écrit `canonical` et `og:url` sur chaque page publiée, génère `sitemap.xml` et complète `robots.txt` avec la ligne `Sitemap:`. Il refuse une adresse de base absente, un dossier hors du dépôt et la racine du dépôt comme cible, et deux exécutions successives produisent des octets identiques.

Tant que le domaine définitif n'est pas fixé, ni `sitemap.xml` ni les balises `canonical` et `og:url` absolues ne sont versionnés : les sources restent propres, seule la sortie porte l'adresse de base. Les en-têtes de sécurité des fiches, dont la politique de sécurité de contenu, relèvent de la configuration du serveur : les fiches ne contiennent aucun script exécutable.

## Adresses externes

`scripts/audit-external-links.mjs` relève les ressources chargées (`script`, `link`, `img`, `iframe`, `video`, `object`, `form`), les liens sortants et les adresses codées en dur dans les modules. Tout hôte absent de `scripts/external-links-allow.json` fait échouer l'audit, `--no-fail` le rendant non bloquant :

```bash
node scripts/audit-external-links.mjs
node scripts/audit-external-links.mjs --no-fail index.html assets
```

Le fichier d'exceptions ne contient que trois entrées, chacune motivée : `www.youtube-nocookie.com` pour le lecteur monté au clic, `docs.google.com` pour les liens documentaires, et les espaces de noms `schema.org`, `w3.org` et `sitemaps.org`, qui ne sont jamais requêtés. Constat actuel : aucune ressource externe chargée, aucun lien externe en dur dans les pages.

## Recherche locale

`assets/search-index.js` construit, au chargement, un index des chapitres et des questions à partir de `assets/quiz-bts.js` : aucun titre n'est inventé, les libellés sont dérivés des identifiants réels (`Chapitre 07`).

Ordre de pertinence, appliqué avant la limite de douze résultats :

1. une requête de type `chapitre 7`, `ch7` ou `ch 07` renvoie d'abord les chapitres demandés, un par parcours ;
2. sinon, au plus trois chapitres dont le contenu contient la requête, du plus dense au moins dense ;
3. puis les questions, par nombre d'occurrences décroissant, à égalité par ordre de parcours, de chapitre et de question.

Les résultats sont regroupés par parcours, avec un compteur par groupe. Au clavier, la flèche bas depuis le champ de saisie ouvre la liste, les flèches parcourent les résultats, `Entrée` ouvre le premier résultat depuis la saisie, `Échap` efface la recherche et rend le focus au champ. `Ctrl` ou `Cmd` avec `K` mène à la recherche depuis n'importe où sur la page.

## Passeport élève et tableau de bord

`assets/student-passport.js` encode la progression dans un code court, transmissible sans serveur : base64url, un octet par chapitre portant son numéro et son score, puis une signature CRC16. Un code complet des trois parcours fait moins de 200 caractères, contre une limite de 2 Ko. Le décodeur rejette toute altération, tout octet superflu et tout score hors de 1 à 10. La fusion conserve le meilleur score par chapitre.

Le fragment `#sync=<code>` est lu côté client et propose la fusion en un clic, sans aucune requête réseau. Le stockage accepte les deux contrats existants : `portail_acad_progress_v2` en priorité, `cahiers-simonnot-progress-v1` en repli, chaque écriture respectant le schéma de la clé utilisée. Avant d'écrire, le tableau de bord demande `navigator.storage.persist()` pour résister à la purge de Safari iOS.

`tableau-de-bord.html` affiche les chapitres terminés, la moyenne générale, les chapitres maîtrisés au seuil de 8 sur 10 et le panier de rattrapage sous 7 sur 10, trié du plus faible au plus élevé. La page est en `noindex, follow`, ne contient aucun script tiers et ne fait aucun envoi réseau.

Éléments du tableau de bord couverts par ce socle : `ELV-26-COD1A`, `ELV-26-COD1B`, `ELV-26-COD2A`, `ELV-26-COD2B`, `ELV-26-PRS1A`, `ELV-26-PRS1B`, `ELV-26-QRC1A`, `COD-10-JS4A` et `COD-10-JS4B`.

Restent hors de portée dans ce dépôt : `ELV-26-QRC1B`, faute de décodeur QR disponible pour vérifier la sortie vectorielle, et `ELV-26-UIB1A` avec `UIB1B`, qui ciblent `course-reader.js`, absent du dépôt.

## Hors ligne et installation

`sw.js` versionne son cache en `cahiers-shell-vN` et précache l'app-shell sous 150 Ko : accueil, feuille de style, thème, noyau, index de recherche, lecteur, page de repli, manifeste et icône. `assets/pwa-register.js` annonce la perte et le retour du réseau dans un bandeau `role="status"` en `aria-live="polite"`, masqué à l'impression. Les banques de QCM (1 300 questions) restent hors du précache et entre en cache à l'usage, ce qui garde l'app-shell léger. Les navigations sont servies en network-first avec repli sur `offline.html`, les autres ressources en cache-first, les anciens caches sont purgés à l'activation et les requêtes non sûres ou hors origine sont ignorées.

`manifest.webmanifest` et `assets/icon.svg` permettent l'installation sur écran d'accueil en affichage autonome. `assets/pwa-register.js` enregistre le service worker après le chargement de la page, sans bloquer le rendu.

Pour changer le contenu précaché, incrémenter `CACHE_VERSION` dans `sw.js` à chaque mise en ligne :

```bash
node scripts/bump-cache.mjs --dry-run
node scripts/bump-cache.mjs
```

Le service worker accepte un message `SKIP_WAITING`, ce qui permet d'activer une nouvelle version sans fermer les onglets ouverts.

## Médias et mesure d'audience

`assets/youtube-lite-rgpd.js` affiche une façade locale en SVG au format 16/9, sans aucune miniature `i.ytimg.com`. L'iframe n'est injectée qu'au clic de l'élève, sur `https://www.youtube-nocookie.com`. La page hôte doit autoriser `frame-src https://www.youtube-nocookie.com` dans sa politique de sécurité de contenu : l'accueil reste volontairement sans vidéo ni exception `frame-src`.

`assets/consent-analytics.js` refuse par défaut. Il n'autorise un chargement qu'après un consentement explicite, uniquement sur les pages institutionnelles (`index.html`, `mentions-legales.html`). Les pages de cours, de quiz et de suivi restent exclues même avec consentement. Les URL non HTTPS, les guillemets et les schémas douteux sont refusés, et aucun identifiant de conteneur n'est écrit en dur.

## Feuille de style, icônes et supports

`scripts/audit-css.mjs` relève les classes mortes, les at-rules dupliquées, les animations et les variables inutilisées. Le mode `--mode prune` retire les règles mortes, y compris celles imbriquées dans une at-rule, sans toucher aux autres. Constat sur `assets/styles.css` : 98 classes déclarées, aucune classe morte, aucune media query dupliquée, aucune variable inutilisée.

Le thème suit le réglage du système par défaut. Le bouton d'en-tête parcourt `automatique`, `clair` puis `sombre` et conserve le choix dans la clé `portail_acad_theme`. En mode automatique, la page retire l'attribut `data-theme` pour laisser parler `prefers-color-scheme` ; un choix explicite écrit `data-theme="light"` ou `data-theme="dark"`, servi par un jeu de jetons dédié. L'impression neutralise ces jetons, quel que soit le thème choisi. Les fiches statiques, la page de mentions légales et la page hors ligne restent sans script, par choix de politique de sécurité, et suivent donc le réglage du système.

`assets/icons-sprite.svg` fournit 12 symboles vectoriels sous 4 Ko. `assets/docs-links.js` normalise un lien Google Docs vers `/preview` et masque totalement la zone quand aucun lien n'est renseigné : le registre est vide par défaut, aucune URL fictive n'est versionnée. `mentions-legales.html` applique le modèle prêt à publier du référentiel maître : édition à titre non professionnel (art. 6-III-2 LCEN), contact par courriel fonctionnel neutre, coordonnées de l'hébergeur entre crochets à compléter à la souscription, clauses d'indépendance institutionnelle, de propriété intellectuelle et de marques tierces. Aucune identité nominative n'y figure, conformément au pare-feu d'anonymat contrôlé par `scripts/audit-anonymity.mjs`.

## Kit d'import Wix

Le dossier `docs/wix/` prépare le portage dans Wix sans rien inventer : tout est généré depuis les pages et la banque, puis vérifié par test.

```bash
node scripts/build-wix-kit.mjs
node scripts/build-wix-kit.mjs --check
```

Il contient le plan SEO page par page, les volumes par parcours, le modèle des trois collections CMS, les médias à téléverser, le plan de pages, un runbook d'appels MCP et une checklist de recette. Le modèle CMS exclut volontairement toute donnée d'élève : la progression reste sur l'appareil.

Le connecteur Wix de la session expose une surface visiteur, sans authentification, avec deux outils destructifs (`CallWixSiteAPI`, `ExecuteWixAPI`) et sans les outils d'administration du site. Il permet un état des lieux, pas la création de pages, l'écriture des collections ni la publication. Les quatre fonctions interactives du portail (recherche, lecteur, progression, hors ligne) exigent du Velo ou une architecture Headless.

## Périmètre important

Ce dépôt contient la version définitive du portail et sa consolidation locale. Les documents encore marqués comme brouillons en attente de validation, les notebooks non validés, les doublons d'archives et le code miroir contenant des URLs fictives ont été exclus.

La validation effectuée est technique. Elle ne remplace ni une revue pédagogique, ni une recette dans Wix, ni des tests sur iPhone, iPad et TBI. Les 24 corrections récentes et le signalement de la ligne 162 restent à arbitrer avant usage élève ou publication Wix. Les 24 signalements `qcm-length-bias` de l'audit anti-IA restent également ouverts.

## Lancer le site en local

Depuis la racine du dépôt :

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir ensuite `http://127.0.0.1:8000/`. Ce serveur de test est limité à la machine locale. Le portail fonctionne sans compte, sans service tiers et sans transmission des scores.

Commandes de contrôle :

```bash
node tests/run-tests.mjs
for file in tests/*-tests.mjs; do node --test "$file"; done
node scripts/build-course-pages.mjs --check
node scripts/build-seo.mjs --base-url https://exemple.fr --output build
node scripts/audit-css.mjs
node scripts/audit-external-links.mjs
```

## Préparer une intégration Wix Headless

1. Reprendre `index.html`, `assets/styles.css`, `assets/site-core.js` et `assets/home-v3.js` comme socle d'intégration, en conservant les chemins relatifs.
2. Charger `assets/quiz-bts.js` en conservant l'objet global `window.QUIZ_BANK` et les clés de cours `bts-cejm`, `bts-ndrc` et `bts-sam`.
3. Conserver les identifiants de chapitres `ch01`, `ch02`, etc., puis adapter les conteneurs aux règles de Wix Headless.
4. Reprendre les fiches `bts-*.html` comme pages de contenu indexables, ou les régénérer dans la chaîne de publication.
5. Recetter le rendu, la recherche, les QCM, le clavier, les imports et les exports dans Wix et sur les appareils cibles.
6. Obtenir la validation pédagogique et une autorisation distincte avant toute publication Wix ou utilisation avec des élèves.

Les scripts médias doivent être exécutés depuis la racine du projet.

```bash
node scripts/audit-media-bank.mjs
node scripts/import-cibles-medias-csv.mjs
```

## Audit anti-IA

Le scanner analyse les fichiers sans les exécuter et ne corrige rien automatiquement. Les alertes de longueur des QCM sont des signaux de revue humaine, pas une preuve de génération automatisée.

```bash
node tests/run-tests.mjs
node --test tests/site-tests.mjs
node scripts/audit-anti-ia.mjs --no-fail --output reports/anti-ia.json index.html assets scripts bts-cejm.html bts-ndrc.html bts-sam.html
```

Le mode strict retourne le code 1 lorsqu'une alerte est présente. L'option `--no-fail` permet de produire le rapport sans bloquer la chaîne de traitement. Le scanner s'exclut lui-même et les fixtures de test ne sont pas incluses dans cette commande. Il ne relit pas les QCM des fichiers HTML : la cohérence des fiches repose sur leur génération depuis `assets/quiz-bts.js` et sur les tests.

## Licence

Aucune licence open source n'a été ajoutée à ce stade. Ce README ne donne pas de droit de réutilisation du contenu pédagogique.

- `assets/quiz-lot2-*.js` : banques du Lot 2 (extension V1.5/V2 de la note de cadrage) : 5 parcours, 33 chapitres, 330 QCM originaux, réponses rééquilibrées par `scripts/equilibre-qcm.mjs` (A/B/C/D à 25 %).
- `tests/imported-banks-tests.mjs` couvre désormais les dix banques de QCM.

- `scripts/gatekeeper.mjs` : checklist « gatekeeper » en 12 points de la note de cadrage (section 7), exécutée en CI et bloquante avant toute mise en ligne : domaine neutre HTTPS, audit d'anonymat, zéro lien Drive publié, complétude éditoriale (16/130/1 300), intégrité docimologique, CPI, LCEN 6-III-2, RGPD/mineurs, accessibilité, mode TBI, hors-ligne, propreté SEO.
- `docs/DEPLOIEMENT.md` + `_headers` : runbook de mise en ligne (domaine neutre, identité confiée à l'hébergeur, en-têtes CSP/HSTS/nosniff/Referrer-Policy/Permissions-Policy/X-Frame-Options, procédure de publication).
- `tests/gatekeeper-tests.mjs` : 5 tests du gatekeeper, de `_headers`, du runbook et des styles TBI.
- `assets/chapter-content.js` (généré par `scripts/build-chapter-content.mjs`, `--check` en CI) : blocs éditoriaux du §2 pour les 130 chapitres, dérivés des banques QCM : accroche, 6 flashcards « Par Cœur », 3 Vrai/Faux, 4 encadrés sémantiques, synthèse en 5 points et matrice méthodologique (syllogisme juridique / A.E.I. / diagnostic stratégique / situation professionnelle) selon la discipline. Quand le pilote fournit un cours complet (`assets/course-sources.js`), il est embarqué dans le champ `coursComplet` et rendu en tête de l'onglet « Cours structuré ».
- `assets/course-sources.js` : cours complets fournis par le pilote (ex. Tle STMG Droit, chapitre 1, cours magistral en 3 séquences avec fiche réflexe, lexique, étude de cas et corrigés repliés). Fichier de build uniquement : jamais chargé par les pages ni mis en précache.
- Lecteur « 4 temps » (`assets/home-v3.js`) : onglets 1. Essentiel & Médias (schéma + flashcards), 2. Cours structuré (encadrés + synthèse), 3. Méthode & Cas (V/F + atelier pas-à-pas), 4. Quiz 10.
- Charte §8.2 appliquée : jetons exacts de la note en clair (`#FAFBFD`, `#0F172A`, `#0B1E3F`, `#1D4ED8`, `#8A620A`, `#AE8112`) et sombre (`#0A101D`, `#121C2E`, `#E5C158`, `#D4AF37`), grille Bento des parcours.
- `tests/chapter-content-tests.mjs` : 12 tests de la couche éditoriale, de la charte, du câblage média et des cours complets fournis par le pilote.
- Câblage média §8.5 dans l'onglet « Essentiel » : façade YouTube `youtube-nocookie.com` montée au clic (avec mention d'information préalable RGPD), sur les 130 chapitres dont le `youtubeId` est renseigné. Les médias transitent par `chapter-content.js` (bloc `media` embarqué depuis `assets/media-bank.js` à la génération), le registre reste hors des pages HTML. Aucun lecteur audio n'est embarqué.
- Micro-interactions §8.6 : transitions 120-220 ms, anneau de focus `:focus-visible` double, respect natif de `prefers-reduced-motion`.
- `assets/qr-local.js` : encodeur QR local zéro dépendance (mode octet, EC niveau M, versions 1-5, masque optimal), rendu SVG noir sur blanc. Modale « QR de séance » dans le lecteur : le code de synchronisation transite uniquement par le fragment `#sync=` (jamais dans les journaux serveur).
