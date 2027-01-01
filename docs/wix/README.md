# Kit d'import Wix

Ce dossier prépare le portage du portail dans Wix sans jamais inventer de contenu : tout ce qui suit est **généré depuis les fichiers du dépôt** et vérifié par `tests/wix-kit-tests.mjs`.

## Verdict sur le connecteur Wix de cette session

Le connecteur `cahiers_simonnot_5172` pointe sur `https://www.cahiers-simonnot.fr/_api/mcp`. Il est enregistré, actif et authentifié, mais trois constats commandent la prudence :

1. **Aucune authentification** : `supported_auth_methods` ne contient que `none`, et l'unique clé d'accès est de type `none`, en statut `valid`. L'endpoint accepte donc les appels anonymes.
2. **Capacité d'écriture exposée à l'anonyme** : parmi les 10 outils publiés, `CallWixSiteAPI` et `ExecuteWixAPI` sont marqués `destructive: true`. `ExecuteWixAPI` exécute du JavaScript arbitraire qui enchaîne des appels REST Wix.
3. **Surface visiteur, pas administration** : les outils de gestion du site décrits par la documentation embarquée (`ListWixSites`, `ManageWixSite`, `StartDeployWebsite`, `StartStudioTwoSite`) ne sont **pas** exposés. Ce connecteur ne permet donc ni de créer des pages, ni d'écrire les collections CMS, ni de publier.

Conséquence : les 138 tâches du lot X02 ne sont pas exécutables par ce chemin. Il permet un **état des lieux** du site et, en écriture, seulement ce qu'un visiteur anonyme peut créer.

## Règles tenues par ce kit

- **Aucune donnée d'élève côté serveur.** Pas de collection de progression, de score, de nom, de classe ou d'adresse : la progression reste dans le stockage local de l'appareil, comme dans le socle. Un test vérifie l'absence de ces champs.
- **Aucun contenu inventé.** Les libellés de chapitres restent `Chapitre NN`, dérivés des identifiants. Les énoncés et les règles viennent de `assets/quiz-bts.js`.
- **Aucune publication sans accord explicite.** La recette se fait en prévisualisation.

## Fichiers

| Fichier | Contenu | Origine |
| --- | --- | --- |
| `seo.csv` | Titre, description, robots, `og:type`, `og:locale` et canonical à générer, par page | Extrait des 7 pages HTML |
| `volumes.csv` | Parcours, code court, ordre, nombre de chapitres et de questions | Calculé depuis la banque |
| `collections.csv` | Modèle des trois collections CMS, champ par champ | Modèle de données du socle |
| `chapitres.csv` | 25 lignes d'import : identifiant, parcours, numéro, libellé « Chapitre NN », nombre de questions | Dérivé de la banque, aucun titre inventé |
| `questions.csv` | 250 lignes d'import : énoncé, quatre options, index correct et règle | Repris mot pour mot de `assets/quiz-bts.js` |
| `medias.csv` | Médias à téléverser, taille réelle et cible | Fichiers du dépôt |
| `plan-de-pages.md` | Blocs à construire page par page, et ce qui doit être réimplémenté | Structure réelle des pages |
| `runbook-mcp.md` | Séquence d'appels MCP à exécuter dans une session outillée | Outils publiés par le connecteur |
| `recette.md` | Checklist d'acceptation, critère par critère | Fonctions du socle |
| `brief-lecture-seule.md` | Brief à coller dans une session outillée, sans aucune écriture | Outils publiés par le connecteur |
| `paquet-collage-manuel.md` | Textes des 7 pages prêts à coller dans l'éditeur Wix, page par page | Textes verbatim des pages du dépôt |

## Ce qui manque, et qui n'est pas inventable

- **Titres de chapitres** : ils doivent venir des documents du pilote (lot J). En attendant, `Chapitre NN` est le seul libellé autorisé.
- **Banque média** : `assets/media-bank.js` est versionné avec les 130 liens directs YouTube validés (`docs/wix/cibles-medias.csv`). Aucun média audio n'est embarqué côté code ; les liens podcasts restent dans le CSV pour un collage manuel Wix. `medias.csv` ne liste que les fichiers réellement présents.
- **Domaine définitif** : la colonne `canonical` garde `<domaine>` en attente d'arbitrage.

## Régénérer

```bash
node scripts/build-wix-kit.mjs
node scripts/build-wix-kit.mjs --check
node --test tests/wix-kit-tests.mjs
```
