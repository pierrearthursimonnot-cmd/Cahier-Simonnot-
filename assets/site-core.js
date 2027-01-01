"use strict";

const CAHIERS_COURSES = Object.freeze([
  { id: "bts-cejm", name: "BTS CEJM", short: "CEJM" },
  { id: "bts-ndrc", name: "BTS NDRC", short: "NDRC" },
  { id: "bts-sam", name: "BTS SAM", short: "SAM" },
  { id: "1stmg-droit", name: "1re STMG Droit", short: "Droit" },
  { id: "1stmg-eco", name: "1re STMG Éco", short: "Éco" },
  { id: "1stmg-mgmt", name: "1re STMG Management", short: "Management",
    resume: "1re STMG Management : 8 chapitres et 80 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni traceur." },
  { id: "sup-strategie", name: "Stratégie-Sourcing", short: "Stratégie",
    resume: "Stratégie-Sourcing : 8 chapitres et 80 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni traceur." },
  { id: "sup-luxe", name: "Univers du Luxe", short: "Luxe",
    resume: "Univers du Luxe : 10 chapitres et 100 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés localement, sans compte ni traceur. Aucun réseau." },
  { id: "ses-seconde", name: "SES Seconde", short: "SES",
    resume: "SES Seconde : 6 chapitres et 60 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni traceur. Aucun réseau." },
  { id: "tstmg-droit", name: "Tle STMG Droit", short: "Droit",
    resume: "Tle STMG Droit : 10 chapitres et 100 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni traceur. Hors ligne." },
  { id: "tstmg-eco", name: "Tle STMG Éco", short: "Éco",
    resume: "Tle STMG Éco : 12 chapitres et 120 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni traceur. Aucun réseau." },
  { id: "tstmg-msgn", name: "Tle STMG MSGN", short: "MSGN",
    resume: "Tle STMG MSGN : 10 chapitres et 100 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni traceur. Local." },
  { id: "bts-ndrc-nego", name: "BTS NDRC E4", short: "NDRC E4",
    resume: "BTS NDRC E4 Négociation-vente : 6 chapitres et 60 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni." },
  { id: "bts-ndrc-wp", name: "BTS NDRC E5B", short: "NDRC E5B",
    resume: "BTS NDRC atelier WordPress (E5B) : 4 chapitres et 40 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni." },
  { id: "bts-sp3s", name: "BTS SP3S", short: "SP3S",
    resume: "BTS SP3S parcours usager (E5) : 5 chapitres et 50 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni." },
  { id: "sup-paid-media", name: "Master Paid Media", short: "Paid Media",
    resume: "Master acquisition et paid media : 8 chapitres et 80 QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni." }
]);

const CAHIERS_VERSION = 2;
const CAHIERS_STORAGE_KEY = "portail_acad_progress_v2";
const CAHIERS_LEGACY_STORAGE_KEY = "cahiers-simonnot-progress-v1";
const CAHIERS_EVENT = "portail:progress-updated";
const CAHIERS_MASTERY = 8;
const CAHIERS_CHAPTER = /^ch\d{2}$/;

function cahiersNormalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function cahiersEscapeHtml(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  };
  return String(value ?? "").replace(/[&<>"']/g, (character) => entities[character]);
}

function cahiersEmptyProgress() {
  return { version: CAHIERS_VERSION, courses: {} };
}

function cahiersEntry(quizScores, lastVisitedChapter, updatedAt) {
  const chaptersCompleted = Object.keys(quizScores)
    .filter((chapterId) => quizScores[chapterId] >= CAHIERS_MASTERY)
    .sort();
  const entry = {
    chaptersCompleted,
    quizScores,
    bestScore: Math.max(...Object.values(quizScores))
  };
  if (lastVisitedChapter) entry.lastVisitedChapter = lastVisitedChapter;
  if (Number.isFinite(updatedAt)) entry.updatedAt = updatedAt;
  return entry;
}

function cahiersValidateProgress(value, bank = null) {
  if (!value || typeof value !== "object" || value.version !== CAHIERS_VERSION) return null;
  if (!value.courses || typeof value.courses !== "object" || Array.isArray(value.courses)) return null;
  const courses = {};
  for (const course of CAHIERS_COURSES) {
    const raw = value.courses[course.id];
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const known = bank && bank[course.id] && typeof bank[course.id] === "object"
      ? Object.keys(bank[course.id])
      : null;
    const rawScores = raw.quizScores && typeof raw.quizScores === "object" && !Array.isArray(raw.quizScores)
      ? raw.quizScores
      : {};
    const quizScores = {};
    for (const [chapterId, rawScore] of Object.entries(rawScores)) {
      if (!CAHIERS_CHAPTER.test(chapterId)) continue;
      if (known && !known.includes(chapterId)) continue;
      const score = typeof rawScore === "number" ? rawScore : Number.NaN;
      if (!Number.isInteger(score) || score < 0 || score > 10) continue;
      quizScores[chapterId] = score;
    }
    if (!Object.keys(quizScores).length) continue;
    const lastVisited = CAHIERS_CHAPTER.test(String(raw.lastVisitedChapter ?? "")) ? raw.lastVisitedChapter : null;
    courses[course.id] = cahiersEntry(quizScores, lastVisited, raw.updatedAt);
  }
  return { version: CAHIERS_VERSION, courses };
}

function cahiersMigrateProgress(value, bank = null) {
  const direct = cahiersValidateProgress(value, bank);
  if (direct) return direct;
  if (!value || typeof value !== "object" || value.version !== 1) return null;
  if (!value.scores || typeof value.scores !== "object" || Array.isArray(value.scores)) return null;
  const courses = {};
  for (const [courseId, chapters] of Object.entries(value.scores)) {
    if (!chapters || typeof chapters !== "object" || Array.isArray(chapters)) continue;
    courses[courseId] = { quizScores: chapters };
  }
  return cahiersValidateProgress({ version: CAHIERS_VERSION, courses }, bank);
}

function cahiersMergeProgress(current, incoming, bank = null) {
  const left = cahiersValidateProgress(current, bank) || cahiersEmptyProgress();
  const right = cahiersMigrateProgress(incoming, bank) || cahiersEmptyProgress();
  const courses = {};
  for (const course of CAHIERS_COURSES) {
    const mine = left.courses[course.id];
    const theirs = right.courses[course.id];
    if (!mine && !theirs) continue;
    const quizScores = { ...(mine ? mine.quizScores : {}), ...(theirs ? theirs.quizScores : {}) };
    for (const [chapterId, score] of Object.entries(mine ? mine.quizScores : {})) {
      const other = theirs ? theirs.quizScores[chapterId] : undefined;
      quizScores[chapterId] = typeof other === "number" ? Math.max(score, other) : score;
    }
    const newest = !theirs || (mine && (mine.updatedAt || 0) >= (theirs.updatedAt || 0)) ? mine : theirs;
    courses[course.id] = cahiersEntry(
      quizScores,
      newest ? newest.lastVisitedChapter : null,
      newest ? newest.updatedAt : undefined
    );
  }
  return { version: CAHIERS_VERSION, courses };
}

function cahiersRecordScore(value, courseId, chapterId, score, bank = null) {
  const progress = cahiersValidateProgress(value, bank) || cahiersEmptyProgress();
  const known = CAHIERS_COURSES.some((course) => course.id === courseId);
  if (!known || !CAHIERS_CHAPTER.test(String(chapterId))) return progress;
  if (bank && !Array.isArray(bank[courseId]?.[chapterId])) return progress;
  if (!Number.isInteger(score) || score < 0 || score > 10) return progress;
  const entry = progress.courses[courseId] || { quizScores: {} };
  const previous = entry.quizScores[chapterId];
  const best = typeof previous === "number" ? Math.max(previous, score) : score;
  const courses = { ...progress.courses };
  courses[courseId] = cahiersEntry({ ...entry.quizScores, [chapterId]: best }, chapterId, Date.now());
  return { version: CAHIERS_VERSION, courses };
}

function cahiersSummarizeProgress(value, bank = null) {
  const progress = cahiersValidateProgress(value, bank) || cahiersEmptyProgress();
  const scores = Object.values(progress.courses).flatMap((course) => Object.values(course.quizScores));
  const completed = scores.length;
  const average = completed
    ? Math.round((scores.reduce((total, score) => total + score, 0) / completed) * 10) / 10
    : null;
  return { completed, average };
}

function cahiersCountBank(bank) {
  const counts = { courses: 0, chapters: 0, questions: 0 };
  if (!bank || typeof bank !== "object") return counts;
  for (const course of CAHIERS_COURSES) {
    const chapters = bank[course.id];
    if (!chapters || typeof chapters !== "object") continue;
    const chapterIds = Object.keys(chapters).filter((chapterId) => Array.isArray(chapters[chapterId]));
    if (!chapterIds.length) continue;
    counts.courses += 1;
    counts.chapters += chapterIds.length;
    counts.questions += chapterIds.reduce((total, chapterId) => total + chapters[chapterId].length, 0);
  }
  return counts;
}

function cahiersFilterQuestions(bank, query, limit = 12) {
  const needle = cahiersNormalize(query);
  const maximum = Math.max(1, Math.min(50, Number(limit) || 12));
  if (needle.length < 2 || !bank || typeof bank !== "object") return [];
  const results = [];
  for (const course of CAHIERS_COURSES) {
    const chapters = bank[course.id];
    if (!chapters || typeof chapters !== "object") continue;
    for (const chapterId of Object.keys(chapters).sort()) {
      const questions = chapters[chapterId];
      if (!Array.isArray(questions)) continue;
      for (let questionIndex = 0; questionIndex < questions.length; questionIndex += 1) {
        const question = questions[questionIndex];
        if (!question || typeof question.q !== "string" || !Array.isArray(question.options)) continue;
        const haystack = cahiersNormalize([
          course.name,
          course.id,
          chapterId,
          question.q,
          question.options.join(" "),
          question.rule || ""
        ].join(" "));
        if (!haystack.includes(needle)) continue;
        results.push({
          courseId: course.id,
          courseName: course.name,
          chapterId,
          questionIndex,
          question
        });
        if (results.length >= maximum) return results;
      }
    }
  }
  return results;
}

window.CahiersCore = Object.freeze({
  courses: CAHIERS_COURSES,
  version: CAHIERS_VERSION,
  storageKey: CAHIERS_STORAGE_KEY,
  legacyStorageKey: CAHIERS_LEGACY_STORAGE_KEY,
  progressEvent: CAHIERS_EVENT,
  masteryThreshold: CAHIERS_MASTERY,
  normalize: cahiersNormalize,
  escapeHtml: cahiersEscapeHtml,
  emptyProgress: cahiersEmptyProgress,
  validateProgress: cahiersValidateProgress,
  migrateProgress: cahiersMigrateProgress,
  mergeProgress: cahiersMergeProgress,
  summarizeProgress: cahiersSummarizeProgress,
  recordScore: cahiersRecordScore,
  countBank: cahiersCountBank,
  filterQuestions: cahiersFilterQuestions
});
