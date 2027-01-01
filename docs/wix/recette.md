# Recette Wix

Checklist d'acceptation, à cocher en prévisualisation avant toute publication. Chaque ligne se vérifie sur le site, pas sur le dépôt.

## Accueil

- [ ] Un seul `h1` visible, et il porte le titre d'accueil.
- [ ] Les trois chiffres de `hero-stats` affichent 11 parcours, 97 chapitres, 970 QCM.
- [ ] La navigation contient les quatre entrées et les ancres `#parcours`, `#recherche`, `#confidentialite` existent réellement.
- [ ] Les trois cartes de parcours affichent le bon nombre de chapitres et de questions.
- [ ] Le bouton de progression ouvre bien le panneau, et se ferme au clavier par `Échap`.
- [ ] La recherche donne un résultat dès deux caractères, groupé par parcours, et les flèches parcourent la liste.

## Fiches de parcours

- [ ] Une page par parcours, `h1` unique, `title` et description conformes à `seo.csv`.
- [ ] Les sections de chapitre portent des identifiants `ch01` à `chNN` et un `h2` « Chapitre NN ».
- [ ] Aucune règle pédagogique et aucun index de bonne réponse n'apparaissent dans le code de la page.
- [ ] La page ne charge aucune ressource externe.

## Tableau de bord

- [ ] Les quatre indicateurs s'affichent, y compris sans aucun score enregistré.
- [ ] Le panier de rattrapage est vide quand tous les chapitres sont au-dessus de 7 sur 10.
- [ ] Le code de progression se copie, le lien `#sync=` fonctionne au collage.
- [ ] Un export `.cahier` puis un import restituent les mêmes scores.
- [ ] La page reste en `noindex, follow`.

## Mentions légales

- [ ] Les sept sections sont présentes, dans l'ordre du plan de pages.
- [ ] Aucune identité inventée : les champs entre crochets sont visibles ou signalés comme à compléter.
- [ ] Aucun numéro d'immatriculation ni code postal fabriqué.

## Transverse

- [ ] Thème clair, sombre et automatique, avec préférence conservée au rechargement.
- [ ] Impression A4 : un chapitre par page, aucune option coupée, navigation absente.
- [ ] Cibles tactiles d'au moins 44 pixels sur mobile.
- [ ] Aucune requête vers un domaine tiers, vérifié dans l'onglet réseau du navigateur.
- [ ] Le bandeau hors ligne apparaît réseau coupé, et le retour de connexion est annoncé.
- [ ] `Ctrl` ou `Cmd` avec `K` mène à la recherche.

## Avant publication

- [ ] Domaine définitif arrêté — retenu le 1er janvier 2027 : `https://www.cahiers-simonnot.fr/` (déjà connecté au site Wix, endpoint `/_api/mcp`) ; `canonical` et `og:url` renseignés depuis `seo.csv`.
- [ ] Build SEO de publication lancé avec le domaine retenu : `node scripts/build-seo.mjs --base-url https://www.cahiers-simonnot.fr --output build` (le drapeau reste obligatoire ; le domaine est dans `docs/wix/seo.csv` et `scripts/build-wix-kit.mjs`).
- [ ] Accord explicite du pilote consigné, avec la date.
- [ ] Sauvegarde des contenus existants réalisée.
- [ ] `sitemap.xml` soumis, `robots.txt` vérifié.
