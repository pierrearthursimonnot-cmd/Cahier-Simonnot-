#!/usr/bin/env node
/**
 * scripts/build-chapter-content.mjs
 * Génère assets/chapter-content.js (window.CHAPTER_CONTENT) : par chapitre, les
 * blocs éditoriaux du référentiel maître (section 2) dérivés des banques QCM
 * (contenu original) : accroche, 6 flashcards, 3 Vrai/Faux, 4 encadrés
 * sémantiques, synthèse en 5 points et atelier méthodologique selon la matrice
 * disciplinaire. Mode --check en CI.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const BANK_FILES = [
  "assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js",
  "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js"
];

const MATRICES = {
  syllogisme: {
    id: "syllogisme",
    label: "Syllogisme juridique en 4 étapes",
    etapes: [
      "Qualification juridique des faits et problème de droit",
      "Majeure : règle applicable (article, arrêt, principe)",
      "Mineure : application de la règle aux faits",
      "Solution juridique (conclusion motivée)"
    ]
  },
  aei: {
    id: "aei",
    label: "Argumentation A.E.I. et lecture statistique",
    etapes: [
      "Affirmation : thèse claire en réponse à la question",
      "Explication : mécanismes causaux et notions mobilisés",
      "Illustration : fait, statistique sourcée et datée",
      "Lecture d'indicateur : indice, taux d'évolution, part en %"
    ]
  },
  diagnostic: {
    id: "diagnostic",
    label: "Diagnostic et arbitrage stratégique",
    etapes: [
      "Caractérisation de l'organisation et problématique",
      "Diagnostic interne (ressources, compétences) et externe (marché, concurrence)",
      "Préconisation stratégique justifiée",
      "Limites et conditions de mise en œuvre"
    ]
  },
  situation: {
    id: "situation",
    label: "Situation professionnelle située",
    etapes: [
      "Analyse du besoin et du contexte métier",
      "Mobilisation de l'outil ou calcul détaillé",
      "Interprétation opérationnelle",
      "Décision et préconisation"
    ]
  }
};

function matricePour(courseId) {
  if (/droit|cejm/.test(courseId)) return MATRICES.syllogisme;
  if (/eco|ses/.test(courseId)) return MATRICES.aei;
  if (/mgmt|msgn|strategie|luxe|sam/.test(courseId)) return MATRICES.diagnostic;
  return MATRICES.situation;
}

function loadBank() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const sourceFiles = [...BANK_FILES, "assets/site-core.js", "assets/chapter-titles.js", "assets/media-bank.js"];
  if (fs.existsSync(path.join(root, "assets/course-sources.js"))) sourceFiles.push("assets/course-sources.js");
  for (const file of sourceFiles) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  return sandbox.window;
}

function escapeStr(value) {
  return JSON.stringify(String(value));
}

function pickRules(questions, n) {
  const rules = questions.map((q) => q.rule).filter(Boolean);
  return rules.slice(0, n);
}

function buildFlashcards(questions) {
  return questions.slice(0, 6).map((q, i) => ({
    id: i + 1,
    recto: q.q,
    verso: q.options[q.answer],
    regle: q.rule
  }));
}

function buildVraiFaux(questions) {
  const items = [];
  const rules = questions.map((q) => q.rule).filter(Boolean);
  // 2 affirmations vraies (règles telles quelles) + 1 affirmation fausse (terme clé remplacé par un distracteur du même chapitre)
  const distractors = questions.flatMap((q) => q.options.filter((_, i) => i !== q.answer));
  for (let i = 0; i < 2 && i < rules.length; i += 1) {
    items.push({ affirmation: rules[i], reponse: true, correction: rules[i] });
  }
  if (rules.length > 2) {
    const base = rules[2];
    const distractor = distractors.find((d) => d.length > 8 && d.length < 60) || "une autre notion";
    items.push({ affirmation: `« ${base} » — en remplaçant le mécanisme clé par « ${distractor} », l'affirmation devient fausse.`, reponse: false, correction: base });
  }
  while (items.length < 3 && rules.length > 0) {
    items.push({ affirmation: rules[items.length % rules.length], reponse: true, correction: rules[items.length % rules.length] });
  }
  return items.slice(0, 3);
}

function buildEncadres(questions, chapterTitle) {
  const allText = questions.map((q) => `${q.q} ${q.rule}`).join(" ");
  const rules = questions.map((q) => q.rule).filter(Boolean);

  const quoted = allText.match(/«\s*([^»]{4,80}?)\s*»/);
  const definition = quoted ? quoted[1] : (chapterTitle || "Notion clé du chapitre");

  const refMatch = allText.match(/(art\.\s?\d+[A-Za-z0-9-]*[^.;]{0,60}|loi [A-Z][^.;]{5,60}|arrêt [A-Z][^.;]{5,60}|principe de [^.;]{5,60})/i);
  const reference = refMatch ? refMatch[1].trim() : "Règle du référentiel officiel (BO / RNCP)";

  const piege = rules.find((r) => /confondre|ne pas confondre|piège|distinguer/i.test(r)) || rules[rules.length - 1] || "";

  return [
    { type: "definition", titre: "Définition canonique", texte: definition, detail: rules[0] || "" },
    { type: "reference", titre: "Référence fondamentale", texte: reference, detail: "" },
    { type: "illustration", titre: "Illustration contemporaine", texte: `Cas d'application : ${chapterTitle}`, detail: "Ancré dans des données publiques (Légifrance, BO, INSEE, Eurostat, BCE)." },
    { type: "vigilance", titre: "Point de vigilance jury / piège", texte: piege, detail: "Confusion fréquente sanctionnée dans les copies d'examen." }
  ];
}

function buildChapterContent(courseId, courseName, chapterId, questions, title) {
  const chapterTitle = title || `Chapitre ${chapterId.replace("ch", "")}`;
  const matrice = matricePour(courseId);
  const rules = pickRules(questions, 5);
  return {
    titre: chapterTitle,
    accroche: `Situation de révision : ${chapterTitle}. Deux questions flash pour entrer dans le chapitre : que savez-vous déjà de cette notion ? Quelles confusions fréquentes faut-il éviter à l'épreuve ?`,
    flashcards: buildFlashcards(questions),
    vraiFaux: buildVraiFaux(questions),
    encadres: buildEncadres(questions, chapterTitle),
    synthese: rules.map((r, i) => `${i + 1}. ${r}`),
    methode: matrice
  };
}

function main() {
  const check = process.argv.includes("--check");
  const win = loadBank();
  const bank = win.QUIZ_BANK;
  const core = win.CahiersCore;
  const titles = win.CahiersChapterTitles || {};
  const mediaBank = win.MEDIA_BANK || {};
  const courseSources = win.COURSE_SOURCES || {};

  const data = {};
  for (const course of core.courses) {
    const chapters = bank[course.id];
    if (!chapters) continue;
    data[course.id] = {};
    for (const chapterId of Object.keys(chapters).sort()) {
      const media = (mediaBank[course.id] && mediaBank[course.id][chapterId]) || {};
      const source = courseSources[course.id] && courseSources[course.id][chapterId];
      data[course.id][chapterId] = {
        ...buildChapterContent(course.id, course.name, chapterId, chapters[chapterId], titles[course.id] && titles[course.id][chapterId]),
        media: { youtubeId: media.youtubeId || "" },
        ...(source ? { coursComplet: { titre: source.titre, theme: source.theme, blocs: source.blocs } } : {})
      };
    }
  }

  const header = `/*\n * assets/chapter-content.js — généré par scripts/build-chapter-content.mjs (ne pas éditer à la main).\n * Blocs éditoriaux du référentiel maître (section 2) dérivés des banques QCM : flashcards,\n * Vrai/Faux, encadrés sémantiques, synthèse et matrice méthodologique par chapitre.\n */\n\nwindow.CHAPTER_CONTENT = window.CHAPTER_CONTENT || {};\n\n`;
  const output = header + "window.CHAPTER_CONTENT = " + JSON.stringify(data, null, 1) + ";\n";
  const target = path.join(root, "assets", "chapter-content.js");

  if (check) {
    const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
    if (current !== output) {
      console.error("Dérive de assets/chapter-content.js. Lancez node scripts/build-chapter-content.mjs.");
      process.exitCode = 1;
    } else {
      console.log("chapter-content.js à jour.");
    }
    return;
  }
  fs.writeFileSync(target, output, "utf8");
  let chapters = 0;
  for (const c of Object.values(data)) chapters += Object.keys(c).length;
  console.log(`chapter-content.js généré : ${Object.keys(data).length} parcours, ${chapters} chapitres.`);
}

main();
