import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function makeEl(id) {
  const el = {
    id, innerHTML: "", textContent: "", value: "", dataset: {},
    children: [], handlers: {}, selCache: {},
    classList: { add() {}, remove() {}, toggle() { return false; }, contains() { return false; } },
    setAttribute() {}, getAttribute() { return null; }, removeAttribute() {},
    appendChild(c) { this.children.push(c); return c; },
    insertAdjacentHTML(position, html) { this.innerHTML += html; },
    addEventListener(type, handler) { (this.handlers[type] ||= []).push(handler); },
    removeEventListener() {},
    querySelector(sel) { return this.selCache[sel] ||= makeEl(sel); },
    querySelectorAll() { return []; },
    closest() { return null; }, click() {}, focus() {}, showModal() {}, close() {}, remove() {},
    scrollIntoView() {}, style: {}
  };
  return el;
}

function renderHome() {
  const byId = {};
  const bySel = {};
  const listeners = {};
  const sandbox = {
    Element: function Element() {},
    console, TextEncoder, TextDecoder, URL, JSON, Math, Date,
    document: {
      getElementById(id) { return byId[id] ||= makeEl(id); },
      querySelector(sel) { return bySel[sel] ||= makeEl(sel); },
      querySelectorAll() { return []; },
      createElement() { return makeEl("created" + Math.random()); },
      addEventListener() {}, body: makeEl("body"), documentElement: makeEl("html")
    },
    localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    navigator: { clipboard: { writeText() { return Promise.resolve(); } } },
    location: { href: "https://www.cahiers-simonnot.fr/", origin: "https://www.cahiers-simonnot.fr", pathname: "/", hash: "" },
    addEventListener(type, handler) { (listeners[type] ||= []).push(handler); },
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame() { return 0; },
    matchMedia() { return { matches: false, addEventListener() {} }; },
    customElements: { define() {} },
    history: { replaceState() {} }
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  const scripts = [
    "assets/theme.js", "assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js",
    "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js",
    "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js",
    "assets/quiz-lot2-paid.js", "assets/chapter-content.js", "assets/youtube-lite-rgpd.js",
    "assets/student-passport.js", "assets/qr-local.js", "assets/site-core.js",
    "assets/search-index.js", "assets/home-v3.js", "assets/pwa-register.js"
  ];
  const errors = [];
  for (const script of scripts) {
    try { vm.runInContext(read(script), sandbox, { filename: script }); }
    catch (error) { errors.push(`${script}: ${error.message}`); }
  }
  for (const handler of listeners["DOMContentLoaded"] || []) {
    try { handler(); } catch (error) { errors.push(`DOMContentLoaded: ${error.message}`); }
  }
  return { sandbox, byId, bySel, errors };
}

test("L'accueil se rend sans erreur : 16 parcours et 130 chapitres cliquables", () => {
  const { byId, errors } = renderHome();
  assert.deepEqual(errors, [], `erreurs au rendu : ${errors.join(" | ")}`);
  const html = byId["course-list"] ? byId["course-list"].innerHTML : "";
  assert.equal((html.match(/class="course-card"/g) || []).length, 16, "16 cartes parcours attendues");
  assert.equal((html.match(/class="chapter-button"/g) || []).length, 130, "130 boutons de chapitres attendus");
});

test("Le clic sur un chapitre ouvre le lecteur avec le quiz et le contenu éditorial", () => {
  const { sandbox, byId, bySel, errors } = renderHome();
  assert.deepEqual(errors, []);
  const target = new sandbox.Element();
  target.closest = (sel) => String(sel).includes("button")
    ? { dataset: { course: "ses-seconde", chapter: "ch01" } }
    : null;
  for (const handler of byId["course-list"].handlers["click"] || []) {
    handler({ target, preventDefault() {} });
  }
  assert.match(byId["reader-title"].textContent, /économistes/, "titre du chapitre issu du contenu généré");
  const quiz = byId["reader-content"].querySelector("#quiz-holder");
  assert.ok(quiz && quiz.innerHTML.includes("Question 1 /"), "quiz du chapitre rendu");
  assert.ok(quiz.innerHTML.includes("option-label"), "options du QCM rendues");
});
