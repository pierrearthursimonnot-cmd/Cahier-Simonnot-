// scripts/import-media-bank-csv.mjs
import fs from "node:fs";
import path from "node:path";

const CSV_PATH = path.resolve("reports/media-bank-wix-audit.csv");
const MEDIA_BANK_PATH = path.resolve("assets/media-bank.js");
const BACKUP_PATH = path.resolve("assets/media-bank.js.bak");
const EXPECTED_COUNT = 97;

if (!fs.existsSync(CSV_PATH)) {
  console.error(`CSV introuvable : ${CSV_PATH}`);
  process.exit(1);
}
if (!fs.existsSync(MEDIA_BANK_PATH)) {
  console.error(`media-bank.js introuvable : ${MEDIA_BANK_PATH}`);
  process.exit(1);
}

// 1. Parseur CSV robuste (gère UTF-8 BOM, guillemets échappés, CRLF/LF)
function parseCsv(content) {
  const clean = content.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field);
        field = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

const csvRows = parseCsv(fs.readFileSync(CSV_PATH, "utf8"));
const [header, ...dataRows] = csvRows;

const colIdx = (name) => header.findIndex((h) => h.trim().toLowerCase() === name);
const iCle = colIdx("cle");
const iUrlActuelle = colIdx("url_actuelle");
const iNouvelleUrl = colIdx("nouvelle_url_wix");

if (iCle === -1 || iUrlActuelle === -1 || iNouvelleUrl === -1) {
  console.error("Colonnes requises manquantes dans le CSV (cle, url_actuelle, nouvelle_url_wix).");
  process.exit(1);
}

// 2. Sauvegarde préventive + réinjection des URLs Wix validées
const original = fs.readFileSync(MEDIA_BANK_PATH, "utf8");
fs.writeFileSync(BACKUP_PATH, original, "utf8");

let updated = original;
let replacedCount = 0;
let skippedCount = 0;

for (const cols of dataRows) {
  const key = (cols[iCle] ?? "").trim();
  const oldUrl = (cols[iUrlActuelle] ?? "").trim();
  const newUrl = (cols[iNouvelleUrl] ?? "").trim();

  if (!newUrl) {
    skippedCount++;
    continue;
  }
  if (!/^https?:\/\/static\.wixstatic\.com\/mp3\//i.test(newUrl)) {
    console.warn(`[IGNORE] URL non-Wix pour "${key}" : ${newUrl}`);
    skippedCount++;
    continue;
  }
  if (oldUrl && updated.includes(oldUrl)) {
    updated = updated.replaceAll(oldUrl, newUrl);
    replacedCount++;
  } else {
    console.warn(`[NON TROUVE] url_actuelle introuvable pour "${key}" : ${oldUrl}`);
    skippedCount++;
  }
}

fs.writeFileSync(MEDIA_BANK_PATH, updated, "utf8");

// 3. Vérification post-injection (0 placeholder restant)
const remainingPlaceholders = [];
updated.split(/\r?\n/).forEach((line, idx) => {
  if (/placeholder|todo|tbd|mock|example\.com/i.test(line)) {
    remainingPlaceholders.push({ line: idx + 1, content: line.trim() });
  }
});

console.log(`Sauvegarde créée : ${BACKUP_PATH}`);
console.log(`Lignes CSV traitées : ${dataRows.length} / ${EXPECTED_COUNT}`);
console.log(`URLs remplacées : ${replacedCount} | Ignorées : ${skippedCount}`);
console.log(`Placeholders restants : ${remainingPlaceholders.length}`);

if (remainingPlaceholders.length > 0) {
  console.table(remainingPlaceholders.slice(0, 20));
  process.exit(1);
}
console.log("Validation OK : 0 placeholder restant dans assets/media-bank.js");
