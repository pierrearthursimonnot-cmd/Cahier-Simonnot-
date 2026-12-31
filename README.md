# Cahiers Simonnot

Dépôt public contenant les fichiers du portail pédagogique validés techniquement, les fiches de révision statiques et le prototype local du nouveau site, documentés dans `VALIDATION.md`.

## Contenu

- `index.html` : accueil responsive du prototype, recherche, gestion de la progression et liens vers les fiches de révision.
- `bts-cejm.html`, `bts-ndrc.html`, `bts-sam.html` : fiches de révision statiques générées depuis la banque de QCM, sans script et sans publication des règles pédagogiques.
- `assets/styles.css` : thème Bleu et Or, polices système, mode sombre, mise en page mobile et styles des fiches.
- `assets/site-core.js` : noyau pur du portail, contrat de progression version 2, validation des scores, recherche et comptage.
- `assets/home-v3.js` : navigation, lecteur de QCM, export et import local, diffusion de `portail:progress-updated`.
- `assets/quiz-bts.js` : banque de 250 QCM pour BTS CEJM, BTS NDRC et BTS SAM.
- `sw.js`, `manifest.webmanifest`, `offline.html`, `assets/pwa-register.js`, `assets/icon.svg` : app-shell hors ligne, installation sur écran d'accueil et page de repli.
- `assets/youtube-lite-rgpd.js`, `assets/consent-analytics.js` : façade vidéo sans cookie et coupe-circuit de mesure d'audience.
- `assets/docs-links.js`, `assets/icons-sprite.svg`, `mentions-legales.html` : liens vers les supports Google Docs, sprite d'icônes et modèle de mentions légales.
- `scripts/audit-css.mjs` : détection et purge des règles CSS mortes, avec constat sur la feuille courante.
- `tableau-de-bord.html` : suivi de progression local, en `noindex`, avec panier de rattrapage et code de progression.
- `assets/student-passport.js` : code de progression base64url signé par CRC16, fusion des scores, export et import `.cahier`.
- `assets/dashboard-app.js` : calcul des acquis, de la moyenne et des chapitres à rattraper, puis rendu du tableau de bord.
- `scripts/build-course-pages.mjs` : génération des fiches statiques, avec mode `--check` de contrôle de dérive.
- `scripts/build-sitemap.mjs` : construction du plan de site à partir d'une URL de base absolue.
- `scripts/audit-media-bank.mjs` : audit du registre `assets/media-bank.js`.
- `scripts/export-media-bank-csv.mjs` : export du registre vers un CSV de suivi des médias Wix.
- `scripts/import-media-bank-csv.mjs` : réinjection des URLs Wix validées dans le registre média.
- `scripts/audit-anti-ia.mjs` : analyse statique des tics, typographie, commentaires et biais possibles des QCM.
- `tests/run-tests.mjs` : 8 tests automatisés du scanner, avec fixtures propres et déclencheurs.
- `tests/site-tests.mjs` : 14 tests du socle, du contrat de progression, de la recherche, des scores, des fiches statiques et du plan de site.
- `tests/pwa-tests.mjs` : 7 tests du précache, du repli hors ligne, du manifeste et de l'enregistrement.
- `tests/rgpd-tests.mjs` : 6 tests de la façade vidéo et du coupe-circuit d'analytique.
- `tests/css-tests.mjs` : 4 tests de l'audit et de la purge de la feuille de style.
- `tests/assets-tests.mjs` : 6 tests du sprite, des liens Docs et des mentions légales.
- `tests/passport-tests.mjs` : 13 tests du code de progression, du stockage, du rendu et de la page de suivi.
- `robots.txt` : règles de crawling, ouvertes aux moteurs légitimes.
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

Les trois fiches sont produites depuis `assets/quiz-bts.js`, seule source de vérité des questions :

```bash
node scripts/build-course-pages.mjs
node scripts/build-course-pages.mjs --check
```

