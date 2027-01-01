import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function fakeNode(tagName) {
  return {
    tagName,
    className: "",
    children: [],
    attributes: {},
    _text: "",
    setAttribute(name, value) {
      this.attributes[name] = String(value);
    },
    getAttribute(name) {
      return this.attributes[name] ?? null;
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    get textContent() {
      return this._text;
    },
    set textContent(value) {
      this._text = String(value);
      this.children = [];
    }
  };
}

const sandbox = { window: { addEventListener() {} }, URL, console };
vm.createContext(sandbox);
vm.runInContext(read("assets/docs-links.js"), sandbox, { filename: "docs-links.js" });
const docs = sandbox.window.DocsLinks;

test("Le sprite d’icônes reste vectoriel, léger et local", () => {
  const sprite = read("assets/icons-sprite.svg");
  assert.ok(sprite.startsWith("<svg"));
  assert.ok(fs.statSync(path.join(root, "assets/icons-sprite.svg")).size < 8192, "Sprite trop lourd");
  const ids = [...sprite.matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(ids.length >= 10, `Icônes trop peu nombreuses: ${ids.length}`);
  assert.equal(new Set(ids).size, ids.length, "Identifiants dupliqués");
  for (const required of ["ic-book", "ic-scale", "ic-chart", "ic-briefcase", "ic-document", "ic-play", "ic-audio"]) {
    assert.ok(ids.includes(required), `Icône absente: ${required}`);
  }
  assert.equal((sprite.match(/viewBox="0 0 24 24"/g) || []).length, ids.length, "Chaque symbole doit avoir un viewBox");
  const urls = [...sprite.matchAll(/https?:\/\/[^\s"']+/g)].map((match) => match[0]);
  assert.deepEqual(urls, ["http://www.w3.org/2000/svg"], "Le sprite ne doit contenir que le namespace SVG");
  assert.ok(!sprite.includes("\u2014"));
});

test("Les liens Google Docs sont normalisés vers /preview", () => {
  const id = "1ukaGWYcKl9sWl615bc1YRw0rL6_QXduIz8";
  assert.equal(docs.normalize(`https://docs.google.com/document/d/${id}/edit?usp=sharing`), `https://docs.google.com/document/d/${id}/preview`);
  assert.equal(docs.normalize(`https://docs.google.com/document/d/${id}/`), `https://docs.google.com/document/d/${id}/preview`);
  assert.equal(docs.normalize(`https://docs.google.com/document/d/${id}/preview`), `https://docs.google.com/document/d/${id}/preview`);
  assert.equal(docs.normalize("http://docs.google.com/document/d/abcdefghijklmnopqrst/edit"), "");
  assert.equal(docs.normalize("https://exemple.fr/document/d/abcdefghijklmnopqrst/edit"), "");
  assert.equal(docs.normalize("https://docs.google.com/spreadsheets/d/abcdefghijklmnopqrst/edit"), "");
  assert.equal(docs.normalize("javascript:alert(1)"), "");
  assert.equal(docs.normalize(""), "");
  assert.equal(docs.normalize(`https://docs.google.com/document/d/${id}/edit" onload="x`), "");
});

test("Le registre de liens reste vide par défaut, sans URL fictive", () => {
  const source = read("assets/docs-links.js");
  assert.ok(!/docs\.google\.com\/document\/d\/[A-Za-z0-9_-]{10,}/.test(source), "URL réelle en dur interdite");
  assert.equal(docs.count(), 0);
  assert.equal(docs.for("bts-cejm", "ch01"), "");
  const registry = { "bts-cejm": { ch01: "https://docs.google.com/document/d/1ukaGWYcKl9sWl615bc1YRw0rL6_QXduIz8/edit" } };
  assert.equal(docs.count(registry), 1);
  assert.ok(docs.for("bts-cejm", "ch01", registry).endsWith("/preview"));
  assert.equal(docs.for("bts-cejm", "ch02", registry), "");
  assert.equal(docs.for("inconnu", "ch01", registry), "");
});

test("Le rendu d’un lien absent ne produit aucun espace vide", () => {
  const container = fakeNode("div");
  const document = { createElement: (tag) => fakeNode(tag) };
  assert.equal(docs.render(container, "bts-cejm", "ch01", "Support", document), false);
  assert.equal(container.children.length, 0);
  assert.equal(container.textContent, "");
  const registry = { "bts-cejm": { ch01: "https://docs.google.com/document/d/1ukaGWYcKl9sWl615bc1YRw0rL6_QXduIz8/edit" } };
  sandbox.window.DOCS_LINKS = registry;
  assert.equal(docs.render(container, "bts-cejm", "ch01", "Support du chapitre", document), true);
  const anchor = container.children[0];
  assert.equal(anchor.tagName, "a");
  assert.ok(anchor.getAttribute("href").endsWith("/preview"));
  assert.equal(anchor.getAttribute("target"), "_blank");
  assert.equal(anchor.getAttribute("rel"), "noopener noreferrer");
  assert.equal(anchor.textContent, "Support du chapitre");
  sandbox.window.DOCS_LINKS = {};
});

test("Les mentions légales suivent le modèle LCEN art. 6-III-2 sans donnée nominative", () => {
  const html = read("mentions-legales.html");
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  assert.ok(html.includes('lang="fr"'));
  assert.ok(html.includes("script-src 'none'"));
  assert.ok(html.includes("connect-src 'none'"));
  assert.ok(!/https?:\/\//i.test(html), "Aucune URL externe dans le document");
  assert.ok(!html.includes("\u2014"));
  assert.ok(html.includes("noindex, follow"), "Page légale non indexée");
  assert.ok(html.includes("6, III, 2"), "Référence LCEN art. 6-III-2 manquante");
  assert.ok(html.includes("2004-575"), "Loi du 21 juin 2004 non citée");
  assert.ok(html.includes("strictement non professionnel"), "Statut non professionnel non affirmé");
  assert.ok((html.match(/\[À compléter/g) || []).length >= 1, "Champs hébergeur à compléter");
  assert.ok(!/\b[\w.+-]+@(?:gmail|yahoo|hotmail|outlook|icloud|free|orange|wanadoo|sfr|laposte)\.[a-z]{2,}\b/i.test(html), "Aucun courriel personnel dans les mentions");
  assert.ok(!/pierre/i.test(html), "Aucun prénom civil dans les mentions");
  assert.ok(!/\b\d{3}[\s.]?\d{3}[\s.]?\d{3}[\s.]?\d{5}\b/.test(html), "Numéro SIREN/SIRET inventé");
  assert.ok(html.includes("Propriété intellectuelle"), "Clause CPI manquante");
  assert.ok(html.includes("ni édité, ni agréé, ni mandaté"), "Clause d'indépendance manquante");
  assert.ok(html.includes("marques"), "Clause marques tierces manquante");
  for (const reference of [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1])) {
    if (reference.startsWith("#")) {
      assert.ok(html.includes(`id="${reference.slice(1)}"`), `Ancre absente: ${reference}`);
      continue;
    }
    const [file, fragment] = reference.split("#");
    assert.ok(fs.existsSync(path.join(root, file)), `Fichier absent: ${reference}`);
    if (fragment) assert.ok(read(file).includes(`id="${fragment}"`), `Ancre absente dans ${file}`);
  }
});

test("L’accueil expose les mentions légales", () => {
  assert.ok(read("index.html").includes('href="mentions-legales.html"'));
});
