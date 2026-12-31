import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const output = path.join(root, ".sortie-publication-test");

function node(script, args) {
  return spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: "utf8" });
}

function clean() {
  fs.rmSync(output, { recursive: true, force: true });
}

function build(baseUrl = "https://cahiers-simonnot.example") {
  clean();
  return node("scripts/build-seo.mjs", ["--base-url", baseUrl, "--output", path.basename(output)]);
}

function audited(files, extra = []) {
  const result = node("scripts/audit-external-links.mjs", [...files, ...extra]);
  return { result, report: result.stdout ? JSON.parse(result.stdout) : null };
}

test("Le script de publication refuse une adresse de base absente ou invalide", () => {
  const missing = node("scripts/build-seo.mjs", []);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Base URL absolue requise/);
  const invalid = node("scripts/build-seo.mjs", ["--base-url", "cahiers-simonnot"]);
  assert.equal(invalid.status, 1);
});

test("Le dossier de sortie ne peut pas sortir du dépôt", () => {
  const outside = node("scripts/build-seo.mjs", ["--base-url", "https://exemple.test", "--output", "../sortie"]);
  assert.equal(outside.status, 1);
  assert.match(outside.stderr, /à l'intérieur du dépôt/);
});

test("La publication écrit canonical, og:url, plan de site et robots", () => {
  const result = build();
  assert.equal(result.status, 0, result.stderr);
  const pages = fs.readdirSync(root).filter((name) => name.endsWith(".html")).sort();
  assert.ok(pages.length >= 7, "Pages HTML à publier attendues");
  for (const page of pages) {
    const html = fs.readFileSync(path.join(output, page), "utf8");
    const expected = page === "index.html"
      ? "https://cahiers-simonnot.example/"
      : `https://cahiers-simonnot.example/${page}`;
    assert.equal(html.match(/property="og:url"/g)?.length, 1, `og:url unique attendu dans ${page}`);
    assert.ok(html.includes(`<link rel="canonical" href="${expected}">`), `Canonical attendu dans ${page}`);
    assert.ok(html.includes(`<meta property="og:url" content="${expected}">`), `og:url attendu dans ${page}`);
  }
  const sitemap = fs.readFileSync(path.join(output, "sitemap.xml"), "utf8");
  assert.match(sitemap, /<loc>https:\/\/cahiers-simonnot\.example\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/cahiers-simonnot\.example\/bts-cejm\.html<\/loc>/);
  const robots = fs.readFileSync(path.join(output, "robots.txt"), "utf8");
  assert.ok(robots.includes("Sitemap: https://cahiers-simonnot.example/sitemap.xml"));
  assert.ok(robots.includes("User-agent: *"));
  clean();
});

test("La publication emporte les ressources et laisse le dépôt intact", () => {
  const result = build();
  assert.equal(result.status, 0, result.stderr);
  for (const file of ["assets/styles.css", "assets/theme.js", "sw.js", "manifest.webmanifest"]) {
    assert.ok(fs.existsSync(path.join(output, file)), `Ressource manquante dans la publication : ${file}`);
  }
  for (const absent of [".git", "tests", "scripts", ".github"]) {
    assert.ok(!fs.existsSync(path.join(output, absent)), `Élément interne copié : ${absent}`);
  }
  for (const page of fs.readdirSync(root).filter((name) => name.endsWith(".html"))) {
    assert.ok(!read(page).includes('property="og:url"'), `La source ne doit pas porter og:url : ${page}`);
  }
  clean();
});

test("Deux publications successives sont identiques", () => {
  const first = build();
  assert.equal(first.status, 0, first.stderr);
  const snapshot = new Map();
  for (const page of fs.readdirSync(output)) {
    const target = path.join(output, page);
    if (fs.statSync(target).isFile()) snapshot.set(page, fs.readFileSync(target, "utf8"));
  }
  const second = build();
  assert.equal(second.status, 0, second.stderr);
  for (const [page, content] of snapshot) {
    assert.equal(fs.readFileSync(path.join(output, page), "utf8"), content, `Publication instable : ${page}`);
  }
  clean();
});

test("Le fichier d'exceptions documente chaque hôte autorisé", () => {
  const allow = JSON.parse(read("scripts/external-links-allow.json"));
  const groups = ["ressources", "liens", "espacesDeNoms"];
  for (const group of groups) {
    assert.ok(Array.isArray(allow[group]), `Groupe d'exceptions absent : ${group}`);
    for (const entry of allow[group]) {
      assert.equal(entry.hote, entry.hote.toLowerCase(), `Hôte non normalisé : ${entry.hote}`);
      assert.ok(entry.motif && entry.motif.length > 20, `Motif trop court pour ${entry.hote}`);
      assert.ok(!entry.hote.includes("/"), `Un hôte ne contient pas de chemin : ${entry.hote}`);
    }
  }
  assert.ok(allow.ressources.some((entry) => entry.hote === "www.youtube-nocookie.com"));
  assert.ok(allow.espacesDeNoms.some((entry) => entry.hote === "schema.org"));
});

test("Aucune ressource externe n'est chargée par le portail", () => {
  const { result, report } = audited([]);
  assert.equal(result.status, 0, result.stderr + JSON.stringify(report?.echecs));
  assert.equal(report.total.echecs, 0);
  assert.equal(report.total.ressources, 0, "Le portail ne doit requêter aucune origine externe");
  assert.equal(report.total.liens, 0, "Aucun lien externe en dur dans les pages");
});

test("Une ressource externe inconnue fait échouer l'audit", () => {
  const fixture = "tests/fixtures/resource-externe-inconnue.html";
  const { result, report } = audited([fixture]);
  assert.equal(result.status, 1);
  const hosts = report.echecs.map((entry) => entry.motif).join(" ");
  assert.ok(hosts.includes("collecte.exemple.net"), "Origine de script non signalée");
  assert.ok(hosts.includes("analytics.exemple.net"), "Pixel de mesure non signalé");
  assert.ok(hosts.includes("www.cnil.fr"), "Lien externe non déclaré non signalé");
  assert.equal(report.avertissements.length, 1);
  assert.match(report.avertissements[0].motif, /noreferrer/);
  const tolerant = audited([fixture], ["--no-fail"]);
  assert.equal(tolerant.result.status, 0, "L'option --no-fail doit rendre l'audit non bloquant");
});

test("Une page conforme aux exceptions passe l'audit", () => {
  const { result, report } = audited(["tests/fixtures/resource-externe-autorisee.html"]);
  assert.equal(result.status, 0, JSON.stringify(report.echecs));
  assert.equal(report.total.echecs, 0);
  assert.equal(report.total.liens, 1);
  assert.equal(report.avertissements.length, 0, "Le lien porte déjà rel=\"noreferrer\"");
});

test("Les contrôles de publication sont câblés dans l'intégration continue", () => {
  const workflow = read(".github/workflows/ci.yml");
  assert.ok(workflow.includes("scripts/build-seo.mjs"), "Construction SEO absente de la CI");
  assert.ok(workflow.includes("scripts/audit-external-links.mjs"), "Audit des liens absents de la CI");
  assert.ok(workflow.includes("node tests/run-tests.mjs"));
});
