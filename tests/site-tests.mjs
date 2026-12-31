import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(read("assets/quiz-bts.js"), sandbox, { filename: "quiz-bts.js" });
vm.runInContext(read("assets/site-core.js"), sandbox, { filename: "site-core.js" });
const bank = sandbox.window.QUIZ_BANK;
const core = sandbox.window.CahiersCore;
const plain = (value) => JSON.parse(JSON.stringify(value));

test("La banque contient 3 parcours, 25 chapitres et 250 QCM valides", () => {
  assert.deepEqual(plain(core.countBank(bank)), { courses: 3, chapters: 25, questions: 250 });
  for (const course of core.courses) {
    const chapters = bank[course.id];
    for (const [chapterId, questions] of Object.entries(chapters)) {
      assert.match(chapterId, /^ch\d{2}$/);
      assert.equal(questions.length, 10);
      for (const question of questions) {
        assert.equal(typeof question.q, "string");
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options).size, 4);
        assert.ok(Number.isInteger(question.answer));
        assert.ok(question.answer >= 0 && question.answer < 4);
        assert.equal(typeof question.rule, "string");
        assert.ok(question.rule.length > 0);
      }
    }
  }
});

test("La recherche locale ignore les accents et filtre les questions", () => {
  const pestel = core.filterQuestions(bank, "PESTEL", 50);
  assert.ok(pestel.length > 0);
  assert.ok(pestel.every((result) => result.question && result.courseId && result.chapterId));
  const prevention = core.filterQuestions(bank, "prevention", 50);
  assert.ok(prevention.length > 0);
  assert.equal(core.filterQuestions(bank, "x", 50).length, 0);
  assert.equal(core.filterQuestions(bank, "", 50).length, 0);
  assert.equal(core.filterQuestions(bank, "entreprise", 3).length, 3);
});

test("La normalisation et l’échappement HTML sont stables", () => {
  assert.equal(core.normalize("  Prévention   ÉLECTROnique "), "prevention electronique");
  assert.equal(core.escapeHtml("<b>A & B</b>\"'"), "&lt;b&gt;A &amp; B&lt;/b&gt;&quot;&#039;");
});

test("Le contrat v2 valide les scores et conserve le meilleur score", () => {
  assert.equal(core.version, 2);
  assert.equal(core.storageKey, "portail_acad_progress_v2");
  assert.equal(core.progressEvent, "portail:progress-updated");
  assert.deepEqual(plain(core.emptyProgress()), { version: 2, courses: {} });
  const current = { version: 2, courses: { "bts-cejm": { quizScores: { ch01: 8 } } } };
  const incoming = { version: 2, courses: { "bts-cejm": { quizScores: { ch01: 5, ch02: 9 } }, "bts-sam": { quizScores: { ch01: 7 } } } };
  const merged = core.mergeProgress(current, incoming, bank);
  assert.equal(merged.version, 2);
  assert.equal(merged.courses["bts-cejm"].quizScores.ch01, 8);
  assert.equal(merged.courses["bts-cejm"].quizScores.ch02, 9);
  assert.equal(merged.courses["bts-sam"].quizScores.ch01, 7);
  assert.deepEqual(plain(core.summarizeProgress(merged, bank)), { completed: 3, average: 8 });
  const invalid = core.validateProgress({ version: 2, courses: { "bts-cejm": { quizScores: { ch01: 11, ch02: -2, ch03: null, ch04: "7", ch99: 4 } }, inconnue: { quizScores: { ch01: 5 } } } }, bank);
  assert.deepEqual(plain(invalid), { version: 2, courses: {} });
  assert.equal(core.validateProgress({ version: 1, scores: {} }, bank), null);
  assert.equal(core.validateProgress({ version: 2, scores: {} }, bank), null);
});

test("Le seuil de maîtrise et le dernier chapitre sont consignés", () => {
  let progress = core.emptyProgress();
  progress = core.recordScore(progress, "bts-cejm", "ch01", 9, bank);
  progress = core.recordScore(progress, "bts-cejm", "ch02", 6, bank);
  progress = core.recordScore(progress, "bts-cejm", "ch01", 4, bank);
  const course = progress.courses["bts-cejm"];
  assert.deepEqual(plain(course.chaptersCompleted), ["ch01"]);
  assert.equal(course.quizScores.ch01, 9);
  assert.equal(course.quizScores.ch02, 6);
  assert.equal(course.bestScore, 9);
  assert.equal(course.lastVisitedChapter, "ch01");
  assert.equal(typeof course.updatedAt, "number");
  assert.deepEqual(plain(core.recordScore(progress, "bts-cejm", "ch03", 11, bank)), plain(progress));
  assert.deepEqual(plain(core.recordScore(progress, "inconnu", "ch01", 5, bank)), plain(progress));
});

