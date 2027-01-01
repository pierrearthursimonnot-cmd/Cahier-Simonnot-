import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const plain = (value) => JSON.parse(JSON.stringify(value));

function node(script, args = []) {
  return spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: "utf8" });
}

function modules() {
  const sandbox = { window: { addEventListener() {} } };
  vm.createContext(sandbox);
  for (const file of ["assets/site-core.js", "assets/student-passport.js"]) {
    vm.runInContext(read(file), sandbox, { filename: path.basename(file) });
  }
  return { core: sandbox.window.CahiersCore, passport: sandbox.window.StudentPassport };
}

test("La feuille prépare une impression A4 sans coupure des options", () => {
  const css = read("assets/styles.css");
  assert.ok(css.includes("@media print"));
  const print = css.slice(css.indexOf("@media print"));
  for (const marker of ["break-before: page", "break-inside: avoid", "display: none !important"]) {
    assert.ok(print.includes(marker), `Repère d'impression absent : ${marker}`);
  }
  assert.ok(print.includes(".course-chapter:first-of-type"), "Le premier chapitre doit rester sur la première page");
});

test("Chaque page expose ses métadonnées OpenGraph sans URL absolue", () => {
  const pages = ["index.html", "tableau-de-bord.html", "mentions-legales.html", "offline.html", "bts-cejm.html", "bts-ndrc.html", "bts-sam.html", "1stmg-droit.html", "1stmg-eco.html", "1stmg-mgmt.html", "sup-strategie.html", "sup-luxe.html", "ses-seconde.html", "tstmg-droit.html", "tstmg-eco.html", "tstmg-msgn.html", "bts-ndrc-nego.html", "bts-ndrc-wp.html", "bts-sp3s.html", "sup-paid-media.html"];
  for (const page of pages) {
    const html = read(page);
    assert.ok(html.includes('property="og:title"'), `og:title absent de ${page}`);
    assert.ok(html.includes('property="og:description"'), `og:description absent de ${page}`);
    assert.match(html, /property="og:type" content="(website|article)"/, `og:type absent de ${page}`);
    assert.ok(html.includes('property="og:locale" content="fr_FR"'), `og:locale absent de ${page}`);
    assert.ok(!html.includes('property="og:url"'), `og:url interdit sans domaine définitif : ${page}`);
  }
});

test("Le service worker accepte une activation immédiate", () => {
  const handlers = {};
  let skipped = 0;
  const sandbox = {
    self: {
      location: { origin: "http://127.0.0.1:8000" },
      addEventListener: (type, handler) => { handlers[type] = handler; },
      skipWaiting: async () => { skipped += 1; },
      clients: { claim: async () => {} }
    },
    caches: { open: async () => ({ addAll: async () => {}, put: async () => {}, match: async () => null }), keys: async () => [], delete: async () => {}, match: async () => null },
    fetch: async () => ({ ok: true, clone() { return this; } }),
    Response: { error: () => ({ ok: false }) },
    console
  };
  vm.runInNewContext(read("sw.js"), sandbox, { filename: "sw.js" });
  assert.equal(typeof handlers.message, "function", "Aucun gestionnaire de message");
  handlers.message({ data: { type: "SKIP_WAITING" } });
  assert.equal(skipped, 1);
  handlers.message({ data: { type: "AUTRE" } });
  handlers.message({});
  assert.equal(skipped, 1, "Seul SKIP_WAITING doit relancer l'activation");
});

test("Le script de version de cache incrémente et refuse une régression", () => {
  const copy = path.join(os.tmpdir(), `sw-${process.pid}.js`);
  fs.copyFileSync(path.join(root, "sw.js"), copy);
  const dry = node("scripts/bump-cache.mjs", ["--file", copy, "--dry-run"]);
  assert.equal(dry.status, 0, dry.stderr);
  assert.match(dry.stdout, /^v1 -> v2$/m);
  const regression = node("scripts/bump-cache.mjs", ["--file", copy, "--to", "v1"]);
  assert.notEqual(regression.status, 0, "Une version identique doit être refusée");
  const applied = node("scripts/bump-cache.mjs", ["--file", copy]);
  assert.equal(applied.status, 0, applied.stderr);
  const updated = fs.readFileSync(copy, "utf8");
  assert.ok(updated.includes('const CACHE_VERSION = "v2";'));
  assert.ok(updated.includes("PRECACHE_ASSETS"), "Le précache doit rester intact");
  fs.unlinkSync(copy);
  assert.ok(read("sw.js").includes('const CACHE_VERSION = "v1";'), "Le fichier versionné ne doit pas avoir bougé");
});

