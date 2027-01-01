#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BIAS_RATIO = 1.5;
const BIAS_DELTA = 30;

function bank() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["quiz-bts.js", "quiz-1stmg.js", "quiz-sup.js", "quiz-ses.js", "quiz-tstmg.js", "quiz-lot2-msgn.js", "quiz-lot2-nego.js", "quiz-lot2-wp.js", "quiz-lot2-sp3s.js", "quiz-lot2-paid.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, "assets", file), "utf8"), sandbox, { filename: file });
  }
  return sandbox.window.QUIZ_BANK;
}

function statistics(chapters) {
  const positions = [0, 0, 0, 0];
  let questions = 0;
  let biased = 0;
  let worstRatio = 1;
  for (const list of Object.values(chapters)) {
    for (const question of list) {
      questions += 1;
      positions[question.answer] += 1;
      const lengths = question.options.map((option) => [...option].length);
      const correct = lengths[question.answer];
      const others = lengths.filter((_, index) => index !== question.answer);
      const average = others.reduce((sum, value) => sum + value, 0) / others.length;
      const ratio = average === 0 ? Number.POSITIVE_INFINITY : correct / average;
      const delta = correct - Math.max(...others);
      if (correct >= 60 && ratio >= BIAS_RATIO && delta >= BIAS_DELTA) biased += 1;
      if (ratio > worstRatio) worstRatio = Math.round(ratio * 1000) / 1000;
    }
  }
  return {
    questions,
    positions: { A: positions[0], B: positions[1], C: positions[2], D: positions[3] },
    ecartMaximal: Math.max(...positions) - Math.min(...positions),
    biaisLongueur: biased,
    pireRatio: worstRatio
  };
}

const data = bank();
const parParcours = {};
const total = { questions: 0, positions: { A: 0, B: 0, C: 0, D: 0 }, biaisLongueur: 0, pireRatio: 1 };
for (const [courseId, chapters] of Object.entries(data)) {
  const stat = statistics(chapters);
  parParcours[courseId] = stat;
  total.questions += stat.questions;
  for (const key of ["A", "B", "C", "D"]) total.positions[key] += stat.positions[key];
  total.biaisLongueur += stat.biaisLongueur;
  total.pireRatio = Math.max(total.pireRatio, stat.pireRatio);
}
const values = Object.values(total.positions);
const summary = {
  questions: total.questions,
  repartition: total.positions,
  ecartMaximal: Math.max(...values) - Math.min(...values),
  equilibre: Math.max(...values) <= Math.ceil(total.questions / 4) + 2,
  biaisLongueur: total.biaisLongueur,
  pireRatio: Math.round(total.pireRatio * 1000) / 1000,
  seuils: { ratio: BIAS_RATIO, delta: BIAS_DELTA },
  parParcours
};
const outputIndex = process.argv.indexOf("--output");
if (outputIndex !== -1 && process.argv[outputIndex + 1]) {
  fs.writeFileSync(path.resolve(root, process.argv[outputIndex + 1]), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
}
console.log(JSON.stringify(summary, null, 2));
