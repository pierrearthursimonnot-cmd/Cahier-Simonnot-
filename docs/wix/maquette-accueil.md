# Maquette d'accueil — affinage Bleu et Or pour Wix Studio

Date : 1er janvier 2027. Portée : page d'accueil uniquement, cible Wix Studio (`https://www.cahiers-simonnot.fr/`). La maquette affine l'identité existante du prototype (`assets/styles.css`) sans en changer la direction : palette Bleu et Or conservée, une couleur d'accent par parcours, hiérarchie typographique resserrée, cartes et espacements régularisés.

## 1. Jetons de design (design tokens)

À reporter dans Wix Studio : `Design système` → `Palettes de couleurs` (couleurs personnalisées) et `Polices de texte`.

### Couleurs

| Jeton | Valeur | Usage Wix |
| --- | --- | --- |
| Fond page | `#f3f6fb` | Couleur de fond du site |
| Surface (cartes) | `#ffffff` | Fond des sections/cartes |
| Surface douce | `#eef3fa` | Zébrures, encadrés secondaires |
| Encre (texte) | `#14213d` | Texte principal |
| Encre atténuée | `#5b6472` | Texte secondaire, méta |
| Bleu roi | `#1d4ed8` | Liens, boutons principaux, `theme-color` |
| Bleu profond | `#0b1f4b` | Hero, pied de page |
| Or | `#f2c14e` | Accent, bouton « Choisir un parcours » |
| Or foncé (texte sur clair) | `#8a5a00` | Texte doré lisible sur fond clair |
| Bordure | `#d6deeb` | Filets, séparateurs |
| Succès | `#146c55` | Validation, chapitres maîtrisés |
| Danger | `#a52a24` | Erreurs, à rattraper |

### Accents par parcours (cartes de l'accueil)

| Parcours | Accent |
| --- | --- |
| BTS CEJM | Or `#8a5a00` |
| BTS NDRC | Bleu roi `#1d4ed8` |
| BTS SAM | Marine `#123c6d` |
| 1re STMG Droit | Nuit `#0b1f4b` |
| 1re STMG Éco | Azur `#0369a1` |
| 1re STMG Management | Acier `#3d5c8c` |
| Stratégie-Sourcing | Pétrole `#155e75` |
| Univers du Luxe | Bronze `#a15c00` |

### Typographie affinée

Échelle resserrée par rapport au prototype (le hero de 4,75 rem descend à 3,5 rem : plus éditorial, moins « affiche ») :

| Rôle | Taille / graisse | Police Wix conseillée |
| --- | --- | --- |
| Titre hero (H1) | 3,5 rem (56 px), graisse 700, interlignage 1,1 | « Madefor Display » Bold |
| Titre de section (H2) | 2 rem (32 px), graisse 700 | « Madefor Display » Bold |
| Titre de carte (H3) | 1,25 rem (20 px), graisse 600 | « Madefor Text » SemiBold |
| Corps | 1,05 rem (17 px), interlignage 1,6 | « Madefor Text » Regular |
| Secondaire / méta | 0,9 rem (14 px), couleur encre atténuée | « Madefor Text » Regular |
| Eyebrow (sur-titre) | 0,78 rem, majuscules, espacement 0,12 em, couleur or foncé sur clair / or sur bleu profond | « Madefor Text » Medium |

### Rayons, ombres, espacements

- Rayon de carte : 20 px (conservé) ; rayon de bouton : 999 px (pilule).
- Ombre unique : `0 10px 28px rgba(20,33,61,0.07)` — à reproduire en ombre portée Wix : X 0, Y 10, flou 28, couleur `#14213d` opacité 7 %.
- Échelle d'espacement : 4 / 8 / 16 / 24 / 40 / 64 px. Marges latérales de section : 24 px (mobile) à 64 px (bureau). Écart entre cartes : 16 px (mobile) / 24 px (bureau).

## 2. Sections de la page, dans l'ordre

### 2.1 En-tête (sticky)

- Fond bleu profond `#0b1f4b`, texte blanc, hauteur 72 px, sticky.
- Logo à gauche : marque « **Cahiers** Simonnot » (marque de lecture : « Cahiers » en graisse forte).
- Navigation à droite : `Parcours` · `Recherche` · `Confidentialité` · `Tableau de bord` — ancres `#parcours`, `#recherche`, `#confidentialite` obligatoires (test du dépôt).
- Sous Wix : section d'en-tête avec menu horizontal ; ne pas activer de menu hamburger avant 768 px.

### 2.2 Hero