test("Les exports version 1 sont migrés vers le contrat version 2", () => {
  const legacy = { version: 1, scores: { "bts-cejm": { ch01: 8, ch02: 10 }, "bts-sam": { ch01: 7 } } };
  const migrated = core.migrateProgress(legacy, bank);
  assert.equal(migrated.version, 2);
  assert.equal(migrated.courses["bts-cejm"].quizScores.ch01, 8);
  assert.equal(migrated.courses["bts-cejm"].bestScore, 10);
  assert.deepEqual(plain(migrated.courses["bts-cejm"].chaptersCompleted), ["ch01", "ch02"]);
  assert.equal(migrated.courses["bts-sam"].chaptersCompleted.length, 0);
  assert.deepEqual(plain(core.summarizeProgress(migrated, bank)), { completed: 3, average: 8.3 });
  assert.equal(core.migrateProgress({ version: 3 }, bank), null);
  assert.equal(core.migrateProgress(null, bank), null);
});

test("Les références HTML sont locales et les ancres existent", () => {
  const html = read("index.html");
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(references.length >= 8);
  for (const reference of references) {
    if (reference.startsWith("#")) {
      const id = reference.slice(1);
      assert.ok(id.length > 0, "Ancre vide interdite");
      assert.ok(html.includes(`id="${id}"`), `Ancre absente: ${reference}`);
    } else {
      assert.ok(!/^(?:https?:)?\/\//.test(reference), `Référence externe: ${reference}`);
      assert.ok(fs.existsSync(path.join(root, reference)), `Fichier absent: ${reference}`);
    }
  }
  assert.ok(!html.includes("href=\"#\""));
  assert.ok(html.includes("lang=\"fr\""));
  assert.ok(html.includes("name=\"viewport\""));
  assert.ok(html.includes("connect-src 'none'"));
});

test("Le socle ne contient aucune requête tierce", () => {
  const files = ["index.html", "assets/styles.css", "assets/site-core.js", "assets/home-v3.js"];
  for (const file of files) {
    const source = read(file);
    assert.ok(!/https?:\/\//i.test(source), `URL externe dans ${file}`);
    assert.ok(!/@import\s/i.test(source), `Import CSS dans ${file}`);
    assert.ok(!/\bfetch\s*\(/.test(source), `Appel fetch dans ${file}`);
    assert.ok(!/XMLHttpRequest/.test(source), `Appel XHR dans ${file}`);
    assert.ok(!source.includes("\u2014"), `Tiret cadratin dans ${file}`);
  }
});

test("La feuille de style couvre mobile, contraste et préférences utilisateur", () => {
  const css = read("assets/styles.css");
  assert.ok(css.includes("--bg-canvas"));
  assert.ok(css.includes("system-ui"));
  assert.ok(css.includes("clamp("));
  assert.ok(css.includes("min-height: 44px"));
  assert.ok(css.includes("@media (max-width: 820px)"));
  assert.ok(css.includes("@media (max-width: 520px)"));
  assert.ok(css.includes("prefers-color-scheme: dark"));
  assert.ok(css.includes("prefers-reduced-motion: reduce"));
  assert.ok(css.includes("scroll-margin-top: 96px"));
});

test("Le moteur couvre recherche, lecture, export, import et effacement local", () => {
  const source = read("assets/home-v3.js");
  for (const marker of ["localStorage", "filterQuestions", "showModal", "exportProgress", "importProgress", "clearProgress", "FormData", "storage"]) {
    assert.ok(source.includes(marker), `Fonction absente: ${marker}`);
  }
  assert.ok(source.includes(".cahier"));
  assert.ok(source.includes("Ctrl / Cmd + K") || read("index.html").includes("Ctrl / Cmd + K"));
});

test("Le socle reste léger hors banque de QCM", () => {
  const files = ["index.html", "assets/styles.css", "assets/site-core.js", "assets/home-v3.js"];
  const bytes = files.reduce((total, file) => total + fs.statSync(path.join(root, file)).size, 0);
  assert.ok(bytes < 60000, `Socle trop lourd: ${bytes} octets`);
  return { bytes };
});