Chaque fiche porte un `h1` unique, une section `id="ch01"` à `id="chNN"` par chapitre, les énoncés et leurs options, une `title` de 50 à 65 caractères, une `meta description` de 150 à 160 caractères et des données structurées `Course` anonymes. Les règles pédagogiques et l'index de la bonne réponse ne sont jamais publiés : les corrections restent dans le QCM interactif. Le mode `--check` échoue si les fichiers versionnés divergent de la banque, et la CI l'exécute.

Le plan de site se construit à partir du domaine retenu, qui n'est pas encore arrêté :

```bash
node scripts/build-sitemap.mjs --base-url https://exemple.fr --output sitemap.xml
```

Tant que le domaine définitif n'est pas fixé, `sitemap.xml` n'est pas versionné et aucune balise canonique absolue n'est publiée. Les en-têtes de sécurité des fiches, dont la politique de sécurité de contenu, relèvent de la configuration du serveur : les fiches ne contiennent aucun script exécutable.

## Passeport élève et tableau de bord

`assets/student-passport.js` encode la progression dans un code court, transmissible sans serveur : base64url, un octet par chapitre portant son numéro et son score, puis une signature CRC16. Un code complet des trois parcours fait moins de 200 caractères, contre une limite de 2 Ko. Le décodeur rejette toute altération, tout octet superflu et tout score hors de 1 à 10. La fusion conserve le meilleur score par chapitre.

Le fragment `#sync=<code>` est lu côté client et propose la fusion en un clic, sans aucune requête réseau. Le stockage accepte les deux contrats existants : `portail_acad_progress_v2` en priorité, `cahiers-simonnot-progress-v1` en repli, chaque écriture respectant le schéma de la clé utilisée. Avant d'écrire, le tableau de bord demande `navigator.storage.persist()` pour résister à la purge de Safari iOS.

`tableau-de-bord.html` affiche les chapitres terminés, la moyenne générale, les chapitres maîtrisés au seuil de 8 sur 10 et le panier de rattrapage sous 7 sur 10, trié du plus faible au plus élevé. La page est en `noindex, follow`, ne contient aucun script tiers et ne fait aucun envoi réseau.

Éléments du tableau de bord couverts par ce socle : `ELV-26-COD1A`, `ELV-26-COD1B`, `ELV-26-COD2A`, `ELV-26-COD2B`, `ELV-26-PRS1A`, `ELV-26-PRS1B`, `ELV-26-QRC1A`, `COD-10-JS4A` et `COD-10-JS4B`.

Restent hors de portée dans ce dépôt : `ELV-26-QRC1B`, faute de décodeur QR disponible pour vérifier la sortie vectorielle, et `ELV-26-UIB1A` avec `UIB1B`, qui ciblent `course-reader.js`, absent du dépôt.

## Hors ligne et installation

`sw.js` versionne son cache en `cahiers-shell-vN` et précache l'app-shell sous 150 Ko : accueil, feuille de style, noyau, lecteur, page de repli, manifeste et icône. La banque de 250 QCM reste hors du précache et entre en cache à l'usage, ce qui garde l'app-shell léger. Les navigations sont servies en network-first avec repli sur `offline.html`, les autres ressources en cache-first, les anciens caches sont purgés à l'activation et les requêtes non sûres ou hors origine sont ignorées.

`manifest.webmanifest` et `assets/icon.svg` permettent l'installation sur écran d'accueil en affichage autonome. `assets/pwa-register.js` enregistre le service worker après le chargement de la page, sans bloquer le rendu.

Pour changer le contenu précaché, incrémenter `CACHE_VERSION` dans `sw.js` à chaque mise en ligne.

## Médias et mesure d'audience

