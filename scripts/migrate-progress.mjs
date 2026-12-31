#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function modules() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["assets/site-core.js", "assets/student-passport.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: path.basename(file) });
  }
  return { core: sandbox.window.CahiersCore, passport: sandbox.window.StudentPassport };
}

function argument(name) {
  const index = process.argv.indexOf(name);
  return index === -1 ? null : (process.argv[index + 1] || null);
}

const input = argument("--input");
if (!input) {
  console.error("Fichier source requis : --input chemin/vers/export.cahier");
  process.exit(2);
}

let payload;
try {
  payload = JSON.parse(fs.readFileSync(path.resolve(root, input), "utf8"));
} catch (error) {
  console.error("Fichier illisible : JSON attendu.");
  process.exit(2);
}

const { core, passport } = modules();
const scores = passport.importPayload(payload) || passport.readScores(payload);
if (!scores || !Object.keys(scores).length) {
  console.error("Aucun score exploitable dans ce fichier.");
  process.exit(1);
}

const migrated = core.migrateProgress({ version: 1, scores }, null);
if (!migrated) {
  console.error("Migration impossible : contrat de progression incohérent.");
  process.exit(1);
}

const output = JSON.stringify({
  version: migrated.version,
  courses: migrated.courses,
  migratedAt: new Date().toISOString()
}, null, 2);

const target = argument("--output");
if (target) {
  fs.writeFileSync(path.resolve(root, target), `${output}\n`, "utf8");
  console.log(`Progression migrée vers ${target}.`);
} else {
  process.stdout.write(`${output}\n`);
}