- Fond : dégradé linéaire `#0b1f4b` → `#102d73`, texte blanc ; rayon bas de section 0 (bord à bord).
- Grille bureau : 2 colonnes (texte 55 % / chiffres 45 %), empilées sous 768 px.
- Colonne texte : eyebrow « Portail pédagogique BTS, STMG et supérieur » (or `#f2c14e`), puis H1 « Réviser avec des repères clairs. », puis intro du dépôt mot pour mot : « Retrouvez les chapitres, recherchez une notion et entraînez-vous avec les QCM, dans une interface légère et lisible. »
- Deux actions : bouton pilule plein or `#f2c14e` texte `#0b1f4b` « Choisir un parcours » (ancre `#parcours`) ; bouton pilule contour blanc « Rechercher » avec indication « Ctrl / Cmd + K » en petit corps.
- Colonne chiffres : trois compteurs côte à côte (11 parcours / 97 chapitres / 970 QCM locaux), nombre 2,8 rem graisse 700 blanc, libellé 0,85 rem or.
- Padding vertical : 96 px bureau, 48 px mobile.

### 2.3 Recherche (`#recherche`)

- Section sur fond page `#f3f6fb`.
- En-tête de section : eyebrow « Recherche locale », H2 « Trouver une notion », texte à droite (bureau) : « Aucune requête réseau, la recherche porte sur les questions, les options et les règles. »
- Champ : surface blanche, bordure `#d6deeb`, rayon 999 px, hauteur 56 px, icône loupe à gauche, placeholder « Par exemple : PESTEL, contingences, communication ».
- **Attention Wix** : la recherche locale ne peut pas être reproduite par un champ natif — composant Velo/Headless requis (`docs/wix/plan-de-pages.md`). La maquette ne fixe que l'apparence ; l'interactivité relève du runbook.

### 2.4 Parcours (`#parcours`)

- En-tête de section : eyebrow « Parcours de révision », H2 « Choisir un chapitre », texte « Chaque chapitre contient 10 questions avec correction et règle pédagogique. »
- Grille de cartes : 3 colonnes ≥ 1024 px, 2 colonnes ≥ 640 px, 1 colonne en dessous ; écart 24 px.
- Carte de parcours : surface blanche, rayon 20 px, ombre unique, filet supérieur de 4 px à la couleur d'accent du parcours (jetons §1). Contenu : nom du parcours (H3, couleur d'accent), badge niveau (BTS / Lycée / Enseignement supérieur), compteur « N chapitres · N0 questions », puis la grille de chapitres cliquables (pastilles de 40 px, numéro du chapitre).
- Chapitre maîtrisé : pastille teintée succès `#146c55` à 12 %, bordure succès, numéro en succès ; chapitre visité non maîtrisé : bordure or ; jamais de score exposé sans action de l'élève.
- Sous Wix : répéteur relié aux collections `parcours` et `chapitres` ; la pastille maîtrisé exige la progression locale (Velo/Headless), à défaut toutes les pastilles sont neutres.
- Bloc « Fiches imprimables » conservé : liste des fiches statiques, texte du dépôt mot pour mot.

### 2.5 Confidentialité (`#confidentialite`)

- Encadré surface douce `#eef3fa`, rayon 20 px, deux colonnes bureau : texte (eyebrow « Confidentialité », H2 « La progression reste sur votre appareil », paragraphe du dépôt mot pour mot) / bouton secondaire « Gérer mes données locales » (contour bleu roi, texte bleu roi).

### 2.6 Pied de page

- Fond bleu profond, texte blanc / or atténué, navigation secondaire + lien « Mentions légales », padding vertical 48 px.

## 3. Points d'arbitrage Wix

- **Thème sombre** : le prototype a un mode sombre automatique ; l'éditeur Wix classique n'a pas de bascule clair/sombre par appareil. Décision à inscrire : livrer l'accueil en thème clair uniquement, ou dupliquer en site sombre séparé. Recommandation : clair uniquement pour la première publication.
- **Note de prototype** (`.prototype-note`) : propre au dépôt, à ne **pas** porter dans Wix.
- **Polices** : Wix impose ses polices de plate-forme ; « Madefor » est la plus proche du rendu système actuel. Alternative libre : Poppins (titres) + Source Sans 3 (corps).
- Les textes marqués « mot pour mot » sont des contenus validés ; toute retouche est un acte éditorial à consigner dans `VALIDATION.md`.

## 4. Recette visuelle (avant publication)

1. Contraste AA vérifié sur chaque paire texte/fond (le test `tests/audits-tests.mjs` du dépôt donne le référentiel).
2. Ancres `#parcours`, `#recherche`, `#confidentialite` présentes et fonctionnelles dans le menu.
3. Un seul H1 sur la page ; les compteurs du hero affichent 11 / 97 / 970.
4. Rendu vérifié à 360 px, 768 px et 1280 px de large.
