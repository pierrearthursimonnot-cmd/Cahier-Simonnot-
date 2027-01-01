# Runbook de mise en ligne du portail

Document de déploiement : choix du domaine neutre, de l'hébergeur, en-têtes de
sécurité obligatoires et procédure de publication. Référence : note de cadrage
(sections 5.1 à 5.6 et checklist gatekeeper en 12 points, exécutée par
`scripts/gatekeeper.mjs`).

## 1. Domaine retenu : www.cahiers-simonnot.fr (Wix) — écart documenté au gatekeeper 01

- **Décision actée** : le portail est déployé sur Wix au domaine
  `https://www.cahiers-simonnot.fr/` (voir `sitemap.xml`, `robots.txt` et les
  canonical du kit Wix `docs/wix/seo.csv`).
- **Écart au référentiel** : la note de cadrage (gatekeeper 01) préconise un
  domaine sans patronyme. Le nom de domaine retenu comporte le nom de famille.
  **Atténuations en place** : aucune adresse nominative publiée (contact
  fonctionnel neutre `contact@cahiers-simonnot.fr`), éditeur personne physique
  en statut non professionnel LCEN art. 6-III-2 avec identité communiquée
  uniquement à l'hébergeur, audit d'anonymat bloquant sur toutes les sources
  (185 fichiers, 0 fuite). Si un domaine neutre est acquis plus tard, la
  migration se fait par `build-seo.mjs --base-url` + régénération du sitemap.
- HTTPS/HSTS : assurés par Wix sur le domaine (certificat TLS automatique).
  Le fichier `_headers` reste utile pour un futur hébergement statique
  (Cloudflare Pages/Netlify) ; sur Wix, la CSP reste servie en meta HTML sur
  chaque page.

## 2. Hébergeur et identité confidentielle (gatekeeper 07)

- L'éditeur communique ses nom, prénom et coordonnées **uniquement à l'hébergeur**
  (secret professionnel de l'hébergeur, art. 6-III-2 LCEN), jamais sur le site.
- Hébergeur retenu : **Wix Online Platform Limited**, 1 Grant's Row, Dublin 2,
  D02 XH96, Irlande (déjà renseigné dans `mentions-legales.html` ; seul le canal
  de contact officiel Wix reste entre crochets).
- Activer le courriel fonctionnel neutre `contact@cahiers-simonnot.fr` (art. 6-I-5
  LCEN) et y communiquer l'identité réelle de l'éditeur uniquement dans le cadre du
  contrat d'hébergement Wix.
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
3. Publication sur Wix : importer le kit CMS `docs/wix/` (collections, volumes,
   chapitres, questions, médias) selon `docs/wix/runbook-mcp.md`, `collage-cms.md`
   et `recette.md` ; les pages statiques du dépôt servent de fiches imprimables et
   de secours. Pour un hébergement statique alternatif :
   `node scripts/build-seo.mjs --base-url https://www.cahiers-simonnot.fr --output build/`.
4. `sitemap.xml` et `robots.txt` sont déjà générés sur la base
   `https://www.cahiers-simonnot.fr` (21 URL éditoriales).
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
