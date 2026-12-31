#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const allowFile = path.join(root, "scripts/external-links-allow.json");

const RESOURCE_ATTRIBUTES = [
  ["script", "src"],
  ["link", "href"],
  ["img", "src"],
  ["img", "srcset"],
  ["iframe", "src"],
  ["source", "src"],
  ["source", "srcset"],
  ["video", "src"],
  ["video", "poster"],
  ["audio", "src"],
  ["embed", "src"],
  ["object", "data"],
  ["form", "action"]
];

const DEFAULT_FILES = fs
  .readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name)
  .filter((name) => name.endsWith(".html"))
  .sort()
  .concat(
    fs
      .readdirSync(path.join(root, "assets"), { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".js"))
      .map((entry) => `assets/${entry.name}`)
      .sort()
  );

function allowlist() {
  const source = JSON.parse(fs.readFileSync(allowFile, "utf8"));
  const hosts = (list) => new Set((list || []).map((entry) => entry.hote.toLowerCase()));
  return {
    resources: hosts(source.ressources),
    links: hosts(source.liens),
    namespaces: hosts(source.espacesDeNoms)
  };
}

function hostOf(raw) {
  const value = String(raw || "").trim();
  if (!value) return "";
  const candidate = value.startsWith("//") ? `https:${value}` : value;
  if (!/^https?:\/\//i.test(candidate)) return "";
  try {
    return new URL(candidate).hostname.toLowerCase();
  } catch (error) {
    return "";
  }
}

function htmlResources(html) {
  const found = [];
  for (const [tag, attribute] of RESOURCE_ATTRIBUTES) {
    const pattern = new RegExp(`<${tag}\\b[^>]*?\\b${attribute}="([^"]*)"`, "gi");
    let match;
    while ((match = pattern.exec(html)) !== null) {
      for (const value of match[1].split(",")) {
        const url = value.trim().split(/\s+/)[0];
        const host = hostOf(url);
        if (host) found.push({ tag, attribute, url, host });
      }
    }
  }
  return found;
}

function htmlLinks(html) {
  const found = [];
  const pattern = /<a\b[^>]*?\bhref="([^"]*)"[^>]*>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const host = hostOf(match[1]);
    if (!host) continue;
    const rel = (match[0].match(/\brel="([^"]*)"/i) || ["", ""])[1].toLowerCase();
    found.push({ url: match[1], host, rel, noReferrer: rel.includes("noreferrer") });
  }
  return found;
}

function scriptUrls(source) {
  const found = [];
  const pattern = /(["'`])(https?:\/\/[^"'`\s]+)\1/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    if (match[2].includes("${")) continue;
    const host = hostOf(match[2]);
    if (host) found.push({ url: match[2], host });
  }
  return found;
}

function review(files) {
  const allowed = allowlist();
  const report = { fichiers: files.length, ressources: [], liens: [], declarees: [], echecs: [], avertissements: [] };
  for (const file of files) {
    const absolute = path.join(root, file);
    if (!fs.existsSync(absolute)) {
      report.echecs.push({ fichier: file, motif: "Fichier introuvable" });
      continue;
    }
    const source = fs.readFileSync(absolute, "utf8");
    if (file.endsWith(".html")) {
      for (const resource of htmlResources(source)) {
        const known = allowed.resources.has(resource.host);
        report.ressources.push({ fichier: file, ...resource, statut: known ? "autorisée" : "inattendue" });
        if (!known) {
          report.echecs.push({
            fichier: file,
            motif: `Ressource externe non déclarée dans le fichier d'exceptions : ${resource.host}`,
            url: resource.url
          });
        }
      }
      for (const link of htmlLinks(source)) {
        report.liens.push({ fichier: file, ...link });
        if (!allowed.links.has(link.host)) {
          report.echecs.push({
            fichier: file,
            motif: `Lien externe non déclaré dans le fichier d'exceptions : ${link.host}`,
            url: link.url
          });
        }
        if (!link.noReferrer) {
          report.avertissements.push({
            fichier: file,
            motif: "Lien externe sans rel=\"noreferrer\"",
            url: link.url
          });
        }
      }
      continue;
    }
    for (const declared of scriptUrls(source)) {
      const known = allowed.resources.has(declared.host) || allowed.links.has(declared.host);
      report.declarees.push({ fichier: file, ...declared, statut: known ? "autorisée" : "inattendue" });
      if (!known && !allowed.namespaces.has(declared.host)) {
        report.echecs.push({
          fichier: file,
          motif: `Adresse externe codée en dur sans exception : ${declared.host}`,
          url: declared.url
        });
      }
    }
  }
  report.total = {
    ressources: report.ressources.length,
    liens: report.liens.length,
    declarees: report.declarees.length,
    echecs: report.echecs.length,
    avertissements: report.avertissements.length
  };
  return report;
}

function main() {
  const explicit = process.argv.slice(2).filter((argument) => !argument.startsWith("--"));
  const files = explicit.length ? explicit : DEFAULT_FILES;
  const report = review(files);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (report.echecs.length && !process.argv.includes("--no-fail")) process.exitCode = 1;
}

main();
