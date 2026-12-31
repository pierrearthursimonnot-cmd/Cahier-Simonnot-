# Cahiers Simonnot

Dépôt public contenant les fichiers du portail pédagogique qui ont passé les contrôles techniques décrits dans `VALIDATION.md`.

## Contenu

- `assets/quiz-bts.js` : banque de 250 QCM pour BTS CEJM, BTS NDRC et BTS SAM.
- `scripts/audit-media-bank.mjs` : audit du registre `assets/media-bank.js`.
- `scripts/export-media-bank-csv.mjs` : export du registre vers un CSV de suivi des médias Wix.
- `scripts/import-media-bank-csv.mjs` : réinjection des URLs Wix validées dans le registre média.

## Périmètre important

Ce dépôt ne contient pas le site complet. Les documents encore marqués comme brouillons en attente de validation, les notebooks non validés, les doublons d’archives et le code miroir contenant des URLs fictives ont été exclus.

La validation effectuée est technique. Elle ne remplace ni une revue pédagogique, ni une recette dans Wix, ni des tests sur iPhone, iPad et TBI.

## Import dans Wix Headless

1. Copier `assets/quiz-bts.js` dans le répertoire `assets/` du projet Wix.
2. Charger ce module avec les autres banques de quiz en conservant l’objet global `window.QUIZ_BANK`.
3. Conserver les clés de cours `bts-cejm`, `bts-ndrc` et `bts-sam` ainsi que les identifiants de chapitres `ch01`, `ch02`, etc.
4. Vérifier le rendu et le fonctionnement des quiz dans Wix avant toute publication.

Les scripts médias doivent être exécutés depuis la racine du projet. Ils attendent un fichier `assets/media-bank.js` validé, qui n’est pas inclus dans ce dépôt.

```bash
node scripts/audit-media-bank.mjs
node scripts/export-media-bank-csv.mjs
node scripts/import-media-bank-csv.mjs
```

Le script d’import crée une sauvegarde `assets/media-bank.js.bak` avant toute modification.

## Licence

Aucune licence open source n’a été ajoutée à ce stade. Ce README ne donne pas de droit de réutilisation du contenu pédagogique.