`assets/youtube-lite-rgpd.js` affiche une façade locale en SVG au format 16/9, sans aucune miniature `i.ytimg.com`. L'iframe n'est injectée qu'au clic de l'élève, sur `https://www.youtube-nocookie.com`. La page hôte doit autoriser `frame-src https://www.youtube-nocookie.com` dans sa politique de sécurité de contenu : l'accueil reste volontairement sans vidéo ni exception `frame-src`.

`assets/consent-analytics.js` refuse par défaut. Il n'autorise un chargement qu'après un consentement explicite, uniquement sur les pages institutionnelles (`index.html`, `mentions-legales.html`). Les pages de cours, de quiz et de suivi restent exclues même avec consentement. Les URL non HTTPS, les guillemets et les schémas douteux sont refusés, et aucun identifiant de conteneur n'est écrit en dur.

## Feuille de style, icônes et supports

`scripts/audit-css.mjs` relève les classes mortes, les at-rules dupliquées, les animations et les variables inutilisées. Le mode `--mode prune` retire les règles mortes, y compris celles imbriquées dans une at-rule, sans toucher aux autres. Constat sur `assets/styles.css` : 85 classes déclarées, aucune classe morte, aucune media query dupliquée, aucune variable inutilisée.

`assets/icons-sprite.svg` fournit 12 symboles vectoriels sous 4 Ko. `assets/docs-links.js` normalise un lien Google Docs vers `/preview` et masque totalement la zone quand aucun lien n'est renseigné : le registre est vide par défaut, aucune URL fictive n'est versionnée. `mentions-legales.html` est un modèle dont les champs d'identité restent entre crochets, à compléter avant publication.

## Périmètre important

Ce dépôt contient un prototype technique et une consolidation locale, pas le site final. Les documents encore marqués comme brouillons en attente de validation, les notebooks non validés, les doublons d'archives et le code miroir contenant des URLs fictives ont été exclus.

La validation effectuée est technique. Elle ne remplace ni une revue pédagogique, ni une recette dans Wix, ni des tests sur iPhone, iPad et TBI. Les 24 corrections récentes et le signalement de la ligne 162 restent à arbitrer avant usage élève ou publication Wix. Les 24 signalements `qcm-length-bias` de l'audit anti-IA restent également ouverts.

## Lancer le prototype en local

Depuis la racine du dépôt :

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir ensuite `http://127.0.0.1:8000/`. Ce serveur de test est limité à la machine locale. Le prototype fonctionne sans compte, sans service tiers et sans transmission des scores.

Commandes de contrôle :

```bash
node tests/run-tests.mjs
node --test tests/site-tests.mjs
node --test tests/passport-tests.mjs
node --test tests/pwa-tests.mjs
node scripts/build-course-pages.mjs --check
```

## Préparer une intégration Wix Headless

1. Reprendre `index.html`, `assets/styles.css`, `assets/site-core.js` et `assets/home-v3.js` comme socle d'intégration, en conservant les chemins relatifs.
2. Charger `assets/quiz-bts.js` en conservant l'objet global `window.QUIZ_BANK` et les clés de cours `bts-cejm`, `bts-ndrc` et `bts-sam`.
3. Conserver les identifiants de chapitres `ch01`, `ch02`, etc., puis adapter les conteneurs aux règles de Wix Headless.
4. Reprendre les fiches `bts-*.html` comme pages de contenu indexables, ou les régénérer dans la chaîne de publication.
5. Recetter le rendu, la recherche, les QCM, le clavier, les imports et les exports dans Wix et sur les appareils cibles.
6. Obtenir la validation pédagogique et une autorisation distincte avant toute publication Wix ou utilisation avec des élèves.

Les scripts médias doivent être exécutés depuis la racine du projet. Ils attendent un fichier `assets/media-bank.js` validé, qui n'est pas inclus dans ce dépôt.

```bash
node scripts/audit-media-bank.mjs
node scripts/export-media-bank-csv.mjs
node scripts/import-media-bank-csv.mjs
```

Le script d'import crée une sauvegarde `assets/media-bank.js.bak` avant toute modification.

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
