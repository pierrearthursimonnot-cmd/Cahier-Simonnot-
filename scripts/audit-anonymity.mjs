#!/usr/bin/env node
/**
 * scripts/audit-anonymity.mjs
 * Gatekeeper n°02 du référentiel maître : bloque la publication si une fuite
 * d'identité est détectée dans les sources éditoriales (HTML, JS, CSS, SVG,
 * manifest). Recherche des courriels personnels (fournisseurs grand public),
 * des numéros de téléphone français, des numéros SIREN/SIRET, et applique la
 * liste d'exclusion locale (scripts/anonymity-denylist.local.json, non
 * versionnée) contenant nom civil, pseudonyme privé, établissements
 * d'exercice, adresses privées et courriels nominatifs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const SCANNED_EXTENSIONS = new Set([".html", ".js", ".css", ".svg", ".webmanifest"]);
const SKIPPED_DIRS = new Set([".git", "node_modules", "docs", "tests", "build"]);
const SKIPPED_FILES = new Set(["sitemap.xml"]);

const BUILTIN_PATTERNS = [
  {
    label: "courriel sur fournisseur grand public (gmail, yahoo, hotmail, outlook, icloud, free, orange...)",
    regex: /\b[\w.+-]+@(?:gmail|ymail|rocketmail|yahoo|hotmail|outlook|live|msn|icloud|me|free|orange|wanadoo|sfr|laposte|bbox|numericable)\.[a-z]{2,}\b/i
  },
  {
    label: "numéro de téléphone français",
    regex: /(?<![\w+])(?:\+33\s?|0)[1-9](?:[\s.\-]?\d{2}){4}(?!\w)/
  },
  {
    label: "numéro SIREN/SIRET",
    regex: /\b\d{3}[\s.]?\d{3}[\s.]?\d{3}[\s.]?\d{5}\b/
  }
];

function collectFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIPPED_DIRS.has(entry.name)) files.push(...collectFiles(full));
    } else if (SCANNED_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) && !SKIPPED_FILES.has(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

function loadLocalDenylist() {
  const local = path.join(root, "scripts", "anonymity-denylist.local.json");
  if (!fs.existsSync(local)) return [];
  const raw = JSON.parse(fs.readFileSync(local, "utf8"));
  if (!Array.isArray(raw)) throw new Error("anonymity-denylist.local.json doit être un tableau de chaînes");
  return raw.filter((term) => typeof term === "string" && term.trim().length > 0);
}

function main() {
  const files = collectFiles(root);
  const localTerms = loadLocalDenylist();
  const findings = [];

  for (const file of files) {
    const relative = path.relative(root, file);
    const content = fs.readFileSync(file, "utf8");
    for (const pattern of BUILTIN_PATTERNS) {
      const match = content.match(pattern.regex);
      if (match) {
        findings.push(`${relative} : ${pattern.label} (trouvé : ${match[0]})`);
      }
    }
    for (const term of localTerms) {
      if (content.toLowerCase().includes(term.toLowerCase())) {
        findings.push(`${relative} : terme exclu par la liste locale (${term.length} caractères, valeur non journalisée)`);
      }
    }
  }

  if (findings.length > 0) {
    console.error(`Audit d'anonymat : ${findings.length} fuite(s) détectée(s), publication bloquée.`);
    for (const finding of findings) console.error(`  - ${finding}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Audit d'anonymat : ${files.length} fichiers scannés, ${localTerms.length} terme(s) local(aux), 0 fuite. Publication autorisée.`);
}

main();
