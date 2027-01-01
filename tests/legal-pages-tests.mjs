import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

const PERSONAL_EMAIL = /\b[\w.+-]+@(?:gmail|yahoo|hotmail|outlook|icloud|free|orange|wanadoo|sfr|laposte)\.[a-z]{2,}\b/i;
const COURSE_PAGES = [
  "ses-seconde.html",
  "1stmg-droit.html",
  "1stmg-eco.html",
  "1stmg-mgmt.html",
  "tstmg-droit.html",
  "tstmg-eco.html",
  "bts-cejm.html",
  "bts-ndrc.html",
  "bts-sam.html",
  "sup-strategie.html",
  "sup-luxe.html",
  "tstmg-msgn.html",
  "bts-ndrc-nego.html",
  "bts-ndrc-wp.html",
  "bts-sp3s.html",
  "sup-paid-media.html"
];
const ALL_PAGES = [
  "index.html",
  ...COURSE_PAGES,
  "mentions-legales.html",
  "confidentialite.html",
  "accessibilite.html",
  "plan-du-site.html",
  "glossaire.html",
  "methodologie.html",
  "tableau-de-bord.html",
  "offline.html"
];

test("Les pages légales et transversales requises existent", () => {
  for (const page of ["confidentialite.html", "accessibilite.html", "plan-du-site.html", "glossaire.html", "methodologie.html"]) {
    assert.ok(fs.existsSync(path.join(root, page)), `Page absente : ${page}`);
  }
});

test("La page de confidentialité publie la doctrine zéro collecte et le stockage local", () => {
  const html = read("confidentialite.html");
  assert.ok(html.includes("noindex, follow"));
  assert.ok(html.includes("zéro collecte de données personnelles sur serveur"));
  assert.ok(html.includes("portail_acad_progress_v2"), "Clé de stockage local inventoriée");
  assert.ok(html.includes("youtube-nocookie.com"), "Façade YouTube sans cookie");
  assert.ok(html.includes("fragment d’URL"), "Règle de synchronisation par fragment #");
  assert.ok(html.includes("tableau-de-bord.html"), "Bouton de purge locale rappelé");
  assert.ok(html.includes("CNIL"), "Droit de réclamation CNIL mentionné");
  assert.ok(!PERSONAL_EMAIL.test(html), "Aucun courriel personnel");
});

test("La page d’accessibilité publie l’engagement RGAA / WCAG 2.1 AA", () => {
  const html = read("accessibilite.html");
  assert.ok(html.includes("index, follow"));
  assert.ok(html.includes("RGAA 4.1 / WCAG 2.1 niveau AA"));
  assert.ok(html.includes("4,5:1"), "Seuil de contraste AA rappelé");
  assert.ok(html.includes("daltonisme") || html.includes("daltoniennes"), "Indépendance à la couleur");
  assert.ok(html.includes("Aller au contenu principal"), "Lien d’évitement");
});

test("Le plan du site relie l’accueil, les 11 parcours et les pôles transversaux", () => {
  const html = read("plan-du-site.html");
  assert.ok(html.includes("index, follow"));
  assert.ok(html.includes('href="index.html"'));
  for (const page of COURSE_PAGES) {
    assert.ok(html.includes(`href="${page}"`), `Parcours absent du plan : ${page}`);
  }
  for (const page of ["glossaire.html", "methodologie.html", "mentions-legales.html", "confidentialite.html", "accessibilite.html"]) {
    assert.ok(html.includes(`href="${page}"`), `Page absente du plan : ${page}`);
  }
});

test("Le glossaire est filtrable et le portail méthodologique couvre les 7 fiches", () => {
  const glossaire = read("glossaire.html");
  assert.ok(glossaire.includes("assets/glossaire.js"), "Script de filtre du glossaire");
  assert.ok((glossaire.match(/class="glossary-entry"/g) || []).length >= 20, "Au moins 20 définitions canoniques");
  const methodo = read("methodologie.html");
  for (const fiche of ["M1", "M2", "M3", "M4", "M5", "M6", "M7"]) {
    assert.ok(methodo.includes(`Fiche ${fiche}`), `Fiche ${fiche} absente`);
  }
});

test("Chaque page publique porte le lien « Mentions légales & Confidentialité » en pied de page", () => {
  for (const page of ALL_PAGES) {
    const html = read(page);
    assert.ok(html.includes('href="mentions-legales.html"'), `Lien mentions légales absent de ${page}`);
    assert.ok(html.includes("Confidentialité"), `Lien confidentialité absent de ${page}`);
    assert.ok(!PERSONAL_EMAIL.test(html), `Courriel personnel trouvé dans ${page}`);
  }
});

test("Le sitemap racine existe, est référencé par robots.txt et couvre les pages éditoriales", () => {
  const sitemap = read("sitemap.xml");
  const robots = read("robots.txt");
  assert.ok(robots.includes("Sitemap: "), "Directive Sitemap manquante dans robots.txt");
  assert.ok(sitemap.includes("<urlset"), "Format urlset attendu");
  for (const path of ["/", "/glossaire.html", "/methodologie.html", "/plan-du-site.html", "/accessibilite.html", ...COURSE_PAGES.map((p) => `/${p}`)]) {
    assert.ok(sitemap.includes(`<loc>`) && sitemap.includes(path), `URL absente du sitemap : ${path}`);
  }
  assert.ok(!sitemap.includes("tableau-de-bord.html"), "Le tableau de bord reste non indexé");
  assert.ok(!sitemap.includes("offline.html"), "La page hors ligne reste non indexée");
});

test("Le service worker précache les nouvelles pages", () => {
  const sw = read("sw.js");
  for (const asset of ["confidentialite.html", "accessibilite.html", "plan-du-site.html", "glossaire.html", "methodologie.html", "assets/glossaire.js"]) {
    assert.ok(sw.includes(`"${asset}"`), `Asset absent du précache : ${asset}`);
  }
});

test("L’audit d’anonymat bloque toute fuite et passe sur le dépôt courant", () => {
  const result = spawnSync(process.execPath, ["scripts/audit-anonymity.mjs"], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, `Audit en échec : ${result.stdout} ${result.stderr}`);
  assert.ok(result.stdout.includes("0 fuite"), "Aucune fuite attendue");
});
