# Rapport de validation

Date du contrôle : 31 décembre 2026.

## Contrôles réussis

- Syntaxe JavaScript validée avec `node --check` pour les quatre fichiers.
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

Le contenu n’a pas été modifié pendant le contrôle. Une permutation des options avec mise à jour des index `answer` est recommandée avant usage avec les élèves si l’équilibrage A/B/C/D est requis.

## Limites

- Aucun test d’import réel dans Wix n’a été effectué.
- Aucun test navigateur, iPhone, iPad ou TBI n’a été effectué.
- Les scripts médias n’ont pas été exécutés avec un véritable `assets/media-bank.js`, car ce fichier validé n’est pas disponible.
- L’exactitude pédagogique des 250 questions n’a pas été revérifiée.

## Fichiers exclus

- Les Google Docs dont le contenu indique « Brouillon V1.0 » et « en attente de validation », même lorsque leur titre contient le mot « Validation ».
- Les notebooks qui ne sont pas marqués comme validés.
- Les doublons et anciennes banques d’archives.
- Le code miroir contenant des liens Google Docs génériques et des URLs audio `placeholder`.
