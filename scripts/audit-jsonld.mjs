#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGES = ["bts-cejm.html", "bts-ndrc.html", "bts-sam.html", "1stmg-droit.html", "1stmg-eco.html", "1stmg-mgmt.html", "sup-strategie.html", "sup-luxe.html", "ses-seconde.html", "tstmg-droit.html", "tstmg-eco.html", "tstmg-msgn.html", "bts-ndrc-nego.html", "bts-ndrc-wp.html", "bts-sp3s.html", "sup-paid-media.html"];

function blocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1]);
}

function auditPage(file) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const found = blocks(html);
  const problems = [];
  if (found.length !== 1) {
    problems.push(`blocs JSON-LD : ${found.length} au lieu de 1`);
    return { fichier: file, problemes: problems };
  }
  let data;
  try {
    data = JSON.parse(found[0].replace(/\\u003c/g, "<"));
  } catch (error) {
    problems.push("JSON-LD illisible");
    return { fichier: file, problemes: problems };
  }
  if (!String(data["@context"] || "").includes("schema.org")) problems.push("@context hors schema.org");
  if (data["@type"] !== "Course") problems.push(`@type attendu Course, trouve ${data["@type"]}`);
  if (!data.name || String(data.name).length < 3) problems.push("name absent");
  if (!data.description || String(data.description).length < 50) problems.push("description trop courte");
  if (data.inLanguage !== "fr") problems.push("inLanguage doit valoir fr");
  if (data.isAccessibleForFree !== true) problems.push("isAccessibleForFree doit valoir true");
  if (data.author || data.creator) problems.push("champ d'auteur interdit, anonymat de l'espace apprenant");
  const provider = data.provider || {};
  if (provider["@type"] === "Person" || provider.name === undefined) problems.push("provider doit être une organisation nommée");
  const flat = JSON.stringify(data);
  if (/@type":"Person/.test(flat)) problems.push("entité Person présente");
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/i.test(flat)) problems.push("adresse électronique présente");
  if (data.url || data["@id"]) problems.push("URL absolue interdite sans domaine définitif");
  return { fichier: file, problemes: problems };
}

const pages = PAGES.filter((file) => fs.existsSync(path.join(root, file))).map(auditPage);
const total = pages.reduce((sum, page) => sum + page.problemes.length, 0);
console.log(JSON.stringify({ pages: pages.length, problemes: total, details: pages }, null, 2));
if (total) process.exitCode = 1;