test("La migration en ligne de commande produit un contrat version 2", () => {
  const result = node("scripts/migrate-progress.mjs", ["--input", "assets/sample-progress.cahier"]);
  assert.equal(result.status, 0, result.stderr);
  const migrated = JSON.parse(result.stdout);
  assert.equal(migrated.version, 2);
  assert.deepEqual(plain(migrated.courses["bts-cejm"].chaptersCompleted), ["ch01", "ch05"]);
  assert.equal(migrated.courses["bts-cejm"].bestScore, 9);
  assert.equal(migrated.courses["bts-sam"].chaptersCompleted.length, 0);
  const legacy = path.join(os.tmpdir(), `v1-${process.pid}.json`);
  fs.writeFileSync(legacy, JSON.stringify({ version: 1, scores: { "bts-ndrc": { ch02: 7 } } }), "utf8");
  const fromV1 = node("scripts/migrate-progress.mjs", ["--input", legacy]);
  assert.equal(fromV1.status, 0, fromV1.stderr);
  assert.deepEqual(plain(JSON.parse(fromV1.stdout).courses["bts-ndrc"].quizScores), { ch02: 7 });
  fs.unlinkSync(legacy);
  const broken = path.join(os.tmpdir(), `broken-${process.pid}.json`);
  fs.writeFileSync(broken, "{pas du json", "utf8");
  assert.notEqual(node("scripts/migrate-progress.mjs", ["--input", broken]).status, 0);
  assert.notEqual(node("scripts/migrate-progress.mjs", []).status, 0);
  fs.unlinkSync(broken);
});

test("Le fichier d’exemple est importable et son code se décode", () => {
  const { passport } = modules();
  const payload = JSON.parse(read("assets/sample-progress.cahier"));
  assert.equal(payload.format, "cahier-passport");
  const scores = passport.importPayload(payload);
  assert.deepEqual(plain(scores), { "bts-cejm": { ch01: 9, ch02: 6, ch05: 8 }, "bts-sam": { ch01: 7 } });
  const decoded = passport.decode(payload.code);
  assert.equal(decoded.ok, true);
  assert.deepEqual(plain(decoded.scores), plain(scores));
  assert.ok(payload.code.length < 200);
});

test("Le codec résiste à 500 échantillons aléatoires", () => {
  const { passport } = modules();
  let seed = 20261231;
  const random = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const courses = ["bts-cejm", "bts-ndrc", "bts-sam"];
  for (let round = 0; round < 500; round += 1) {
    const scores = {};
    const courseCount = 1 + Math.floor(random() * 3);
    for (let index = 0; index < courseCount; index += 1) {
      const courseId = courses[Math.floor(random() * courses.length)];
      const chapters = {};
      const chapterCount = 1 + Math.floor(random() * 8);
      for (let chapter = 0; chapter < chapterCount; chapter += 1) {
        chapters[`ch${String(1 + Math.floor(random() * 15)).padStart(2, "0")}`] = 1 + Math.floor(random() * 10);
      }
      scores[courseId] = chapters;
    }
    const code = passport.encode(scores);
    const decoded = passport.decode(code);
    assert.equal(decoded.ok, true, `Échec au tirage ${round}`);
    assert.deepEqual(plain(decoded.scores), plain(passport.readScores(scores)));
  }
});

test("Les garde-fous WebKit du référentiel sont respectés", () => {
  const css = read("assets/styles.css");
  assert.ok(!/overflow-x\s*:\s*hidden/.test(css), "overflow-x hidden interdit, utiliser clip");
  assert.ok(!/border-image/.test(css), "border-image interdit avec border-radius");
  assert.ok(/input,\s*\nselect,\s*\ntextarea\s*\{\s*\n\s*font-size: max\(16px, 1rem\)/.test(css), "Taille de police anti-zoom absente");
  assert.ok(css.includes("min-height: 44px"), "Cible tactile de 44px absente");
  assert.ok(css.includes("prefers-reduced-motion: reduce"));
  assert.ok(css.includes("aspect-ratio: 16 / 9"));
});
