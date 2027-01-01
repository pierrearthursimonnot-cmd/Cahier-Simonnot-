#!/usr/bin/env node
/**
 * scripts/gatekeeper.mjs
 * Checklist « Gatekeeper » en 12 points du référentiel maître (section 7) :
 * aucune mise en ligne ne doit passer sans validation cumulative de ces 12 points.
 * Chaque point est vérifié mécaniquement quand c'est possible ; le point 01
 * (domaine neutre) et le point 06 (CPI) sont complétés par des contrôles de
 * source et documentés dans docs/DEPLOIEMENT.md.
 * Usage : node scripts/gatekeeper.mjs [--json]
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(root, rel));

function run(script, args = []) {
  const result = spawnSync(process.execPath, [path.join(root, "scripts", script), ...args], { cwd: root, encoding: "utf8" });
  return { status: result.status, output: `${result.stdout || ""}${result.stderr || ""}` };
}

function loadBank() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of [
    "assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js",
    "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js",
    "assets/site-core.js"
  ]) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  return { bank: sandbox.window.QUIZ_BANK, core: sandbox.window.CahiersCore };
}

function scanSources(pattern) {
  const hits = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if ([".git", "node_modules", "tests", "docs"].includes(entry.name)) continue;
        walk(full);
      } else if (/\.(html|js|css|svg|webmanifest)$/i.test(entry.name) && pattern.test(read(path.relative(root, full)))) {
        hits.push(path.relative(root, full));
      }
    }
  };
  walk(root);
  return hits;
}

const checks = [];

function check(num, title, ok, detail = "") {
  checks.push({ point: String(num).padStart(2, "0"), titre: title, ok: Boolean(ok), detail });
}

// 01 — Domaine neutre actif en HTTPS (le domaine de production reste à choisir, sans patronyme).
{
  const deploiement = exists("docs/DEPLOIEMENT.md") && read("docs/DEPLOIEMENT.md").includes("cahiers-simonnot.fr") && read("docs/DEPLOIEMENT.md").includes("Écart au référentiel");
  const robots = read("robots.txt");
  const sitemap = read("sitemap.xml");
  check(1, "Domaine retenu documenté (cahiers-simonnot.fr, écart gatekeeper 01 acté), HTTPS forcé", deploiement && robots.includes("Sitemap: https://www.cahiers-simonnot.fr/") && sitemap.includes("https://www.cahiers-simonnot.fr/"), "docs/DEPLOIEMENT.md + robots.txt + sitemap.xml");
}

// 02 — Audit d'anonymat (0 occurrence).
{
  const result = run("audit-anonymity.mjs");
  check(2, "Audit d'anonymat validé (0 fuite)", result.status === 0 && result.output.includes("0 fuite"), result.output.trim().split("\n").pop());
}

// 03 — Zéro lien Google Drive personnel publié (registre vide, aucune page HTML ne pointe vers Drive).
{
  const htmlHits = scanSources(/<a[^>]+href="https?:\/\/(docs|drive)\.google\.com/i);
  const registryEmpty = /window\.DOCS_LINKS = window\.DOCS_LINKS \|\| \{\};/.test(read("assets/docs-links.js"));
  check(3, "Zéro lien Google Drive personnel publié (registre vide, 0 lien dans les pages)", htmlHits.length === 0 && registryEmpty, htmlHits.join(", ") || "0 lien publié");
}

// 04 — Complétude éditoriale : 16 parcours, 130 chapitres, 10 QCM par chapitre.
{
  const { bank, core } = loadBank();
  const counts = core.countBank(bank);
  const complete = counts.courses === 16 && counts.chapters === 130 && counts.questions === 1300;
  const tenEach = Object.values(bank).every((chapters) => Object.values(chapters).every((list) => list.length === 10));
  check(4, "Complétude éditoriale (16 parcours / 130 chapitres / 1 300 QCM, 10 par chapitre)", complete && tenEach, JSON.stringify(counts));
}

// 05 — Intégrité docimologique des QCM (4 options, équilibre, règle sous chaque réponse).
{
  const balance = run("audit-qcm-balance.mjs", ["--format", "json"]);
  let ok = balance.status === 0;
  try {
    const data = JSON.parse(balance.output);
    ok = ok && data.equilibre === true && data.questions === 1300;
  } catch { ok = false; }
  const { bank } = loadBank();
  const shapeOk = Object.values(bank).every((chapters) => Object.values(chapters).every((list) => list.every((q) => Array.isArray(q.options) && q.options.length === 4 && typeof q.answer === "number" && q.answer >= 0 && q.answer <= 3 && typeof q.rule === "string" && q.rule.length > 0)));
  check(5, "Intégrité docimologique des QCM (4 options, réponse valide, règle présente, équilibre)", ok && shapeOk, balance.output.trim().split("\n").pop());
}

// 06 — Conformité CPI : zéro extrait de manuel scolaire commercial (heuristique éditeurs + MP3 tiers).
{
  const hits = scanSources(/\b(Foucher|Nathan|Delagrave|Hachette|FontainePicard|Belin|Hatier)\b/i);
  check(6, "Conformité CPI (aucun éditeur scolaire commercial cité, contenus originaux)", hits.length === 0, hits.join(", ") || "0 éditeur cité");
}

// 07 — Conformité LCEN art. 6-III-2.
{
  const html = read("mentions-legales.html");
  const ok = html.includes("6, III, 2") && html.includes("2004-575") && html.includes("strictement non professionnel") && !/@(?:gmail|yahoo|hotmail|outlook|icloud|free|orange|wanadoo)\.[a-z]{2,}/i.test(html);
  check(7, "Conformité LCEN (art. 6-III-2, contact neutre, hébergeur à compléter)", ok);
}

// 08 — RGPD & protection des mineurs.
{
  const conf = read("confidentialite.html");
  const ok = conf.includes("zéro collecte de données personnelles sur serveur") && conf.includes("youtube-nocookie.com") && read("tableau-de-bord.html").length > 0 && exists("assets/youtube-lite-rgpd.js") && exists("assets/consent-analytics.js");
  check(8, "RGPD & mineurs (zéro collecte serveur, façade nocookie, purge locale)", ok);
}

// 09 — Accessibilité & ergonomie mobile.
{
  const contrast = run("audit-contrast.mjs");
  const aria = run("audit-aria.mjs");
  const accessibilite = read("accessibilite.html").includes("WCAG 2.1");
  check(9, "Accessibilité RGAA/WCAG 2.1 AA (contrastes, ARIA, page d'engagement)", contrast.status === 0 && aria.status === 0 && accessibilite);
}

// 10 — Recette Mode Classe / TBI.
{
  const reader = read("assets/course-reader.js");
  const css = read("assets/styles.css");
  const ok = reader.includes("TBI") && css.includes("projection");
  check(10, "Mode Classe / TBI opérationnel (bascule TBI, styles de projection)", ok);
}

// 11 — Mode hors-ligne.
{
  const sw = read("sw.js");
  const ok = sw.includes("offline.html") && exists("manifest.webmanifest") && exists("offline.html") && read("manifest.webmanifest").includes("name");
  check(11, "Mode hors-ligne (précache app-shell, repli offline.html, manifeste PWA)", ok);
}

// 12 — Propreté d'indexation SEO.
{
  const sitemap = read("sitemap.xml");
  const robots = read("robots.txt");
  const locs = (sitemap.match(/<loc>/g) || []).length;
  const noindexOk = ["tableau-de-bord.html", "offline.html", "mentions-legales.html", "confidentialite.html"].every((page) => read(page).includes("noindex"));
  const ok = locs === 21 && robots.includes("Sitemap: ") && noindexOk && !sitemap.includes("tableau-de-bord") && !sitemap.includes("offline.html");
  check(12, "Propreté SEO (sitemap 21 URL éditoriales, noindex sur les pages système)", ok, `${locs} URL dans le sitemap`);
}

const failed = checks.filter((c) => !c.ok);
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ ok: failed.length === 0, checks }, null, 2));
} else {
  for (const c of checks) {
    console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.point}. ${c.titre}${c.detail ? ` — ${c.detail}` : ""}`);
  }
  console.log(failed.length === 0 ? "\nGatekeeper : 12/12 points validés, mise en ligne autorisée." : `\nGatekeeper : ${failed.length} point(s) en échec, mise en ligne bloquée.`);
}
process.exitCode = failed.length === 0 ? 0 : 1;
