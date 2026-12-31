"use strict";

const CAHIERS_COURSES = Object.freeze([
  { id: "bts-cejm", name: "BTS CEJM", short: "CEJM" },
  { id: "bts-ndrc", name: "BTS NDRC", short: "NDRC" },
  { id: "bts-sam", name: "BTS SAM", short: "SAM" }
]);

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
  return { version: 1, scores: {} };
}

function cahiersValidateProgress(value, bank = null) {
  if (!value || typeof value !== "object" || value.version !== 1) return null;
  if (!value.scores || typeof value.scores !== "object" || Array.isArray(value.scores)) return null;
  const scores = {};
  for (const [courseId, chapters] of Object.entries(value.scores)) {
    if (!CAHIERS_COURSES.some((course) => course.id === courseId)) continue;
    if (!chapters || typeof chapters !== "object" || Array.isArray(chapters)) continue;
    if (bank && (!bank[courseId] || typeof bank[courseId] !== "object")) continue;
    for (const [chapterId, rawScore] of Object.entries(chapters)) {
      if (!/^ch\d{2}$/.test(chapterId)) continue;
      if (bank && !Array.isArray(bank[courseId][chapterId])) continue;
      const score = typeof rawScore === "number" ? rawScore : Number.NaN;
      if (!Number.isInteger(score) || score < 0 || score > 10) continue;
      if (!scores[courseId]) scores[courseId] = {};
      scores[courseId][chapterId] = score;
    }
  }
  return { version: 1, scores };
}

function cahiersMergeProgress(current, incoming, bank = null) {
  const left = cahiersValidateProgress(current, bank) || cahiersEmptyProgress();
  const right = cahiersValidateProgress(incoming, bank) || cahiersEmptyProgress();
  const merged = cahiersValidateProgress(left, bank);
  for (const [courseId, chapters] of Object.entries(right.scores)) {
    if (!merged.scores[courseId]) merged.scores[courseId] = {};
    for (const [chapterId, score] of Object.entries(chapters)) {
      const previous = merged.scores[courseId][chapterId];
      merged.scores[courseId][chapterId] = typeof previous === "number" ? Math.max(previous, score) : score;
    }
  }
  return merged;
}

function cahiersSummarizeProgress(value, bank = null) {
  const progress = cahiersValidateProgress(value, bank) || cahiersEmptyProgress();
  const scores = Object.values(progress.scores).flatMap((chapters) => Object.values(chapters));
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
  normalize: cahiersNormalize,
  escapeHtml: cahiersEscapeHtml,
  emptyProgress: cahiersEmptyProgress,
  validateProgress: cahiersValidateProgress,
  mergeProgress: cahiersMergeProgress,
  summarizeProgress: cahiersSummarizeProgress,
  countBank: cahiersCountBank,
  filterQuestions: cahiersFilterQuestions
});
