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

test("Les fichiers importés restent inertes : aucune page du socle ne les charge", () => {
  const pages = ["index.html", "bts-cejm.html", "bts-ndrc.html", "bts-sam.html", "tableau-de-bord.html", "mentions-legales.html", "offline.html", "sw.js"];
  for (const page of pages) {
    const source = read(page);
    for (const file of ["quiz-1stmg.js", "quiz-sup.js", "course-reader.js"]) {
      assert.ok(!source.includes(file), `${page} référence ${file} : les fichiers importés doivent rester non chargés`);
    }
  }
  const manifest = read("manifest.webmanifest");
  const kit = ["quiz-1stmg.js", "quiz-sup.js", "course-reader.js"].every((file) => {
    assert.ok(!read("docs/wix/paquet-collage-manuel.md").includes(`chargement de ${file}`));
    return true;
  });
  assert.ok(kit && !manifest.includes("quiz-1stmg") && !manifest.includes("quiz-sup") && !manifest.includes("course-reader"));
});
