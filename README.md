# Cahiers Simonnot

Dépôt public contenant les fichiers du portail pédagogique validés techniquement et le prototype local du nouveau site, documentés dans `VALIDATION.md`.

## Contenu

- `index.html` : accueil responsive du prototype, recherche et gestion de la progression.
- `assets/styles.css` : thème Bleu et Or, polices système, mode sombre et mise en page mobile.
- `assets/site-core.js` : recherche, comptage et validation des scores locaux.
- `assets/home-v3.js` : navigation, lecteur de QCM, export et import local.
- `assets/quiz-bts.js` : banque de 250 QCM pour BTS CEJM, BTS NDRC et BTS SAM.
- `scripts/audit-media-bank.mjs` : audit du registre `assets/media-bank.js`.
- `scripts/export-media-bank-csv.mjs` : export du registre vers un CSV de suivi des médias Wix.
- `scripts/import-media-bank-csv.mjs` : réinjection des URLs Wix validées dans le registre média.
- `scripts/audit-anti-ia.mjs` : analyse statique des tics, typographie, commentaires et biais possibles des QCM.
- `tests/run-tests.mjs` : 8 tests automatisés du scanner, avec fixtures propres et déclencheurs.
- `tests/site-tests.mjs` : 9 tests du socle, de la recherche, des scores et des références locales.

## Périmètre important

Ce dépôt contient un prototype technique, pas le site final. Les documents encore marqués comme brouillons en attente de validation, les notebooks non validés, les doublons d’archives et le code miroir contenant des URLs fictives ont été exclus.

La validation effectuée est technique. Elle ne remplace ni une revue pédagogique, ni une recette dans Wix, ni des tests sur iPhone, iPad et TBI. Les 24 corrections récentes et les signalements des lignes 162, 213 et 244 restent à arbitrer avant usage élève ou publication Wix.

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
```

## Préparer une intégration Wix Headless

1. Reprendre `index.html`, `assets/styles.css`, `assets/site-core.js` et `assets/home-v3.js` comme socle d’intégration, en conservant les chemins relatifs.
2. Charger `assets/quiz-bts.js` en conservant l’objet global `window.QUIZ_BANK` et les clés de cours `bts-cejm`, `bts-ndrc` et `bts-sam`.
3. Conserver les identifiants de chapitres `ch01`, `ch02`, etc., puis adapter les conteneurs aux règles de Wix Headless.
4. Recetter le rendu, la recherche, les QCM, le clavier, les imports et exports dans Wix et sur les appareils cibles.
5. Obtenir la validation pédagogique et une autorisation distincte avant toute publication Wix ou utilisation avec des élèves.

Les scripts médias doivent être exécutés depuis la racine du projet. Ils attendent un fichier `assets/media-bank.js` validé, qui n’est pas inclus dans ce dépôt.

```bash
node scripts/audit-media-bank.mjs
node scripts/export-media-bank-csv.mjs
node scripts/import-media-bank-csv.mjs
```

Le script d’import crée une sauvegarde `assets/media-bank.js.bak` avant toute modification.

## Audit anti-IA

Le scanner analyse les fichiers sans les exécuter et ne corrige rien automatiquement. Les alertes de longueur des QCM sont des signaux de revue humaine, pas une preuve de génération automatisée.

```bash
node tests/run-tests.mjs
node --test tests/site-tests.mjs
node scripts/audit-anti-ia.mjs --no-fail --output reports/anti-ia.json index.html assets scripts
```

Le mode strict retourne le code 1 lorsqu’une alerte est présente. L’option `--no-fail` permet de produire le rapport sans bloquer la chaîne de traitement. Le scanner s’exclut lui-même et les fixtures de test ne sont pas incluses dans cette commande.

## Licence

Aucune licence open source n’a été ajoutée à ce stade. Ce README ne donne pas de droit de réutilisation du contenu pédagogique.
