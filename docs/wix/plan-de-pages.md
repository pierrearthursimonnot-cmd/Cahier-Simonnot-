# Plan de pages

Chaque bloc ci-dessous correspond à un élément réel du dépôt. Les identifiants sont ceux des fichiers sources, à conserver pour retrouver un bloc lors de la recette.

## Principe de portage

Trois natures de contenu, à traiter différemment dans Wix :

1. **Contenu statique** (titres, textes, listes, mentions légales) : à saisir dans l'éditeur ou à importer depuis les collections CMS.
2. **Contenu piloté par les données** (97 chapitres, 970 questions) : collections CMS décrites dans `collections.csv`, jamais recopiées à la main dans les pages.
3. **Fonctions interactives** (recherche, lecteur de QCM, progression, thème, hors ligne) : **impossibles à reproduire en éditeur classique**. Elles exigent du code Velo ou une architecture Headless. La documentation Wix embarquée dans le connecteur désigne `wix-headless-kit` comme le chemin prévu pour un site qui a besoin de fonctionnalités métier ; c'est celui à retenir pour ces quatre fonctions.

## `index.html` — accueil

| Bloc | Source | Contenu | Cible Wix |
| --- | --- | --- | --- |
| `hero` | `#accueil` | Titre, sous-titre, deux boutons d'action | Section d'en-tête avec zone de texte et boutons |
| `hero-stats` | `.hero-stats` | 3 chiffres : parcours, chapitres, QCM | Compteurs alimentés par `volumes.csv` |
| `recherche` | `#recherche` | Champ de recherche, état, résultats groupés, raccourci `Ctrl`/`Cmd` + `K` | À réimplémenter : Velo ou Headless, aucun champ natif ne couvre la recherche locale |
| `parcours` | `#parcours` | 3 cartes de parcours, une par cours, grille de chapitres cliquables et score local | Répéteur relié aux collections `parcours` et `chapitres` |
| `confidentialite` | `#confidentialite` | Encadré « la progression reste sur votre appareil », boutons progression | Zone de texte et boutons, contenu repris mot pour mot |
| Pied de page | `.site-footer` | Navigation secondaire, mentions | Pied de page Wix |

## `bts-cejm.html`, `bts-ndrc.html`, `bts-sam.html` — fiches indexables

Une page par parcours, générée depuis la banque.

| Bloc | Source | Contenu |
| --- | --- | --- |
| En-tête de fiche | `.course-page` | `h1` unique, intro avec nombre de chapitres et de questions |
| Section de chapitre | `#ch01` à `#chNN` | `h2` « Chapitre NN », méta nombre de questions, liste ordonnée des énoncés et de leurs quatre options |
| Rappel de confidentialité | Texte de bas de fiche | Aucun script, aucune requête tierce |

Contrainte tenue : les règles pédagogiques et l'index de la bonne réponse ne sont **jamais** publiés sur ces pages. Dans Wix, les collections `questions` ne doivent donc pas être exposées sur ces pages statiques, seulement dans le lecteur protégé.

## `tableau-de-bord.html` — suivi de progression

| Bloc | Source | Contenu | Cible Wix |
| --- | --- | --- | --- |
| En-tête | `#tableau-de-bord` | Titre, intro, deux actions | Section d'en-tête |
| Indicateurs | `#dashboard-kpis` | Chapitres terminés, moyenne, maîtrisés, à rattraper | Calcul local, non stocké côté serveur |
| Parcours | `#dashboard-courses` | Avancement par parcours avec barre de progression | À réimplémenter en Velo ou Headless |
| Rattrapage | `#dashboard-catchup` | Chapitres sous 7 sur 10, du plus faible au plus élevé | Idem |
| Code de progression | `#dashboard-code` | Code base64url signé, copie, lien `#sync=`, export et import `.cahier` | Idem, aucun envoi réseau |

Cette page doit rester en `noindex, follow` : `seo.csv` porte la valeur.

## `mentions-legales.html` — mentions légales

Sept sections, dans cet ordre, chacune avec son `h2` : éditeur, hébergement, objet du site, données personnelles, cookies et stockage local, propriété intellectuelle, accessibilité et contact.

**Éditeur et hébergeur renseignés le 1er janvier 2027 (X05)** ; l'adresse de contact de l'éditeur et le contact de l'hébergeur restent entre crochets : aucune adresse ou numéro n'a été inventé. À compléter par le pilote avant publication.

## `offline.html` — page de repli

Page de secours affichée quand le réseau manque. Dans Wix, elle n'a de sens qu'en architecture Headless avec service worker ; en éditeur classique, elle sera simplement supprimée du plan de pages.

## Navigation

`Parcours`, `Recherche`, `Confidentialité`, `Tableau de bord` sur l'accueil ; `Parcours`, `Recherche`, `Confidentialité` sur les pages secondaires. Les ancres `#recherche` et `#parcours` doivent exister sur la page d'accueil, sinon la navigation casse. Un test le vérifie dans les sources, à reporter à l'identique dans Wix.
