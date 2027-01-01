import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(read("assets/quiz-bts.js"), sandbox, { filename: "quiz-bts.js" });
vm.runInContext(read("assets/quiz-1stmg.js"), sandbox, { filename: "quiz-1stmg.js" });
vm.runInContext(read("assets/quiz-sup.js"), sandbox, { filename: "quiz-sup.js" });
vm.runInContext(read("assets/quiz-ses.js"), sandbox, { filename: "quiz-ses.js" });
vm.runInContext(read("assets/quiz-tstmg.js"), sandbox, { filename: "quiz-tstmg.js" });
vm.runInContext(read("assets/quiz-lot2-msgn.js"), sandbox, { filename: "quiz-lot2-msgn.js" });
vm.runInContext(read("assets/quiz-lot2-nego.js"), sandbox, { filename: "quiz-lot2-nego.js" });
vm.runInContext(read("assets/quiz-lot2-wp.js"), sandbox, { filename: "quiz-lot2-wp.js" });
vm.runInContext(read("assets/quiz-lot2-sp3s.js"), sandbox, { filename: "quiz-lot2-sp3s.js" });
vm.runInContext(read("assets/quiz-lot2-paid.js"), sandbox, { filename: "quiz-lot2-paid.js" });
vm.runInContext(read("assets/site-core.js"), sandbox, { filename: "site-core.js" });
const bank = sandbox.window.QUIZ_BANK;
const core = sandbox.window.CahiersCore;
const plain = (value) => JSON.parse(JSON.stringify(value));

test("La banque contient 16 parcours, 130 chapitres et 1 300 QCM valides", () => {
  assert.deepEqual(plain(core.countBank(bank)), { courses: 16, chapters: 130, questions: 1300 });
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
  for (const marker of ["localStorage", "filterQuestions", "showModal", "exportProgress", "importProgress", "clearProgress", "FormData", "storage", "progressEvent", "legacyStorageKey", "CustomEvent", "dispatchEvent", "recordScore"]) {
    assert.ok(source.includes(marker), `Fonction absente: ${marker}`);
  }
  assert.ok(source.includes(".cahier"));
  assert.ok(source.includes("Ctrl / Cmd + K") || read("index.html").includes("Ctrl / Cmd + K"));
});

test("Le socle reste léger hors banque de QCM", () => {
  const ceilings = {
    "index.html": 13500, // plafond relev avec le catalogue (16 parcours) et la modale QR de séance
    "assets/styles.css": 36000, // plafond relev avec les styles TBI, 4 temps, QR et audio
    "assets/site-core.js": 12000, // plafond relev avec le catalogue (16 parcours)
    "assets/home-v3.js": 30000 // plafond relev avec le lecteur 4 temps et le QR de séance
  };
  let bytes = 0;
  for (const [file, ceiling] of Object.entries(ceilings)) {
    const size = fs.statSync(path.join(root, file)).size;
    assert.ok(size < ceiling, `${file} dépasse son plafond: ${size} octets`);
    bytes += size;
  }
  assert.ok(bytes < 90000, `Socle trop lourd: ${bytes} octets`); // socle 16 parcours + lecteur 4 temps
  return { bytes };
});

test("Les fiches de révision statiques reflètent la banque de QCM", () => {
  const escape = core.escapeHtml;
  for (const course of core.courses) {
    const file = `${course.id}.html`;
    const html = read(file);
    const chapters = bank[course.id];
    const chapterIds = Object.keys(chapters).sort();
    const questionCount = chapterIds.reduce((total, chapterId) => total + chapters[chapterId].length, 0);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `Titre principal unique attendu dans ${file}`);
    assert.ok(html.includes('lang="fr"'), `Langue absente dans ${file}`);
    assert.ok(html.includes('name="viewport"'), `Viewport absent dans ${file}`);
    assert.match(html, /<title>[^<]{50,65}<\/title>/, `Titre hors cible dans ${file}`);
    assert.match(html, /name="description" content="[^"]{150,175}"/, `Description hors cible dans ${file}`);
    assert.ok(html.includes('"@type":"Course"'), `Données structurées absentes dans ${file}`);
    assert.ok(!html.includes('"@type":"Person"'), `Auteur nominatif interdit dans ${file}`);
    assert.ok(html.includes(`${chapterIds.length} chapitres`), `Nombre de chapitres absent dans ${file}`);
    assert.ok(html.includes(`${questionCount} questions`), `Nombre de questions absent dans ${file}`);
    for (const chapterId of chapterIds) {
      assert.ok(html.includes(`id="${chapterId}"`), `Section absente dans ${file}: ${chapterId}`);
      const heading = html.match(new RegExp(`id="${chapterId}-title">([^<]+)</h2>`));
      assert.ok(heading, `Titre de chapitre absent dans ${file}: ${chapterId}`);
      assert.ok(heading[1].startsWith(`Chapitre ${chapterId.replace(/\D/g, "")}`), `Titre de chapitre altéré dans ${file}: ${chapterId}`);
      for (const question of chapters[chapterId]) {
        assert.ok(html.includes(escape(question.q)), `Question absente dans ${file}`);
        assert.ok(!html.includes(escape(question.rule)), `Règle pédagogique publiée dans ${file}`);
      }
    }
  }
});

test("Les fiches statiques sont liées depuis l’accueil avec les bons volumes", () => {
  const index = read("index.html");
  for (const course of core.courses) {
    const chapters = bank[course.id];
    const chapterCount = Object.keys(chapters).length;
    const questionCount = Object.values(chapters).reduce((total, questions) => total + questions.length, 0);
    const link = index.match(new RegExp(`href="${course.id}\\.html">([^<]+)<`));
    assert.ok(link, `Lien absent vers ${course.id}.html`);
    assert.ok(link[1].includes(`${chapterCount} ch.`), `Chapitres désynchronisés: ${link[1]}`);
    assert.ok(link[1].includes(`${questionCount} QCM`), `QCM désynchronisés: ${link[1]}`);
  }
});

test("Les pages de cours générées sont à jour et le plan de site se construit", () => {
  const check = spawnSync(process.execPath, ["scripts/build-course-pages.mjs", "--check"], { cwd: root, encoding: "utf8" });
  assert.equal(check.status, 0, check.stderr || check.stdout);
  const sitemap = spawnSync(process.execPath, ["scripts/build-sitemap.mjs", "--base-url", "https://exemple.fr"], { cwd: root, encoding: "utf8" });
  assert.equal(sitemap.status, 0, sitemap.stderr);
  assert.ok(sitemap.stdout.includes("https://exemple.fr/bts-cejm.html"));
  // Accueil + un URL par parcours + les 4 pages éditoriales transversales (glossaire, méthodologie, plan du site, accessibilité).
  assert.equal((sitemap.stdout.match(/<loc>/g) || []).length, core.courses.length + 5);
  const missing = spawnSync(process.execPath, ["scripts/build-sitemap.mjs"], { cwd: root, encoding: "utf8" });
  assert.notEqual(missing.status, 0);
});
