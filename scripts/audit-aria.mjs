#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGES = ["index.html", "tableau-de-bord.html", "mentions-legales.html", "offline.html", "bts-cejm.html", "bts-ndrc.html", "bts-sam.html"];

function ids(html) {
  return new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
}

function auditPage(file) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const known = ids(html);
  const problems = [];
  for (const match of html.matchAll(/aria-(labelledby|describedby)="([^"]+)"/g)) {
    for (const reference of match[2].split(/\s+/).filter(Boolean)) {
      if (!known.has(reference)) problems.push(`aria-${match[1]} vers un id absent : ${reference}`);
    }
  }
  for (const match of html.matchAll(/\sid="([^"]+)"/g)) {
    const occurrences = [...html.matchAll(new RegExp(`\\sid="${match[1]}"`, "g"))].length;
    if (occurrences > 1) problems.push(`id dupliqué : ${match[1]}`);
  }
  const titles = (html.match(/<h1[\s>]/g) || []).length;
  if (titles !== 1) problems.push(`nombre de h1 : ${titles}`);
  if (!html.includes('lang="fr"')) problems.push("langue absente");
  if (!html.includes('name="viewport"')) problems.push("viewport absent");
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(match[0])) problems.push("image sans alt");
  }
  return { fichier: file, problemes: problems };
}

const pages = PAGES.filter((file) => fs.existsSync(path.join(root, file))).map(auditPage);
const total = pages.reduce((sum, page) => sum + page.problemes.length, 0);
console.log(JSON.stringify({ pages: pages.length, problemes: total, details: pages }, null, 2));
if (total) process.exitCode = 1;
