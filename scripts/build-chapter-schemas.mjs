#!/usr/bin/env node
/**
 * scripts/build-chapter-schemas.mjs
 * Génère un schéma vectoriel de synthèse original par chapitre (97 SVG) dans
 * assets/schemas/<parcours>/<chapitre>.svg, conformément à la charte graphique
 * du référentiel maître (bloc « 1. Essentiel & Médias »). Chaque SVG embarque
 * un <title> et une <desc> pour les lecteurs d'écran, un fond de carte blanc
 * lisible jour/nuit, des filets de 1,5 px et les teintes Bleu Nuit / Gris Acier /
 * Laiton Brossé. Mode --check pour la CI (refuse toute dérive).
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(root, "assets", "schemas");

const BANK_FILES = [
  "assets/quiz-bts.js",
  "assets/quiz-1stmg.js",
  "assets/quiz-sup.js",
  "assets/quiz-tstmg.js",
  "assets/quiz-ses.js",
  "assets/quiz-lot2-msgn.js",
  "assets/quiz-lot2-nego.js",
  "assets/quiz-lot2-wp.js",
  "assets/quiz-lot2-sp3s.js",
  "assets/quiz-lot2-paid.js"
];

const BLEU_NUIT = "#0B1E3F";
const GRIS_ACIER = "#334155";
const LAITON = "#AE8112";
const FOND_CARTE = "#FFFFFF";
const FILET = "#E2E8F0";
const BRUME = "#F1F5F9";
const BORD_PILULE = "#CBD5E1";
const ENCRIRE = "#0F172A";
const FONT = "-apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

function loadBank() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of [...BANK_FILES, "assets/chapter-titles.js", "assets/site-core.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  return sandbox.window;
}

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const STOPWORDS = new Set([
  "les", "des", "une", "un", "du", "de", "la", "le", "et", "ou", "que", "qui", "est", "sont",
  "dans", "par", "pour", "sur", "avec", "sans", "entre", "cette", "ce", "cet",
  "plus", "moins", "tout", "tous", "toutes", "leur", "leurs", "son", "sa", "ses", "nos", "vos",
  "quelle", "quelles", "quel", "quels", "comment", "pourquoi", "lorsque", "alors", "chaque",
  "selon", "dont", "ainsi", "aussi", "être", "avoir", "fait", "font", "peut", "peuvent", "doit",
  "doivent", "ces", "il", "elle", "ils", "elles", "nous", "vous", "on", "ne", "pas", "rien",
  "cela", "ci", "là", "même", "afin", "car", "mais", "donc", "or", "ni", "si", "toute", "y", "en", "au", "aux"
]);

const INTERROGATIVE_LEADS = /^(quelle|quel|quels|quelles|comment|pourquoi|expliquer|définir|préciser|montrer|distinguer|caractériser|identifier|décrire|énoncer|citer|calculer|justifier|le|la|les|un|une|des|du|de|ce|cette|il|elle|on|nous|vous|ils|est|sont|signifie|repose|consiste|permet|concerne|porte|il s'agit)/i;

function extractNotions(questions) {
  const rules = questions.map((q) => q.rule || "").join(" ");
  const found = [];
  for (const match of rules.matchAll(/«\s*([^»]{3,60}?)\s*»/g)) found.push(match[1]);
  for (const match of rules.matchAll(/(?<=[\wàâäéèêëîïôöùûç])\s([A-ZÀÂÄÉÈÊËÏÎÔÖÙÛÇ][\wàâäéèêëîïôöùûç-]{1,}(?:\s+(?:de|du|des|la|le|l'|d'|et|ou|en|à|au|aux|par|sur)\s+[\wàâäéèêëîïôöùûç'-]+){0,3})/gu)) {
    if (!/^[A-ZÀÂÄÉÈÊËÏÎÔÖÙÛÇ]$/u.test(match[1])) found.push(match[1]);
  }
  const seen = new Set();
  const notions = [];
  for (const raw of found) {
    const cleaned = raw.replace(/[.,;:!?]+$/u, "").trim();
    const key = cleaned.toLowerCase();
    if (cleaned.length < 4 || cleaned.length > 42 || seen.has(key)) continue;
    if (STOPWORDS.has(key) || INTERROGATIVE_LEADS.test(cleaned)) continue;
    seen.add(key);
    notions.push(cleaned);
    if (notions.length >= 6) break;
  }
  if (notions.length < 4) {
    const questionText = questions.map((q) => q.q || "").join(" ").toLowerCase();
    for (const match of questionText.matchAll(/[a-zàâäéèêëîïôöùûç]{6,}/gu)) {
      const key = match[0];
      if (STOPWORDS.has(key) || seen.has(key)) continue;
      seen.add(key);
      notions.push(key);
      if (notions.length >= 6) break;
    }
  }
  if (notions.length === 0) notions.push("Notions clés du chapitre");
  return notions;
}

function wrapText(value, maxChars) {
  const words = value.split(/\s+/u).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function schemaSvg({ courseName, chapterId, chapterTitle, notions }) {
  const titleLines = wrapText(chapterTitle, 30).slice(0, 3);
  const titleHeight = titleLines.length * 24;
  const centerX = 400;
  const centerY = 285;
  const boxW = 400;
  const boxH = Math.max(96, titleHeight + 40);
  const boxY = centerY - boxH / 2;

  const satellites = notions.slice(0, 6);
  const pillW = 208;
  const pillH = 58;
  const positions = [];
  const leftCount = Math.ceil(satellites.length / 2);
  for (let i = 0; i < satellites.length; i += 1) {
    const left = i < leftCount;
    const row = left ? i : i - leftCount;
    const rowsOnSide = left ? leftCount : satellites.length - leftCount;
    const x = left ? 42 : centerX * 2 - 42 - pillW;
    const span = 330;
    const y = 125 + (rowsOnSide <= 1 ? span / 2 : (row * span) / (rowsOnSide - 1));
    positions.push({ left, x, y, notion: satellites[i] });
  }

  const connectors = positions
    .map((pos) => {
      const fromX = pos.left ? centerX - boxW / 2 : centerX + boxW / 2;
      const toX = pos.left ? pos.x + pillW : pos.x;
      const toY = pos.y + pillH / 2;
      const midX = (fromX + toX) / 2;
      return `<line x1="${fromX}" y1="${centerY}" x2="${toX}" y2="${toY}" stroke="${GRIS_ACIER}" stroke-width="1.5"/>
<circle cx="${midX}" cy="${(centerY + toY) / 2}" r="4" fill="${LAITON}"/>`;
    })
    .join("\n    ");

  const pills = positions
    .map((pos) => {
      const lines = wrapText(pos.notion, 24).slice(0, 2);
      const lineHeight = 18;
      const startY = pos.y + pillH / 2 - ((lines.length - 1) * lineHeight) / 2 + 5;
      const tspans = lines
        .map((line, index) => `<tspan x="${pos.x + pillW / 2}" y="${startY + index * lineHeight}">${escapeXml(line)}</tspan>`)
        .join("");
      return `<g>
    <rect x="${pos.x}" y="${pos.y}" width="${pillW}" height="${pillH}" rx="28" fill="${BRUME}" stroke="${BORD_PILULE}" stroke-width="1.5"/>
    <text x="${pos.x + pillW / 2}" y="${startY}" text-anchor="middle" font-family="${FONT}" font-size="14" fill="${ENCRIRE}" font-weight="600">${tspans}</text>
  </g>`;
    })
    .join("\n    ");

  const titleTspans = titleLines
    .map((line, index) => `<tspan x="${centerX}" y="${centerY - ((titleLines.length - 1) * 24) / 2 + index * 24 + 7}">${escapeXml(line)}</tspan>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 540" role="img" aria-labelledby="schema-title schema-desc">
  <title id="schema-title">Schéma de synthèse : ${escapeXml(chapterTitle)}</title>
  <desc id="schema-desc">Carte mentale du chapitre ${escapeXml(chapterId)} (${escapeXml(courseName)}). Notions clés : ${escapeXml(satellites.join(", "))}.</desc>
  <rect x="16" y="16" width="768" height="508" rx="16" fill="${FOND_CARTE}" stroke="${FILET}" stroke-width="1.5"/>
  <text x="44" y="56" font-family="${FONT}" font-size="13" letter-spacing="1.5" fill="${GRIS_ACIER}" font-weight="600">${escapeXml(courseName.toUpperCase())} · CHAPITRE ${escapeXml(chapterId.replace("ch", "").padStart(2, "0"))}</text>
  <rect x="${centerX - boxW / 2}" y="${boxY}" width="${boxW}" height="${boxH}" rx="12" fill="${BLEU_NUIT}"/>
  <text x="${centerX}" y="${centerY}" text-anchor="middle" font-family="${FONT}" font-size="19" fill="#FFFFFF" font-weight="700">${titleTspans}</text>
  ${connectors}
  ${pills}
</svg>
`;
}

function buildAll() {
  const win = loadBank();
  const bank = win.QUIZ_BANK;
  const titles = win.CahiersChapterTitles || {};
  const courses = win.CahiersCore.courses;
  const outputs = [];
  for (const course of courses) {
    const chapters = bank[course.id];
    if (!chapters) continue;
    for (const chapterId of Object.keys(chapters).sort()) {
      const questions = chapters[chapterId];
      const chapterTitle = (titles[course.id] && titles[course.id][chapterId]) || `Chapitre ${chapterId.replace("ch", "")}`;
      const svg = schemaSvg({
        courseName: course.name,
        chapterId,
        chapterTitle,
        notions: extractNotions(questions)
      });
      const target = path.join(OUT_DIR, course.id, `${chapterId}.svg`);
      outputs.push({ target, content: svg });
    }
  }
  return outputs;
}

function main() {
  const check = process.argv.includes("--check");
  const outputs = buildAll();
  let drift = 0;
  for (const { target, content } of outputs) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    if (check) {
      const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
      if (current !== content) {
        drift += 1;
        console.error(`Dérive : ${path.relative(root, target)}`);
      }
    } else {
      fs.writeFileSync(target, content, "utf8");
    }
  }
  if (check) {
    if (drift > 0) {
      console.error(`${drift} schéma(s) en dérive. Lancez node scripts/build-chapter-schemas.mjs.`);
      process.exitCode = 1;
    } else {
      console.log(`${outputs.length} schémas à jour.`);
    }
    return;
  }
  console.log(`${outputs.length} schémas générés dans assets/schemas/.`);
}

main();
