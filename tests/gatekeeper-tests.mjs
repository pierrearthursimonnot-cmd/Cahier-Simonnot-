import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

test("Le gatekeeper valide les 12 points et bloque sinon", () => {
  const result = spawnSync(process.execPath, ["scripts/gatekeeper.mjs", "--json"], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.ok, true);
  assert.equal(report.checks.length, 12);
  for (const point of report.checks) {
    assert.ok(point.ok, `Point ${point.point} en échec : ${point.titre} — ${point.detail}`);
  }
});

test("Le fichier _headers porte les en-têtes de sécurité obligatoires", () => {
  const headers = read("_headers");
  for (const required of [
    "Content-Security-Policy",
    "Strict-Transport-Security: max-age=31536000; includeSubDomains; preload",
    "X-Content-Type-Options: nosniff",
    "X-Frame-Options: DENY",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()"
  ]) {
    assert.ok(headers.includes(required), `En-tête absent de _headers : ${required}`);
  }
});

test("Le runbook de déploiement couvre domaine neutre, hébergeur et publication", () => {
  const doc = read("docs/DEPLOIEMENT.md");
  assert.ok(doc.includes("domaine neutre"), "Choix du domaine neutre documenté");
  assert.ok(doc.includes("6-III-2"), "Identité confiée à l'hébergeur (LCEN)");
  assert.ok(doc.includes("gatekeeper"), "Procédure gatekeeper citée");
  assert.ok(doc.includes("build-seo.mjs"), "Publication SEO documentée");
});

test("Les styles du mode Classe / TBI existent", () => {
  const css = read("assets/styles.css");
  assert.ok(css.includes(".course-reader--projection"), "Styles de projection présents");
});

test("Le gatekeeper est câblé dans la CI", () => {
  const workflow = read(".github/workflows/ci.yml");
  assert.ok(workflow.includes("scripts/gatekeeper.mjs"), "Étape gatekeeper absente de la CI");
});
