#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const SKIPPED = new Set([".git", ".github", "build", "node_modules", "scripts", "tests"]);

function argument(name) {
  const index = process.argv.indexOf(name);
  if (index === -1) return null;
  return process.argv[index + 1] || null;
}

function normalizeBaseUrl(value) {
  if (!value) return null;
  if (!/^https?:\/\/[^/\s]+(\/[^\s]*)?$/.test(value)) return null;
  return value.replace(/\/+$/, "");
}

function pages() {
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => entry.name)
    .sort();
}

function publicPath(file) {
  return file === "index.html" ? "/" : `/${file}`;
}

function stripExisting(html) {
  return html
    .replace(/^\s*<link rel="canonical"[^>]*>\n/gim, "")
    .replace(/^\s*<meta property="og:url"[^>]*>\n/gim, "");
}

function injectSeo(html, url) {
  const canonical = `  <link rel="canonical" href="${url}">`;
  const openGraph = `  <meta property="og:url" content="${url}">`;
  const block = `${canonical}\n${openGraph}\n`;
  const clean = stripExisting(html);
  const anchor = clean.match(/^\s*<meta property="og:locale"[^>]*>\n/im);
  if (anchor) {
    const at = anchor.index + anchor[0].length;
    return `${clean.slice(0, at)}${block}${clean.slice(at)}`;
  }
  const head = clean.indexOf("</head>");
  if (head === -1) throw new Error("Balise </head> introuvable");
  return `${clean.slice(0, head)}${block}${clean.slice(head)}`;
}

function writeRobots(target, baseUrl) {
  const source = fs.existsSync(path.join(root, "robots.txt"))
    ? fs.readFileSync(path.join(root, "robots.txt"), "utf8").replace(/\n*Sitemap: [^\n]*\n?/g, "\n")
    : "User-agent: *\nAllow: /\n";
  fs.writeFileSync(target, `${source.trimEnd()}\n\nSitemap: ${baseUrl}/sitemap.xml\n`, "utf8");
}

function buildSitemap(target, baseUrl) {
  const result = spawnSync(
    process.execPath,
    [path.join(root, "scripts/build-sitemap.mjs"), "--base-url", baseUrl, "--output", target],
    { cwd: root, encoding: "utf8" }
  );
  if (result.status !== 0) throw new Error(result.stderr || "Plan de site non généré");
}

function main() {
  const baseUrl = normalizeBaseUrl(argument("--base-url"));
  if (!baseUrl) {
    console.error("Base URL absolue requise, par exemple : node scripts/build-seo.mjs --base-url https://exemple.fr");
    process.exitCode = 1;
    return;
  }
  const relative = argument("--output") || "build";
  const target = path.resolve(root, relative);
  if (target === root || !target.startsWith(root + path.sep)) {
    console.error("Le dossier de sortie doit rester à l'intérieur du dépôt et ne pas être la racine.");
    process.exitCode = 1;
    return;
  }

  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });

  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const source = path.join(root, entry.name);
    if (SKIPPED.has(entry.name) || path.resolve(source) === target) continue;
    const destination = path.join(target, entry.name);
    if (entry.isDirectory()) {
      fs.cpSync(source, destination, { recursive: true });
      continue;
    }
    if (entry.name.endsWith(".html") || entry.name.endsWith(".md")) continue;
    fs.copyFileSync(source, destination);
  }

  const written = [];
  for (const file of pages()) {
    const url = `${baseUrl}${publicPath(file)}`;
    const html = fs.readFileSync(path.join(root, file), "utf8");
    fs.writeFileSync(path.join(target, file), injectSeo(html, url), "utf8");
    written.push(file);
  }

  buildSitemap(path.join(target, "sitemap.xml"), baseUrl);
  writeRobots(path.join(target, "robots.txt"), baseUrl);

  console.log(
    `${written.length} pages publiées dans ${path.relative(root, target)}, adresse de base ${baseUrl}.`
  );
  console.log(`Canonical et og:url écrits pour : ${written.join(", ")}.`);
  console.log(`Plan de site et robots.txt à jour pour ${baseUrl}.`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
