// scripts/audit-media-bank.mjs
import fs from "node:fs";
import path from "node:path";

const FILE_PATH = path.resolve("assets/media-bank.js");
const EXPECTED_COUNT = 97;

const raw = fs.readFileSync(FILE_PATH, "utf8");

// 1. Détection rapide des placeholders (URLs, chaînes, commentaires)
const placeholderHits = [];
raw.split(/\r?\n/).forEach((line, idx) => {
  if (/placeholder|todo|tbd|mock|example\.com/i.test(line)) {
    placeholderHits.push({ line: idx + 1, content: line.trim() });
  }
});

// 2. Chargement du registre (ESM / CJS / global fallback)
let bank;
try {
  const mod = await import(`file://${FILE_PATH}?t=${Date.now()}`);
  bank = mod.default ?? mod.MEDIA_BANK ?? mod.mediaBank;
} catch {
  // Fallback si le fichier assigne une variable globale (ex: window.MEDIA_BANK = {...})
  const sandboxed = raw
    .replace(/^\s*(?:const|let|var)\s+\w+\s*=\s*/, "return ")
    .replace(/window\.\w+\s*=\s*/, "return ");
  bank = new Function(sandboxed)();
}

if (!bank || typeof bank !== "object") {
  console.error("Impossible d'extraire l'objet media-bank.");
  process.exit(1);
}

// 3. Vérification des clés et de la complétude média
const entries = Array.isArray(bank) ? bank : Object.entries(bank);
const keys = Array.isArray(bank)
  ? entries.map((item, i) => item?.id ?? item?.slug ?? item?.chapterId ?? `idx_${i}`)
  : entries.map(([k]) => k);

const seen = new Map();
const duplicates = [];
for (const k of keys) {
  const count = (seen.get(k) ?? 0) + 1;
  seen.set(k, count);
  if (count === 2) duplicates.push(k);
}

const missingMedia = [];
for (const [key, val] of Array.isArray(bank) ? entries.map((v, i) => [keys[i], v]) : entries) {
  const audioUrl = typeof val === "string" ? val : val?.audioUrl ?? val?.mp3 ?? val?.url ?? "";
  if (!audioUrl || /placeholder/i.test(audioUrl)) {
    missingMedia.push({ key, audioUrl });
  }
}

console.log(`Clés détectées : ${keys.length} / ${EXPECTED_COUNT}`);
console.log(`Doublons : ${duplicates.length}`, duplicates);
console.log(`Lignes suspectes (placeholder/TODO) : ${placeholderHits.length}`);
console.table(placeholderHits.slice(0, 30));
console.log(`Entrées sans MP3 final : ${missingMedia.length}`);
console.table(missingMedia.slice(0, 30));
