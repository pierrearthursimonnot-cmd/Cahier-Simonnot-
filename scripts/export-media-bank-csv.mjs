// scripts/export-media-bank-csv.mjs
import fs from "node:fs";
import path from "node:path";

const FILE_PATH = path.resolve("assets/media-bank.js");
const OUT_PATH = path.resolve("reports/media-bank-wix-audit.csv");
const EXPECTED_COUNT = 97;

const raw = fs.readFileSync(FILE_PATH, "utf8");

// 1. Chargement du registre (ESM / CJS / global fallback)
let bank;
try {
  const mod = await import(`file://${FILE_PATH}?t=${Date.now()}`);
  bank = mod.default ?? mod.MEDIA_BANK ?? mod.mediaBank;
} catch {
  const sandbox = { window: {} };
  new Function("window", raw)(sandbox.window);
  bank = sandbox.window.MEDIA_BANK ?? sandbox.window.mediaBank ?? sandbox.window.default;
}

if (!bank || typeof bank !== "object") {
  console.error("Impossible d'extraire l'objet media-bank.");
  process.exit(1);
}

// 2. Normalisation des entrées + détection doublons
const flatten = (obj) =>
  Object.entries(obj).flatMap(([course, chapters]) =>
    Array.isArray(chapters) || typeof chapters !== "object" || chapters === null
      ? [[course, chapters]]
      : Object.entries(chapters).map(([chapter, media]) => [`${course}.${chapter}`, media])
  );
const rawEntries = Array.isArray(bank)
  ? bank.map((item, i) => [item?.id ?? item?.slug ?? item?.chapterId ?? `idx_${i}`, item])
  : flatten(bank);

const keyCounts = new Map();
for (const [key] of rawEntries) {
  keyCounts.set(key, (keyCounts.get(key) ?? 0) + 1);
}

function classifyUrl(url) {
  const trimmed = (url ?? "").trim();
  if (!trimmed) return "MANQUANT";
  if (/placeholder|todo|tbd|mock|example\.com/i.test(trimmed)) return "PLACEHOLDER";
  if (/^https?:\/\/static\.wixstatic\.com\/mp3\//i.test(trimmed)) return "OK_WIX";
  return "A_VERIFIER";
}

function csvEscape(value) {
  const s = String(value ?? "");
  return /[",\r\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// 3. Construction du CSV (colonnes exactes + colonnes de saisie Wix Media Manager)
const header = [
  "cle",
  "statut",
  "url_actuelle",
  "nouvelle_url_wix",
  "media_id_wix",
  "note_audit",
];

const rows = rawEntries.map(([key, val]) => {
  const currentUrl =
    typeof val === "string"
      ? val
      : val?.audioUrl ?? val?.mp3 ?? val?.url ?? val?.src ?? "";

  let status = classifyUrl(currentUrl);
  const notes = [];

  if ((keyCounts.get(key) ?? 0) > 1) {
    status = "DOUBLON";
    notes.push(`clé dupliquée (${keyCounts.get(key)}x)`);
  }
  if (!val || (typeof val === "object" && !currentUrl)) {
    notes.push("champ audio absent");
  }

  return [
    key,
    status,
    currentUrl,
    "", // à remplir après upload dans Wix Media Manager
    "", // optionnel : ID média Wix
    notes.join(" | "),
  ]
    .map(csvEscape)
    .join(",");
});

// UTF-8 BOM pour ouverture directe sans accent cassé dans Excel / Google Sheets
const csvContent = `\uFEFF${[header.join(","), ...rows].join("\n")}\n`;

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, csvContent, "utf8");

// 4. Résumé console
const summary = rows.reduce((acc, line) => {
  const cols = line.split(",");
  const st = cols[1]?.replace(/^"|"$/g, "") ?? "INCONNU";
  acc[st] = (acc[st] ?? 0) + 1;
  return acc;
}, {});

console.log(`CSV généré : ${OUT_PATH}`);
console.log(`Entrées : ${rows.length} / ${EXPECTED_COUNT}`);
console.table(summary);
