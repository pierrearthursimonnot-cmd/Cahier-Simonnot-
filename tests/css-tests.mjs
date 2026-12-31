import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function audit(args = []) {
  const result = spawnSync(process.execPath, ["scripts/audit-css.mjs", ...args], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

test("La feuille de style ne contient ni classe morte ni media query dupliquée", () => {
  const report = JSON.parse(audit());
  assert.ok(report.declaredClasses >= 40, `Classes trop peu nombreuses: ${report.declaredClasses}`);
  assert.deepEqual(report.unusedClasses, [], "Classes non référencées");
  assert.deepEqual(report.duplicatedMediaQueries, [], "Media queries dupliquées");
  assert.deepEqual(report.unusedKeyframes, [], "Animations inutilisées");
  assert.deepEqual(report.unusedVariables, [], "Variables CSS inutilisées");
  assert.deepEqual(report.prunableRules, [], "Règles mortes restantes");
});

test("L’audit détecte les règles mortes sur une feuille de contrôle", () => {
  const report = JSON.parse(audit(["--css", "tests/fixtures/dead.css"]));
  assert.deepEqual(report.unusedClasses, ["ghost-class", "phantom-widget"]);
  assert.deepEqual(report.duplicatedMediaQueries, ["(max-width: 520px)"]);
  assert.deepEqual(report.prunableRules, [".ghost-class", ".phantom-widget:hover"]);
  assert.equal(report.declaredClasses, 3);
});

test("Le mode prune retire les règles mortes et conserve les règles utiles", () => {
  const copy = path.join(os.tmpdir(), `cahiers-dead-${process.pid}.css`);
  fs.copyFileSync(path.join(root, "tests/fixtures/dead.css"), copy);
  const result = spawnSync(process.execPath, ["scripts/audit-css.mjs", "--css", copy, "--mode", "prune"], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const pruned = fs.readFileSync(copy, "utf8");
  assert.ok(!pruned.includes("ghost-class"), "Règle morte conservée");
  assert.ok(!pruned.includes("phantom-widget"), "Règle morte conservée");
  assert.ok(pruned.includes(".course-card {"), "Règle utile supprimée");
  assert.equal((pruned.match(/@media/g) || []).length, 1, "Bloc orphelin conservé");
  assert.ok(pruned.includes("color: #000000"), "Déclaration utile supprimée");
  fs.unlinkSync(copy);
});

test("La feuille reste conforme aux invariants du socle", () => {
  const css = read("assets/styles.css");
  for (const marker of ["--bg-canvas", "system-ui", "clamp(", "min-height: 44px", "prefers-color-scheme: dark", "prefers-reduced-motion: reduce", "aspect-ratio: 16 / 9"]) {
    assert.ok(css.includes(marker), `Repère absent: ${marker}`);
  }
  assert.ok(!/https?:\/\//i.test(css), "URL externe dans la feuille");
  assert.ok(!/@import\s/i.test(css), "Import CSS externe");
  assert.ok(!css.includes("\u2014"), "Tiret cadratin dans la feuille");
  const duplicateDeclarations = css.match(/(--bg-canvas:\s*#[0-9a-f]{6})/gi) || [];
  assert.ok(duplicateDeclarations.length >= 2, "Les deux thèmes doivent redéfinir la palette");
});
