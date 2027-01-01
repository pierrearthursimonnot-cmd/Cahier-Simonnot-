// scripts/import-cibles-medias-csv.mjs
// Remplit assets/media-bank.js (youtubeId + videoUrl) depuis docs/wix/cibles-medias.csv,
// la liste des cibles médias validées par le pilote. Les podcasts référencés étant des
// vidéos YouTube, le champ audioUrl (MP3 Wix) reste vide en attendant les URL wixstatic.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const CSV_PATH = path.resolve("docs/wix/cibles-medias.csv");
const MEDIA_BANK_PATH = path.resolve("assets/media-bank.js");
const EXPECTED_COUNT = 130;
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

function parseCsv(content) {
  const clean = content.replace(/^﻿/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { field += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\r" && next === "\n") { row.push(field); rows.push(row); row = []; field = ""; i++; }
    else if (ch === "\n" || ch === "\r") { row.push(field); rows.push(row); row = []; field = ""; }
    else field += ch;
  }
  if (field.length > 0 || row.length > 0) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

if (!fs.existsSync(CSV_PATH)) {
  console.error(`CSV introuvable : ${CSV_PATH}`);
  process.exit(1);
}
if (!fs.existsSync(MEDIA_BANK_PATH)) {
  console.error(`media-bank.js introuvable : ${MEDIA_BANK_PATH}`);
  process.exit(1);
}

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(MEDIA_BANK_PATH, "utf8"), sandbox, { filename: MEDIA_BANK_PATH });
const bank = sandbox.window.MEDIA_BANK;

const [header, ...dataRows] = parseCsv(fs.readFileSync(CSV_PATH, "utf8"));
const col = (name) => header.findIndex((h) => h.trim().toLowerCase() === name);
const iParcours = col("parcours");
const iChapitre = col("chapitre");
const iVideoLien = col("video_lien");
const iVideoId = col("video_id");
const iPodcastId = col("podcast_id");
for (const [name, idx] of [["parcours", iParcours], ["chapitre", iChapitre], ["video_lien", iVideoLien], ["video_id", iVideoId], ["podcast_id", iPodcastId]]) {
  if (idx === -1) {
    console.error(`Colonne manquante dans le CSV : ${name}`);
    process.exit(1);
  }
}
if (dataRows.length !== EXPECTED_COUNT) {
  console.error(`Attendu ${EXPECTED_COUNT} lignes, reçu ${dataRows.length}`);
  process.exit(1);
}

let filled = 0;
const errors = [];
for (const cols of dataRows) {
  const courseId = cols[iParcours].trim();
  const chapterId = cols[iChapitre].trim();
  const videoUrl = cols[iVideoLien].trim();
  const videoId = cols[iVideoId].trim();
  const podcastId = cols[iPodcastId].trim();
  if (!YOUTUBE_ID.test(videoId) || !videoUrl.includes(`watch?v=${videoId}`)) {
    errors.push(`${courseId}.${chapterId} : ID vidéo incohérent avec le lien (${videoId})`);
    continue;
  }
  if (!YOUTUBE_ID.test(podcastId)) {
    errors.push(`${courseId}.${chapterId} : ID podcast invalide (${podcastId})`);
    continue;
  }
  const entry = bank[courseId] && bank[courseId][chapterId];
  if (!entry) {
    errors.push(`${courseId}.${chapterId} : chapitre absent du registre`);
    continue;
  }
  entry.youtubeId = videoId;
  entry.videoUrl = videoUrl;
  filled++;
}

if (errors.length > 0) {
  for (const e of errors) console.error(e);
  process.exit(1);
}

const headerComment = `/*
 * assets/media-bank.js : registre multimédia par chapitre, au contrat normatif du
 * Document Maître (window.MEDIA_BANK). Titres sourcés identiques à chapter-titles.js.
 * youtubeId et videoUrl remplis depuis docs/wix/cibles-medias.csv (cibles validées par
 * le pilote) via scripts/import-cibles-medias-csv.mjs ; audioUrl reste vide tant que les
 * podcasts ne sont pas hébergés en MP3 Wix (scripts/import-media-bank-csv.mjs).
 */

window.MEDIA_BANK = window.MEDIA_BANK || {};

window.MEDIA_BANK =
`;

const body = Object.entries(bank).map(([courseId, chapters]) => {
  const lines = Object.entries(chapters).map(([chapterId, media]) => {
    const fields = [
      `youtubeId: ${JSON.stringify(media.youtubeId || "")}`,
      `videoUrl: ${JSON.stringify(media.videoUrl || "")}`,
      `audioUrl: ${JSON.stringify(media.audioUrl || "")}`,
      `audioDuration: ${JSON.stringify(media.audioDuration || "")}`
    ];
    if (media.title !== undefined) fields.push(`title: ${JSON.stringify(media.title)}`);
    return `    ${chapterId}: { ${fields.join(", ")} }`;
  });
  return `  ${JSON.stringify(courseId)}: {\n${lines.join(",\n")}\n  }`;
}).join(",\n");

fs.writeFileSync(MEDIA_BANK_PATH, `${headerComment}{\n${body}\n}\n`);
console.log(`Cibles appliquées : ${filled}/${EXPECTED_COUNT} chapitres (youtubeId + videoUrl renseignés, audioUrl laissé vide aux MP3 Wix).`);
