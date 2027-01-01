# Runbook de mise en ligne du portail

Document de déploiement : choix du domaine neutre, de l'hébergeur, en-têtes de
sécurité obligatoires et procédure de publication. Référence : note de cadrage
(sections 5.1 à 5.6 et checklist gatekeeper en 12 points, exécutée par
`scripts/gatekeeper.mjs`).

## 1. Domaine neutre (gatekeeper 01)

- Choisir un nom de domaine **sans aucun patronyme, pseudonyme privé ni marque
  personnelle** (ex. domaine-academique.fr). Aucun sous-domaine nominatif.
- Forcer HTTPS : HSTS (`Strict-Transport-Security: max-age=31536000;
  includeSubDomains; preload`) — voir `_headers` à la racine du dépôt, à activer
  chez l'hébergeur (Cloudflare Pages, Netlify) ou en configuration serveur (nginx/Apache).
- Le nom du portail (« Cahiers Simonnot ») reste la marque éditoriale du site ;
  l'anonymat légal porte sur l'éditeur (personne physique) et le domaine, pas sur
  la marque.

## 2. Hébergeur et identité confidentielle (gatekeeper 07)

- L'éditeur communique ses nom, prénom et coordonnées **uniquement à l'hébergeur**
  (secret professionnel de l'hébergeur, art. 6-III-2 LCEN), jamais sur le site.
- À la souscription, renseigner les champs entre crochets de
  `mentions-legales.html` : raison sociale, adresse du siège, contact officiel de
  l'hébergeur, et activer le courriel fonctionnel neutre `contact@<domaine>`.
- Le site reste 100 % gratuit : pas de publicité, pas de vente, pas de collecte de
  prospects (condition du statut non professionnel).

## 3. En-têtes de sécurité obligatoires (fichier `_headers`)

Activer le fichier `_headers` (Cloudflare Pages / Netlify) ou l'équivalent serveur :

- `Content-Security-Policy` stricte (déjà en meta sur chaque page ; à durcir en
  en-tête : `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`)
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `X-Frame-Options: DENY`

Vérification : `node scripts/audit-csp.mjs` en CI + scan des en-têtes via
securityheaders.com après déploiement.

## 4. Procédure de publication

1. `node scripts/gatekeeper.mjs` : 12/12 points PASS (bloquant).
2. `node tests/run-tests.mjs` + `node --test tests/*-tests.mjs` : 0 échec.
3. Publication du dossier racine (hébergement statique) ou
   `node scripts/build-seo.mjs --base-url https://<domaine> --output build/` pour
   réécrire canonical, og:url, sitemap.xml et robots.txt sur le domaine retenu.
4. Re-générer `sitemap.xml` avec la bonne base :
   `node scripts/build-sitemap.mjs --base-url https://<domaine> --output sitemap.xml`.
5. Vérifier `robots.txt` (directive `Sitemap:`), la page `/mentions-legales`,
   `/confidentialite`, `/accessibilite`, le mode hors-ligne (service worker) et le
   Mode Classe/TBI sur vidéoprojecteur.
6. Ne jamais publier de lien Google Drive personnel (gatekeeper 03) ni de média
   non original (gatekeeper 06) ; les capsules MP3 et vidéos YouTube restent en
   attente de validation pilote (`assets/media-bank.js`).

## 5. Après mise en ligne

- Inscrire le domaine à la HSTS preload list.
- Surveiller les signalements via `contact@<domaine>` (art. 6-I-5 LCEN) ; durée de
  conservation des échanges : 6 mois max (voir `/confidentialite`).
- Toute mise à jour de parcours repasse par le gatekeeper (12 points) avant push.
