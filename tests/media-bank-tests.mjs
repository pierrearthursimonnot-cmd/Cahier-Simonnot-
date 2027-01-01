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

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

test("Le CSV des cibles médias couvre exactement les 130 chapitres du registre", () => {
  const { MEDIA_BANK } = load([...BANK_FILES, "assets/media-bank.js"]);
  const rows = parseCsv(read("docs/wix/cibles-medias.csv"));
  const header = rows[0];
  assert.deepEqual(header, ["lot", "parcours", "chapitre", "chapitre_libelle", "video_cible", "video_lien", "video_id", "podcast_cible", "podcast_lien", "podcast_id"]);
  const data = rows.slice(1);
  assert.equal(data.length, 130);
  const targets = new Set(data.map((r) => `${r[1]}::${r[2]}`));
  assert.equal(targets.size, 130);
  for (const [courseId, chapters] of Object.entries(MEDIA_BANK)) {
    for (const chapterId of Object.keys(chapters)) {
      assert.ok(targets.has(`${courseId}::${chapterId}`), `cible manquante ${courseId}.${chapterId}`);
    }
  }
});

test("Le CSV des cibles contient des liens directs cohérents, aucun ID inventé", () => {
  const rows = parseCsv(read("docs/wix/cibles-medias.csv"));
  const youtubeId = /^[A-Za-z0-9_-]{11}$/;
  for (const r of rows.slice(1)) {
    const [, , , , , videoLien, videoId, , podcastLien, podcastId] = r;
    assert.ok(youtubeId.test(videoId), `video_id invalide : ${videoId}`);
    assert.ok(videoLien === `https://www.youtube.com/watch?v=${videoId}`, `lien vidéo incohérent avec l'ID : ${videoLien}`);
    assert.ok(youtubeId.test(podcastId), `podcast_id invalide : ${podcastId}`);
    assert.ok(podcastLien.includes(`watch?v=${podcastId}`), `lien podcast incohérent avec l'ID : ${podcastLien}`);
  }
});

test("Le registre média reflète les cibles validées : youtubeId et videoUrl remplis", () => {
  const { MEDIA_BANK } = load([...BANK_FILES, "assets/media-bank.js"]);
  const rows = parseCsv(read("docs/wix/cibles-medias.csv"));
  const youtubeId = /^[A-Za-z0-9_-]{11}$/;
  const cibles = new Map(rows.slice(1).map((r) => [`${r[1]}::${r[2]}`, r]));
  let filled = 0;
  for (const [courseId, chapters] of Object.entries(MEDIA_BANK)) {
    for (const [chapterId, media] of Object.entries(chapters)) {
      const cible = cibles.get(`${courseId}::${chapterId}`);
      assert.ok(cible, `pas de cible pour ${courseId}.${chapterId}`);
      assert.equal(media.youtubeId, cible[6], `youtubeId divergent ${courseId}.${chapterId}`);
      assert.equal(media.videoUrl, cible[5], `videoUrl divergente ${courseId}.${chapterId}`);
      assert.ok(youtubeId.test(media.youtubeId), `youtubeId invalide ${courseId}.${chapterId}`);
      assert.ok(!media.audioUrl, `audioUrl doit rester vide tant que les podcasts ne sont pas en MP3 ${courseId}.${chapterId}`);
      filled++;
    }
  }
  assert.equal(filled, 130);
});
