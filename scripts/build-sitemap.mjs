#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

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

function courseIds() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "assets/site-core.js"), "utf8"), sandbox, {
    filename: "site-core.js"
  });
  return sandbox.window.CahiersCore.courses.map((course) => course.id);
}

function buildSitemap(baseUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const editorialPages = ["/glossaire.html", "/methodologie.html", "/plan-du-site.html", "/accessibilite.html"];
  const paths = ["/"].concat(courseIds().map((id) => `/${id}.html`), editorialPages);
  const urls = paths.map((urlPath) => {
    const loc = `${baseUrl}${urlPath}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function main() {
  const baseUrl = normalizeBaseUrl(argument("--base-url"));
  if (!baseUrl) {
    console.error("Base URL absolue requise, par exemple : node scripts/build-sitemap.mjs --base-url https://exemple.fr");
    process.exitCode = 1;
    return;
  }
  const sitemap = buildSitemap(baseUrl);
  const output = argument("--output");
  if (!output) {
    process.stdout.write(sitemap);
    return;
  }
  const target = path.resolve(root, output);
  fs.writeFileSync(target, sitemap, "utf8");
  console.log(`Plan de site écrit dans ${path.relative(root, target)}.`);
}

main();
