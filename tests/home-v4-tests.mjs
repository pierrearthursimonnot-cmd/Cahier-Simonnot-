import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const BANK_FILES = [
  "assets/quiz-bts.js",
  "assets/quiz-1stmg.js",
  "assets/quiz-sup.js",
  "assets/quiz-ses.js",
  "assets/quiz-tstmg.js"
];

function load(extra = []) {
  const sandbox = { window: { addEventListener: () => {} }, URLSearchParams };
  vm.createContext(sandbox);
  for (const file of [...BANK_FILES, "assets/site-core.js", "assets/home-v4.js", ...extra]) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  return sandbox.window;
}

test("L'accueil charge la mise en page Bento sans dépasser son plafond", () => {
  const html = read("index.html");
  assert.ok(html.includes("assets/home-v4.css"));
  assert.ok(html.includes("assets/home-v4.js"));
  assert.ok(fs.statSync(path.join(root, "index.html")).size < 11000);
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  for (const reference of references) {
    if (reference.startsWith("#")) continue;
    assert.ok(!/^(?:https?:)?\/\//.test(reference), `Référence externe : ${reference}`);
    assert.ok(fs.existsSync(path.join(root, reference.split("#")[0])), `Fichier absent : ${reference}`);
  }
});

test("Le module Bento ne fait aucun appel réseau et n embarque aucune URL externe", () => {
  const source = read("assets/home-v4.js");
  assert.ok(!/\bfetch\s*\(/.test(source));
  assert.ok(!/XMLHttpRequest/.test(source));
  assert.ok(!/https?:\/\//.test(source));
  const css = read("assets/home-v4.css");
  assert.ok(!/https?:\/\//.test(css));
  assert.ok(!/@import\s/.test(css));
});

test("Chaque parcours est rangé dans son cycle", () => {
  const { HomeV4, CahiersCore } = load();
  for (const course of CahiersCore.courses) {
    const cycle = HomeV4.cycleOf(course.id);
    assert.ok(["lycee", "bts", "superieur"].includes(cycle), `Cycle invalide pour ${course.id}`);
    if (course.id.startsWith("bts-")) assert.equal(cycle, "bts");
    if (course.id.startsWith("sup-")) assert.equal(cycle, "superieur");
    if (/^(ses|1stmg|tstmg)-/.test(course.id)) assert.equal(cycle, "lycee");
  }
  assert.deepEqual(Array.from(HomeV4.CYCLE_ORDER), ["tous", "lycee", "bts", "superieur"]);
});

test("La bannière de reprise cible le dernier chapitre visité le plus récent", () => {
  const { HomeV4, CahiersCore, QUIZ_BANK } = load();
  const empty = CahiersCore.emptyProgress();
  assert.equal(HomeV4.repriseTarget(empty, CahiersCore.courses, QUIZ_BANK), null);
  let progress = CahiersCore.recordScore(empty, "bts-sam", "ch02", 9, QUIZ_BANK);
  progress = CahiersCore.recordScore(progress, "ses-seconde", "ch04", 10, QUIZ_BANK);
  progress.courses["ses-seconde"].updatedAt = 1;
  progress.courses["bts-sam"].updatedAt = 2;
  const target = HomeV4.repriseTarget(progress, CahiersCore.courses, QUIZ_BANK);
  assert.equal(target.courseId, "bts-sam");
  assert.equal(target.chapterId, "ch02");
  progress.courses["bts-sam"].lastVisitedChapter = "ch99";
  assert.equal(HomeV4.repriseTarget(progress, CahiersCore.courses, QUIZ_BANK).courseId, "ses-seconde", "Un chapitre inconnu doit être ignoré");
});

test("La jauge de tuile compte les chapitres maîtrisés du parcours", () => {
  const { HomeV4, CahiersCore, QUIZ_BANK } = load();
  let progress = CahiersCore.recordScore(CahiersCore.emptyProgress(), "bts-sam", "ch01", 9, QUIZ_BANK);
  progress = CahiersCore.recordScore(progress, "bts-sam", "ch02", 6, QUIZ_BANK);
  const mastery = HomeV4.masteryOf(progress, "bts-sam", QUIZ_BANK);
  assert.equal(mastery.total, 5);
  assert.equal(mastery.done, 1, "Seul le score à 8 ou plus compte comme acquis");
  assert.ok(mastery.ratio > 0 && mastery.ratio < 1);
  const unknown = HomeV4.masteryOf(CahiersCore.emptyProgress(), "inconnu", QUIZ_BANK);
  assert.equal(unknown.done, 0);
  assert.equal(unknown.total, 0);
  assert.equal(unknown.ratio, 0);
});

test("Le lecteur dynamique embarque le mode classe et la réservation vidéo 16/9", () => {
  const app = read("assets/parcours-app.js");
  assert.ok(app.includes("mode-classe"));
  assert.ok(app.includes('aria-pressed'));
  const css = read("assets/parcours.css");
  assert.ok(css.includes("body.mode-classe"));
  assert.ok(css.includes("aspect-ratio: 16 / 9"));
});

test("La feuille Bento réserve la hauteur de la bannière contre le CLS", () => {
  const css = read("assets/home-v4.css");
  assert.ok(css.includes("min-height: 88px"));
  assert.ok(css.includes("content-visibility: auto"));
  assert.ok(css.includes("contain-intrinsic-size"));
  assert.ok(css.includes("prefers-reduced-motion: reduce"));
});
