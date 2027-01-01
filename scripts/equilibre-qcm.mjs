#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BANKS = ["assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js"];

const META_OPTION = /\b(toutes|tous)\s+(les\s+)?(réponses|reponses|propositions|assertions)|\baucune?\b.*(réponse|proposition)|ci-?dessus|ci-?après|\b([abcd1-3])\s+et\s+([abcd1-3])\b/i;
const ORDRE_QUESTION = /\b(ordre|chronolog|classe[rz]|classement|hiérarchie|séquence|du plus|de la plus|du plus petit|étapes?|successif)\b/i;
const ITEM_NUMEROTE = /^\s*(\d{1,4}|[IVXLCDM]{1,5}|1er|1re)\b[\s.\):–-]/i;

function loadBank(file) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  return sandbox.window.QUIZ_BANK;
}

function targets(total) {
  const base = Math.floor(total / 4);
  const rest = total - base * 4;
  return [base + (rest > 0 ? 1 : 0), base + (rest > 1 ? 1 : 0), base + (rest > 2 ? 1 : 0), base];
}

function eligible(question) {
  if (question.options.length !== 4) return false;
  if (new Set(question.options).size !== 4) return false;
  for (const option of question.options) {
    if (META_OPTION.test(option)) return false;
  }
  if (ORDRE_QUESTION.test(question.q)) return false;
  const numerotes = question.options.filter((option) => ITEM_NUMEROTE.test(option)).length;
  if (numerotes >= 3) return false;
  return true;
}

function planFor(bank) {
  const moves = [];
  const report = {};
  for (const [courseId, chapters] of Object.entries(bank)) {
    const flat = [];
    for (const [chapterId, questions] of Object.entries(chapters)) {
      questions.forEach((question, index) => flat.push({ courseId, chapterId, index, question }));
    }
    const counts = [0, 0, 0, 0];
    for (const item of flat) counts[item.question.answer] += 1;
    const goal = targets(flat.length);
    const deficit = goal.map((value, letter) => Math.max(0, value - counts[letter]));
    const surplus = counts.map((value, letter) => Math.max(0, value - goal[letter]));
    const pools = [0, 1, 2, 3].map((letter) =>
      flat.filter((item) => item.question.answer === letter && eligible(item.question))
    );
    const order = [0, 1, 2, 3].sort((a, b) => deficit[b] - deficit[a] || a - b);
    const supplyOrder = [0, 1, 2, 3].sort((a, b) => surplus[b] - surplus[a] || a - b);
    const taken = new Set();
    let shortfall = 0;
    for (const target of order) {
      let remaining = deficit[target];
      for (const source of supplyOrder) {
        if (source === target || remaining === 0) continue;
        const pool = pools[source].filter((item) => !taken.has(item));
        while (remaining > 0 && pool.length > 0) {
          const item = pool.shift();
          taken.add(item);
          const k = (item.question.answer - target + 4) % 4;
          moves.push({ ...item, shift: k, from: item.question.answer, to: target });
          remaining -= 1;
        }
        if (remaining > 0 && source === supplyOrder[supplyOrder.length - 1]) shortfall += remaining;
      }
    }
    report[courseId] = { total: flat.length, avant: counts, cible: goal, moves: moves.filter((m) => m.courseId === courseId).length, eligible: pools.reduce((sum, pool) => sum + pool.length, 0), shortfall };
  }
  return { moves, report };
}

function parseLine(line) {
  const qMatch = line.match(/\{\s*q:\s*("(?:[^"\\]|\\.)*")/);
  if (!qMatch) return null;
  const optionsStart = line.indexOf("options: [");
  if (optionsStart === -1) return null;
  let index = optionsStart + "options: ".length + 1;
  const spans = [];
  while (index < line.length) {
    while (line[index] === " " || line[index] === ",") index += 1;
    if (line[index] === "]") break;
    if (line[index] !== "\"") return null;
    const start = index;
    index += 1;
    while (index < line.length) {
      if (line[index] === "\\") { index += 2; continue; }
      if (line[index] === "\"") { index += 1; break; }
      index += 1;
    }
    spans.push(line.slice(start, index));
  }
  const answerMatch = line.match(/answer:\s*\d+/);
  if (!answerMatch) return null;
  return { questionText: JSON.parse(qMatch[1]), spans, optionsStart, answer: Number(answerMatch[0].match(/\d+/)[0]), answerEnd: answerMatch.index + answerMatch[0].length };
}

function applyMoves(file, moves) {
  const lines = fs.readFileSync(path.join(root, file), "utf8").split("\n");
  let currentCourse = null;
  let currentChapter = null;
  let applied = 0;
  const byKey = new Map();
  for (const move of moves) {
    const key = `${move.courseId}|${move.chapterId}|${move.question.q}`;
    byKey.set(key, move);
  }
  const output = lines.map((line) => {
    const courseMatch = line.match(/QUIZ_BANK\["([\w-]+)"\]/);
    if (courseMatch) currentCourse = courseMatch[1];
    const chapterMatch = line.match(/^\s*"((?:ch|module)\d+)":\s*\[/);
    if (chapterMatch) currentChapter = chapterMatch[1];
    if (!/^\s*\{\s*q:\s*"/.test(line)) return line;
    const parsed = parseLine(line);
    if (!parsed) return line;
    const key = `${currentCourse}|${currentChapter}|${parsed.questionText}`;
    const move = byKey.get(key);
    if (!move) return line;
    const reordered = [];
    for (let i = 0; i < parsed.spans.length; i += 1) {
      reordered.push(parsed.spans[(i + move.shift) % parsed.spans.length]);
    }
    const before = line.slice(0, parsed.optionsStart);
    const after = line.slice(parsed.answerEnd);
    applied += 1;
    return `${before}options: [${reordered.join(", ")}], answer: ${move.to}${after}`;
  });
  if (applied !== moves.length) {
    throw new Error(`${file} : ${applied} permutations appliquées sur ${moves.length} attendues`);
  }
  fs.writeFileSync(path.join(root, file), output.join("\n"), "utf8");
}

function distributions(bank) {
  const result = {};
  for (const [courseId, chapters] of Object.entries(bank)) {
    const counts = [0, 0, 0, 0];
    for (const questions of Object.values(chapters)) {
      for (const question of questions) counts[question.answer] += 1;
    }
    result[courseId] = { A: counts[0], B: counts[1], C: counts[2], D: counts[3] };
  }
  return result;
}

function main() {
  const dry = process.argv.includes("--dry");
  const allMoves = [];
  const reports = {};
  for (const file of BANKS) {
    const bank = loadBank(file);
    const { moves, report } = planFor(bank);
    reports[file] = { avant: distributions(bank), plan: report };
    if (!dry) applyMoves(file, moves);
    allMoves.push(...moves.map((move) => ({ file, ...move, question: undefined })));
  }
  const after = {};
  for (const file of BANKS) {
    after[file] = dry ? null : distributions(loadBank(file));
  }
  console.log(JSON.stringify({ reports, moves: allMoves.length, apres: after }, null, 2));
}

main();
