import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function loadBank(file) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(read(file), sandbox, { filename: file });
  return sandbox.window.QUIZ_BANK;
}

function checkBank(bank, expected) {
  assert.deepEqual(Object.keys(bank).sort(), Object.keys(expected).sort());
  for (const [course, chapters] of Object.entries(expected)) {
    const ids = Object.keys(bank[course]);
    assert.equal(ids.length, chapters, `${course} : ${chapters} chapitres attendus`);
    for (const id of ids) {
      const list = bank[course][id];
      assert.ok(Array.isArray(list) && list.length === 10, `${course}/${id} : 10 questions attendues`);
      for (const question of list) {
        assert.ok(typeof question.q === "string" && question.q.length > 0);
        assert.ok(Array.isArray(question.options) && question.options.length === 4);
        assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer <= 3);
        assert.ok(typeof question.rule === "string" && question.rule.length > 0);
      }
    }
  }
}

test("La banque Première STMG importée compte 260 questions en 26 chapitres", () => {
  checkBank(loadBank("assets/quiz-1stmg.js"), { "1stmg-droit": 9, "1stmg-eco": 9, "1stmg-mgmt": 8 });
});

test("La banque Supérieur importée compte 180 questions en 18 chapitres", () => {
  checkBank(loadBank("assets/quiz-sup.js"), { "sup-strategie": 8, "sup-luxe": 10 });
});

test("La banque SES Seconde importée compte 60 questions en 6 chapitres", () => {
  checkBank(loadBank("assets/quiz-ses.js"), { "ses-seconde": 6 });
});

test("La banque Terminale STMG compte 220 questions en 22 chapitres", () => {
  checkBank(loadBank("assets/quiz-tstmg.js"), { "tstmg-droit": 10, "tstmg-eco": 12 });
  checkBank(loadBank("assets/quiz-lot2-msgn.js"), { "tstmg-msgn": 10 });
  checkBank(loadBank("assets/quiz-lot2-nego.js"), { "bts-ndrc-nego": 6 });
  checkBank(loadBank("assets/quiz-lot2-wp.js"), { "bts-ndrc-wp": 4 });
  checkBank(loadBank("assets/quiz-lot2-sp3s.js"), { "bts-sp3s": 5 });
  checkBank(loadBank("assets/quiz-lot2-paid.js"), { "sup-paid-media": 8 });
});

test("Les banques importées alimentent l'accueil et le tableau de bord, sans precache ni moteur dédié", () => {
  for (const page of ["index.html", "tableau-de-bord.html"]) {
    const source = read(page);
    for (const file of ["quiz-1stmg.js", "quiz-sup.js", "quiz-ses.js", "quiz-tstmg.js"]) {
      assert.ok(source.includes(file), `${page} doit charger ${file}`);
    }
  }
  for (const page of ["bts-cejm.html", "bts-ndrc.html", "bts-sam.html", "ses-seconde.html", "tstmg-droit.html", "tstmg-eco.html", "mentions-legales.html", "offline.html", "sw.js", "manifest.webmanifest"]) {
    const source = read(page);
    for (const file of ["quiz-1stmg.js", "quiz-sup.js", "quiz-ses.js", "quiz-tstmg.js", "course-reader.js"]) {
      assert.ok(!source.includes(file), `${page} ne doit pas référencer ${file}`);
    }
  }
  assert.ok(!read("index.html").includes("course-reader.js"), "course-reader.js reste réservé au moteur Wix");
  assert.ok(!read("sw.js").includes("quiz-bts.js"), "La banque reste mise en cache à l'usage, pas en precache");
  assert.ok(!read("docs/wix/paquet-collage-manuel.md").includes("chargement de quiz-1stmg.js"));
});
