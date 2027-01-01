import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const BANK_FILES = [
  "assets/quiz-bts.js",
  "assets/quiz-1stmg.js",
  "assets/quiz-sup.js",
  "assets/quiz-ses.js",
  "assets/quiz-tstmg.js",
  "assets/quiz-lot2-msgn.js",
  "assets/quiz-lot2-nego.js",
  "assets/quiz-lot2-wp.js",
  "assets/quiz-lot2-sp3s.js",
  "assets/quiz-lot2-paid.js"
];

function loadBank() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of BANK_FILES) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  return sandbox.window.QUIZ_BANK;
}

test("Le générateur de schémas est à jour (mode --check)", () => {
  const result = spawnSync(process.execPath, ["scripts/build-chapter-schemas.mjs", "--check"], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("Les 130 schémas SVG existent, un par chapitre de la banque", () => {
  const bank = loadBank();
  let total = 0;
  for (const [courseId, chapters] of Object.entries(bank)) {
    for (const chapterId of Object.keys(chapters)) {
      const file = path.join(root, "assets", "schemas", courseId, `${chapterId}.svg`);
      assert.ok(fs.existsSync(file), `Schéma absent : ${courseId}/${chapterId}.svg`);
      total += 1;
    }
  }
  assert.equal(total, 130);
});

test("Chaque schéma est accessible, autonome et conforme à la charte", () => {
  const bank = loadBank();
  const personalEmail = /\b[\w.+-]+@(?:gmail|yahoo|hotmail|outlook|icloud|free|orange|wanadoo|sfr|laposte)\.[a-z]{2,}\b/i;
  for (const [courseId, chapters] of Object.entries(bank)) {
    for (const chapterId of Object.keys(chapters)) {
      const svg = read(path.join("assets", "schemas", courseId, `${chapterId}.svg`));
      assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'), `${courseId}/${chapterId} : balise svg manquante`);
      assert.ok(svg.includes('role="img"'), `${courseId}/${chapterId} : role img manquant`);
      assert.ok(/<title id="schema-title">[^<]{3,}<\/title>/.test(svg), `${courseId}/${chapterId} : <title> requis`);
      assert.ok(/<desc id="schema-desc">[^<]{10,}<\/desc>/.test(svg), `${courseId}/${chapterId} : <desc> requis`);
      assert.ok(svg.includes('viewBox="0 0 800 540"'), `${courseId}/${chapterId} : viewBox attendu`);
      const withoutXmlns = svg.replace('xmlns="http://www.w3.org/2000/svg"', "");
      assert.ok(!/https?:\/\//i.test(withoutXmlns), `${courseId}/${chapterId} : aucune URL externe`);
      assert.ok(!personalEmail.test(svg), `${courseId}/${chapterId} : donnée personnelle`);
      assert.ok(svg.includes('stroke-width="1.5"'), `${courseId}/${chapterId} : filet de 1,5 px requis`);
      assert.ok(svg.includes("#0B1E3F") && svg.includes("#AE8112"), `${courseId}/${chapterId} : palette Bleu Nuit / Laiton requise`);
    }
  }
});

test("Les schémas ne sont pas précachés par le service worker", () => {
  const sw = read("sw.js");
  assert.ok(!sw.includes("schemas/"), "Les schémas restent mis en cache à l'usage, hors précache");
});

test("Les fiches de cours embarquent le schéma de chaque chapitre", () => {
  const bank = loadBank();
  const pages = { "ses-seconde": "ses-seconde.html", "bts-cejm": "bts-cejm.html", "tstmg-eco": "tstmg-eco.html", "sup-luxe": "sup-luxe.html" };
  for (const [courseId, page] of Object.entries(pages)) {
    const html = read(page);
    for (const chapterId of Object.keys(bank[courseId])) {
      assert.ok(
        html.includes(`assets/schemas/${courseId}/${chapterId}.svg`),
        `Schéma non embarqué dans ${page} pour ${chapterId}`
      );
    }
  }
});

test("Le lecteur interactif affiche le schéma du chapitre", () => {
  const home = read("assets/home-v3.js");
  assert.ok(home.includes("assets/schemas/"), "Le lecteur référence le schéma du chapitre");
  assert.ok(home.includes("schema-block"), "Le bloc schéma est repliable dans le lecteur");
});
