#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function argument(name) {
  const index = process.argv.indexOf(name);
  return index === -1 ? null : (process.argv[index + 1] || null);
}

const file = path.resolve(root, argument("--file") || "sw.js");
const source = fs.readFileSync(file, "utf8");
const match = source.match(/const CACHE_VERSION = "v(\d+)";/);
if (!match) {
  console.error("Version de cache introuvable dans sw.js.");
  process.exit(2);
}
const current = Number(match[1]);
const requested = argument("--to");
let next = current + 1;
if (requested) {
  const parsed = /^v(\d+)$/.exec(String(requested).trim());
  if (!parsed) {
    console.error("--to attend un format vN, par exemple v2.");
    process.exit(2);
  }
  next = Number(parsed[1]);
  if (next <= current) {
    console.error(`Version refusée : ${requested} doit dépasser v${current}.`);
    process.exit(1);
  }
}
if (process.argv.includes("--dry-run")) {
  console.log(`v${current} -> v${next}`);
  process.exit(0);
}
fs.writeFileSync(file, source.replace(match[0], `const CACHE_VERSION = "v${next}";`), "utf8");
console.log(`Version de cache passée de v${current} à v${next}.`);
