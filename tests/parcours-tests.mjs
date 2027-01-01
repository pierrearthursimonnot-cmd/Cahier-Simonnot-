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

function load() {
  const sandbox = { window: { addEventListener: () => {} }, URLSearchParams };
  vm.createContext(sandbox);
  for (const file of [...BANK_FILES, "assets/site-core.js", "assets/chapter-titles.js", "assets/media-bank.js", "assets/youtube-lite-rgpd.js", "assets/parcours-app.js"]) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  return sandbox.window;
}

test("La page cours.html charge le socle, les banques et le moteur sans ressource tierce", () => {
  const html = read("cours.html");
  assert.ok(html.includes('lang="fr"'));
  assert.ok(html.includes('name="viewport"'));
  assert.ok(html.includes("connect-src 'none'"));
  assert.ok(html.includes("frame-src https://www.youtube-nocookie.com"));
  assert.ok(html.includes('id="course-app"'));
  assert.ok(html.includes("<noscript>"));
  for (const asset of ["assets/parcours-app.js", "assets/parcours.css", "assets/media-bank.js", "assets/youtube-lite-rgpd.js", "assets/site-core.js", "assets/chapter-titles.js"]) {
    assert.ok(html.includes(asset), `Ressource absente de cours.html : ${asset}`);
  }
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  for (const reference of references) {
    if (reference.startsWith("#")) continue;
    assert.ok(!/^(?:https?:)?\/\//.test(reference), `Référence externe dans cours.html : ${reference}`);
    const file = reference.split("#")[0];
    assert.ok(fs.existsSync(path.join(root, file)), `Fichier absent : ${reference}`);
  }
  assert.ok(!/\bfetch\s*\(/.test(html) && !/XMLHttpRequest/.test(html));
});

test("Le moteur ne contient aucun appel réseau ni URL externe codée en dur", () => {
  const source = read("assets/parcours-app.js");
  assert.ok(!/\bfetch\s*\(/.test(source));
  assert.ok(!/XMLHttpRequest/.test(source));
  const urls = [...source.matchAll(/(["'`])(https?:\/\/[^"'`\s]+)\1/g)].map((match) => match[2]);
  for (const url of urls) {
    assert.equal(new URL(url).hostname, "www.youtube-nocookie.com", `Hôte non autorisé : ${url}`);
  }
});

test("resolveCourseId valide le paramètre parcours contre le catalogue", () => {
  const { ParcoursApp, CahiersCore } = load();
  for (const course of CahiersCore.courses) {
    assert.equal(ParcoursApp.resolveCourseId(`?parcours=${course.id}`, CahiersCore.courses), course.id);
  }
  assert.equal(ParcoursApp.resolveCourseId("?parcours=inconnu", CahiersCore.courses), null);
  assert.equal(ParcoursApp.resolveCourseId("", CahiersCore.courses), null);
  assert.equal(ParcoursApp.resolveCourseId("?autre=x", CahiersCore.courses), null);
});

test("Les chapitres d'un parcours suivent les banques, triés", () => {
  const { ParcoursApp, QUIZ_BANK, CahiersCore } = load();
  for (const course of CahiersCore.courses) {
    const ids = Array.from(ParcoursApp.chapterIdsOf(QUIZ_BANK, course.id));
    assert.deepEqual(ids, Object.keys(QUIZ_BANK[course.id]).filter((id) => Array.isArray(QUIZ_BANK[course.id][id])).sort());
  }
  assert.deepEqual(Array.from(ParcoursApp.chapterIdsOf(QUIZ_BANK, "inconnu")), []);
});

test("Les titres de chapitres viennent du référentiel ou du repli Chapitre NN", () => {
  const { ParcoursApp, CahiersChapterTitles } = load();
  assert.equal(ParcoursApp.chapterTitle(CahiersChapterTitles, "bts-cejm", "ch01"), CahiersChapterTitles["bts-cejm"].ch01);
  assert.equal(ParcoursApp.chapterTitle(CahiersChapterTitles, "bts-cejm", "ch05"), "Chapitre 5");
  assert.equal(ParcoursApp.chapterNumber("ch07"), 7);
});

test("Le registre média porte 97 vidéos valides et masque l'audio tant qu'il est vide", () => {
  const { ParcoursApp, MEDIA_BANK, CahiersCore, QUIZ_BANK } = load();
  let videos = 0;
  for (const course of CahiersCore.courses) {
    for (const chapterId of Object.keys(QUIZ_BANK[course.id])) {
      const media = ParcoursApp.mediaFor(MEDIA_BANK, course.id, chapterId);
      assert.equal(media.hasVideo, true, `Vidéo manquante pour ${course.id}/${chapterId}`);
      assert.ok(/^[A-Za-z0-9_-]{11}$/.test(media.videoId), `ID invalide pour ${course.id}/${chapterId}`);
      assert.equal(media.hasAudio, false, `Audio fictif pour ${course.id}/${chapterId}`);
      assert.equal(media.audioUrl, "");
      videos += 1;
    }
  }
  assert.equal(videos, 97);
  const withVideo = ParcoursApp.mediaFor({ "bts-sam": { ch01: { youtubeId: "AbCdEf12345", videoUrl: "https://www.youtube-nocookie.com/embed/AbCdEf12345" } } }, "bts-sam", "ch01");
  assert.equal(withVideo.hasVideo, true);
  assert.equal(withVideo.videoId, "AbCdEf12345");
  const hostile = ParcoursApp.mediaFor({ "bts-sam": { ch01: { videoUrl: "https://exemple.invalid/embed/AbCdEf12345" } } }, "bts-sam", "ch01");
  assert.equal(hostile.hasVideo, false, "Une URL hors domaine sans cookie doit être ignorée");
  const audio = ParcoursApp.mediaFor({ "bts-sam": { ch01: { audioUrl: "assets/audio.mp3" } } }, "bts-sam", "ch01");
  assert.equal(audio.hasAudio, true);
});

test("Le quiz de chapitre mélange déterministement 10 QCM avec réponse remappée", () => {
  const { ParcoursApp, QUIZ_BANK, CahiersCore } = load();
  for (const course of CahiersCore.courses) {
    for (const chapterId of ParcoursApp.chapterIdsOf(QUIZ_BANK, course.id)) {
      const source = QUIZ_BANK[course.id][chapterId];
      const quiz = ParcoursApp.quizForChapter(QUIZ_BANK, course.id, chapterId);
      assert.equal(quiz.length, 10, `Pas 10 questions pour ${course.id}/${chapterId}`);
      assert.deepEqual(quiz, ParcoursApp.quizForChapter(QUIZ_BANK, course.id, chapterId), `Mélange non déterministe pour ${course.id}/${chapterId}`);
      assert.deepEqual(quiz.map((item) => item.q).sort(), source.map((item) => item.q).sort(), `Questions perdues pour ${course.id}/${chapterId}`);
      for (const item of quiz) {
        const original = source.find((entry) => entry.q === item.q);
        assert.equal(item.options[item.answer], original.options[original.answer], `Réponse remappée fausse pour ${course.id}/${chapterId}`);
        assert.equal(item.options.length, 4);
      }
    }
  }
});

test("Les 4 temps et les matrices disciplinaires sont définis pour chaque parcours", () => {
  const { ParcoursApp, CahiersCore } = load();
  assert.deepEqual(Array.from(ParcoursApp.TEMPS, (temp) => temp.id), ["essentiel", "cours", "methode", "quiz"]);
  assert.ok(ParcoursApp.TEMPS[3].label.includes("Quiz"));
  for (const course of CahiersCore.courses) {
    const matrix = ParcoursApp.methodMatrixFor(course.id);
    assert.ok(matrix && matrix.name, `Matrice absente pour ${course.id}`);
    assert.equal(matrix.steps.length, 4);
  }
});

test("Le score est enregistré localement et le seuil de maîtrise vaut 8", () => {
  const { ParcoursApp, CahiersCore, QUIZ_BANK } = load();
  let progress = CahiersCore.emptyProgress();
  progress = CahiersCore.recordScore(progress, "bts-sam", "ch01", 7, QUIZ_BANK);
  assert.equal(ParcoursApp.scoreFor(progress, "bts-sam", "ch01"), 7);
  assert.ok(!progress.courses["bts-sam"].chaptersCompleted.includes("ch01"));
  progress = CahiersCore.recordScore(progress, "bts-sam", "ch01", 9, QUIZ_BANK);
  assert.equal(ParcoursApp.scoreFor(progress, "bts-sam", "ch01"), 9, "Le meilleur score doit être conservé");
  assert.ok(progress.courses["bts-sam"].chaptersCompleted.includes("ch01"));
  assert.equal(CahiersCore.recordScore(progress, "bts-sam", "ch99", 10, QUIZ_BANK).courses["bts-sam"].quizScores.ch99, undefined);
});

test("L'accueil relie chaque parcours à la page dynamique", () => {
  const home = read("assets/home-v3.js");
  assert.ok(home.includes("cours.html?parcours="), "Lien vers cours.html absent de home-v3.js");
  const css = read("assets/styles.css");
  assert.ok(css.includes(".course-open"), "Style .course-open absent de styles.css");
});
