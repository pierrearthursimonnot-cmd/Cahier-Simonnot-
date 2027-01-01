import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function audit(script, args = []) {
  const result = spawnSync(process.execPath, [`scripts/${script}`, ...args], { cwd: root, encoding: "utf8" });
  let parsed = null;
  try {
    parsed = JSON.parse(result.stdout);
  } catch (error) {
    parsed = null;
  }
  return { status: result.status, stdout: result.stdout, stderr: result.stderr, data: parsed };
}

test("Tous les contrastes de la charte atteignent le plancher WCAG", () => {
  const { status, data } = audit("audit-contrast.mjs");
  assert.equal(status, 0, "Un contraste passe sous le plancher");
  assert.equal(data.paires, 12);
  assert.equal(data.echecs, 0);
  assert.ok(data.minimal >= 4.5, `Minimum trop faible: ${data.minimal}`);
  const corps = data.details.filter((item) => item.floor === 7);
  assert.ok(corps.length >= 4);
  for (const item of corps) {
    assert.ok(item.ratio >= 7, `${item.mode} ${item.id} sous 7:1: ${item.ratio}`);
  }
  const encre = data.details.find((item) => item.mode === "clair" && item.id === "ink-sur-surface");
  assert.ok(encre.ratio > 15);
});

test("Aucune référence ARIA cassée, un seul h1 par page", () => {
  const { status, data } = audit("audit-aria.mjs");
  assert.equal(status, 0);
  assert.ok(data.pages >= 7);
  assert.equal(data.problemes, 0, JSON.stringify(data.details.filter((page) => page.problemes.length)));
});

test("Chaque politique de sécurité est stricte et sans échappatoire", () => {
  const { status, data } = audit("audit-csp.mjs");
  assert.equal(status, 0);
  assert.equal(data.problemes, 0, JSON.stringify(data.details.filter((page) => page.problemes.length)));
  const avecScript = ["index.html", "tableau-de-bord.html"];
  for (const fichier of avecScript) {
    const page = data.details.find((entry) => entry.fichier === fichier);
    assert.equal(page.csp, true, `${fichier} doit porter une CSP`);
  }
  const statiques = data.details.filter((entry) => entry.csp === false);
  for (const page of statiques) {
    assert.equal(page.problemes.length, 0);
  }
});

test("Les données structurées restent anonymes et conformes", () => {
  const { status, data } = audit("audit-jsonld.mjs");
  assert.equal(status, 0);
  assert.equal(data.pages, 16);
  assert.equal(data.problemes, 0);
});

test("L’audit QCM confirme l’équilibre et rejoint le scanner", () => {
  const { status, data } = audit("audit-qcm-balance.mjs");
  assert.equal(status, 0);
  assert.equal(data.questions, 1300);
  assert.deepEqual(data.repartition, { A: 327, B: 327, C: 323, D: 323 });
  assert.equal(data.ecartMaximal, 4);
  assert.equal(data.equilibre, true, "L’équilibre obtenu par permutation doit rester mesuré, pas déclaré");
  const scanner = spawnSync(process.execPath, ["scripts/audit-anti-ia.mjs", "--no-fail", "--format", "json", "assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js"], { cwd: root, encoding: "utf8" });
  const rapport = JSON.parse(scanner.stdout);
  assert.equal(data.biaisLongueur, rapport.summary.findingsCount, "Les deux audits doivent compter le même biais");
});

test("Les cinq audits sont câblés dans la CI", () => {
  const workflow = spawnSync(process.execPath, ["-e", "process.stdout.write(require('fs').readFileSync('.github/workflows/ci.yml','utf8'))"], { cwd: root, encoding: "utf8" }).stdout;
  for (const script of ["audit-contrast.mjs", "audit-aria.mjs", "audit-csp.mjs", "audit-jsonld.mjs", "audit-qcm-balance.mjs"]) {
    assert.ok(workflow.includes(script), `${script} absent de la CI`);
  }
});
