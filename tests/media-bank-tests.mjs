import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function load(files) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of files) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  return sandbox.window;
}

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

test("Le registre média couvre exactement les chapitres des banques", () => {
  const { MEDIA_BANK, QUIZ_BANK } = load([...BANK_FILES, "assets/media-bank.js"]);
  const expected = {};
  let total = 0;
  for (const [courseId, chapters] of Object.entries(QUIZ_BANK)) {
    expected[courseId] = Object.keys(chapters).sort();
    total += expected[courseId].length;
  }
  assert.equal(total, 130);
  assert.deepEqual(Object.keys(MEDIA_BANK).sort(), Object.keys(expected).sort());
  for (const [courseId, chapters] of Object.entries(expected)) {
    assert.ok(MEDIA_BANK[courseId], `Parcours absent du registre : ${courseId}`);
    assert.deepEqual(Object.keys(MEDIA_BANK[courseId]).sort(), chapters, `Chapitres du registre différents pour ${courseId}`);
  }
});

test("Chaque entrée respecte le contrat des médias, vide ou valide", () => {
  const window = load([...BANK_FILES, "assets/media-bank.js"]);
  const youtubeId = /^[A-Za-z0-9_-]{11}$/;
  const httpsUrl = /^https:\/\/[^\s"]+$/;
  const duration = /^\d{1,2}:[0-5]\d$/;
  for (const chapters of Object.values(window.MEDIA_BANK)) {
    for (const [chapterId, media] of Object.entries(chapters)) {
      assert.ok(media && typeof media === "object" && !Array.isArray(media), `${chapterId} doit être un objet`);
      assert.ok(media.youtubeId === "" || youtubeId.test(media.youtubeId), `youtubeId invalide ${chapterId}`);
      assert.ok(!media.videoUrl || httpsUrl.test(media.videoUrl), `videoUrl invalide ${chapterId}`);
      assert.ok(!media.audioUrl || httpsUrl.test(media.audioUrl), `audioUrl invalide ${chapterId}`);
      assert.ok(!media.audioDuration || duration.test(media.audioDuration), `audioDuration invalide ${chapterId}`);
      if (media.title !== undefined) {
        assert.equal(typeof media.title, "string");
        assert.ok(media.title.trim().length > 0, `titre vide ${chapterId}`);
      }
      if (media.youtubeId && !media.videoUrl) {
        assert.fail(`videoUrl attendue quand youtubeId est présent ${chapterId}`);
      }
    }
  }
});

test("Aucun titre inventé : les titres du registre sont les intitulés sourcés", () => {
  const window = load([...BANK_FILES, "assets/chapter-titles.js", "assets/media-bank.js"]);
  const titles = window.CahiersChapterTitles;
  for (const [courseId, chapters] of Object.entries(window.MEDIA_BANK)) {
    for (const [chapterId, media] of Object.entries(chapters)) {
      const sourced = titles[courseId] && titles[courseId][chapterId];
      if (sourced) assert.equal(media.title, sourced, `titre divergent ${courseId}.${chapterId}`);
      else assert.equal(media.title, undefined, `titre sans source ${courseId}.${chapterId}`);
    }
  }
});

test("Le registre reste hors precache et hors pages sans moteur, sans placeholder", () => {
  assert.ok(!read("sw.js").includes("media-bank"), "le registre ne doit pas être precache");
  for (const page of ["index.html", "tableau-de-bord.html", "mentions-legales.html", "offline.html"]) {
    assert.ok(!read(page).includes("media-bank"), `${page} ne doit pas référencer le registre`);
  }
  assert.ok(!/placeholder|todo|tbd|mock|example\.com/i.test(read("assets/media-bank.js")), "aucun placeholder dans le registre");
});
