#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGES = ["index.html", "tableau-de-bord.html", "mentions-legales.html", "offline.html", "bts-cejm.html", "bts-ndrc.html", "bts-sam.html"];

function directives(policy) {
  const map = {};
  for (const part of policy.split(";")) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) continue;
    map[tokens[0].toLowerCase()] = tokens.slice(1);
  }
  return map;
}

function auditPage(file) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const problems = [];
  const match = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/);
  const scripts = [...html.matchAll(/<script\b[^>]*>/g)].filter((entry) => !entry[0].includes("application/ld+json"));
  if (!match) {
    return { fichier: file, csp: false, problemes: [], avertissements: scripts.length ? ["page à script sans CSP"] : ["page statique sans CSP, en-tête attendu côté serveur"] };
  }
  const map = directives(match[1]);
  const join = (key) => (map[key] || []).join(" ");
  for (const key of ["default-src", "base-uri", "object-src"]) {
    if (!map[key]) problems.push(`directive absente : ${key}`);
  }
  if (!map["connect-src"] || join("connect-src") !== "'none'") problems.push("connect-src doit valoir 'none'");
  const policy = match[1];
  if (/unsafe-inline/.test(policy)) problems.push("unsafe-inline interdit");
  if (/unsafe-eval/.test(policy)) problems.push("unsafe-eval interdit");
  if (/script-src\s+'none'/.test(policy) && scripts.length) problems.push("script-src 'none' alors que la page charge un script");
  if (scripts.length && !/script-src\s+'self'/.test(policy)) problems.push("script-src doit valoir 'self' sur une page à script");
  return { fichier: file, csp: true, problemes: problems, avertissements: [] };
}

const pages = PAGES.filter((file) => fs.existsSync(path.join(root, file))).map(auditPage);
const problemes = pages.reduce((sum, page) => sum + page.problemes.length, 0);
const avertissements = pages.reduce((sum, page) => sum + page.avertissements.length, 0);
console.log(JSON.stringify({ pages: pages.length, problemes, avertissements, details: pages }, null, 2));
if (problemes) process.exitCode = 1;
