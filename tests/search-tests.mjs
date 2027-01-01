import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function modules() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js", "assets/site-core.js", "assets/search-index.js"]) {
    vm.runInContext(read(file), sandbox, { filename: path.basename(file) });
  }
  return { core: sandbox.window.CahiersCore, search: sandbox.window.CahiersSearch, bank: sandbox.window.QUIZ_BANK };
}

function fakeResults() {
  const element = {
    html: "",
    listeners: {},
    buttons: [],
    get innerHTML() {
      return element.html;
    },
    set innerHTML(value) {
      element.html = value;
      const count = (value.match(/data-result-index="/g) || []).length;
      element.buttons = Array.from({ length: count }, (_, index) => ({
        dataset: { resultIndex: String(index) },
        focused: false,
        focus() {
          element.buttons.forEach((button) => {
            button.focused = false;
          });
          this.focused = true;
        },
        scrollIntoView() {}
      }));
    },
    querySelectorAll() {
      return element.buttons;
    },
    addEventListener(type, handler) {
      element.listeners[type] = handler;
    }
  };
  return element;
}

function panel() {
  const { core, search, bank } = modules();
  const results = fakeResults();
  const status = { textContent: "" };
  const input = { value: "", focused: false, listeners: {}, focus() { this.focused = true; }, addEventListener(type, handler) { this.listeners[type] = handler; } };
  const opened = [];
  const mounted = search.mount({
    core,
    bank,
    elements: { input, status, results },
    open: (result) => opened.push(result)
  });
  return { core, search, bank, mounted, input, status, results, opened };
}

test("L'index reprend les 130 chapitres et les 1 300 questions de la banque", () => {
  const { search, core, bank } = modules();
  const index = search.buildIndex(bank, core);
  assert.equal(index.chapters.length, 130);
  assert.equal(index.questions.length, 1300);
  assert.equal(index.chapters.filter((chapter) => chapter.courseId === "bts-cejm").length, 12);
  assert.equal(index.chapters.filter((chapter) => chapter.courseId === "bts-ndrc").length, 8);
  assert.equal(index.chapters.filter((chapter) => chapter.courseId === "bts-sam").length, 5);
});

test("Les libellés de chapitre sont dérivés des identifiants, jamais inventés", () => {
  const { search, core, bank } = modules();
  const index = search.buildIndex(bank, core);
  for (const chapter of index.chapters) {
    assert.equal(chapter.label, `Chapitre ${chapter.chapterId.replace("ch", "")}`);
    assert.ok(!("title" in chapter), "Aucun titre de chapitre ne doit être fabriqué");
  }
  assert.equal(search.chapterLabel("ch07"), "Chapitre 07");
  assert.equal(search.chapterLabel("ch12"), "Chapitre 12");
});

test("Une requête de type chapitre place le chapitre avant les questions", () => {
  const { search, core, bank } = modules();
  const index = search.buildIndex(bank, core);
  const results = Array.from(search.rank(index, "chapitre 7", core));
  const chapters = results.filter((result) => result.kind === "chapter");
  assert.equal(results[0].kind, "chapter", "Le chapitre doit précéder les questions");
  const porteurs = Array.from(core.courses).filter((course) => bank[course.id] && bank[course.id].ch07).map((course) => course.id).sort();
  assert.equal(chapters.length, porteurs.length, "Tous les parcours portant un chapitre 7 répondent");
  assert.ok(chapters.every((result) => result.chapterId === "ch07"), "Chapitre 07 uniquement");
  assert.deepEqual([...chapters.map((result) => result.courseId)].sort(), porteurs);
  assert.equal(new Set(chapters.map((result) => result.score)).size, 1);
});

test("Une requête de notion renvoie les questions les plus denses d'abord", () => {
  const { search, core, bank } = modules();
  const index = search.buildIndex(bank, core);
  const results = Array.from(search.rank(index, "PESTEL", core));
  assert.ok(results.length > 1);
  assert.equal(results[0].kind, "chapter", "Le chapitre qui contient la notion passe devant");
  const chapitres = results.filter((r) => r.kind === "chapter");
  assert.equal(results[0].score, Math.max(...chapitres.map((r) => r.score)), "Le chapitre le plus dense passe en tête");
  const questions = results.filter((result) => result.kind === "question");
  assert.ok(questions.length > 0);
  for (let position = 1; position < questions.length; position += 1) {
    assert.ok(questions[position - 1].score >= questions[position].score, "Tri par densité décroissante attendu");
  }
});

test("La recherche ignore les requêtes trop courtes et borne le nombre de résultats", () => {
  const { search, core, bank } = modules();
  const index = search.buildIndex(bank, core);
  assert.deepEqual([...search.rank(index, "", core)], []);
  assert.deepEqual([...search.rank(index, "x", core)], []);
  const broad = Array.from(search.rank(index, "entreprise", core));
  assert.equal(broad.length, 12);
  assert.ok(broad.filter((result) => result.kind === "chapter").length <= 3, "Trois chapitres au plus sur une requête large");
  assert.equal(Array.from(search.rank(index, "entreprise", core, 3)).length, 3);
});

test("Le classement est stable et indépendant de l'ordre d'appel", () => {
  const { search, core, bank } = modules();
  const index = search.buildIndex(bank, core);
  const signature = () => JSON.stringify(Array.from(search.rank(index, "contrat", core))
    .map((result) => `${result.courseId}/${result.chapterId}/${result.questionIndex ?? "-"}`));
  assert.equal(signature(), signature());
});

test("Le regroupement suit l'ordre des parcours et conserve tous les résultats", () => {
  const { search, core, bank } = modules();
  const index = search.buildIndex(bank, core);
  const results = Array.from(search.rank(index, "vente", core));
  const groups = Array.from(search.group(results, core));
  assert.ok(groups.length > 1);
  const order = groups.map((group) => group.course.id);
  const attendu = core.courses.map((course) => course.id).filter((id) => order.includes(id));
  assert.equal(JSON.stringify(order), JSON.stringify(attendu), "Ordre des parcours suit l'ordre des parcours du socle");
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  assert.equal(total, results.length);
  assert.ok(groups.every((group) => group.items.every((item) => item.courseId === group.course.id)));
});

test("Le panneau affiche un compteur par parcours et des boutons indexés", () => {
  const { mounted, input, status, results } = panel();
  input.value = "PESTEL";
  mounted.render("PESTEL");
  assert.match(status.textContent, /\d+ résultat/);
  assert.match(results.innerHTML, /data-result-index="0"/);
  assert.match(results.innerHTML, /class="result-meta"[^>]*>BTS/);
  assert.ok(!results.innerHTML.includes("undefined"), "Aucun libellé manquant dans le rendu");
  mounted.render("");
  assert.match(status.textContent, /au moins deux caractères/);
  assert.equal(results.innerHTML, "");
});

test("Le panneau se pilote au clavier dans les résultats", () => {
  const { mounted, input, results, opened } = panel();
  mounted.render("contrat");
  assert.ok(results.buttons.length > 1);
  input.listeners.keydown({ key: "ArrowDown", preventDefault() {} });
  assert.equal(results.buttons[0].focused, true);
  input.listeners.keydown({ key: "Enter", preventDefault() {} });
  assert.equal(opened.length, 1);
  results.listeners.keydown({ key: "ArrowDown", preventDefault() {} });
  assert.equal(results.buttons[1].focused, true);
  results.listeners.keydown({ key: "ArrowUp", preventDefault() {} });
  assert.equal(results.buttons[0].focused, true);
  results.listeners.keydown({ key: "ArrowUp", preventDefault() {} });
  assert.equal(input.focused, true, "La flèche haut depuis le premier résultat revient à la saisie");
  input.listeners.keydown({ key: "Escape", preventDefault() {} });
  assert.equal(input.value, "");
  assert.equal(results.innerHTML, "");
});

test("L'accueil charge l'index avant le lecteur et le précache", () => {
  const html = read("index.html");
  const searchAt = html.indexOf('src="assets/search-index.js"');
  const homeAt = html.indexOf('src="assets/home-v3.js"');
  assert.ok(searchAt > 0 && homeAt > searchAt, "L'index doit précéder le module d'accueil");
  assert.ok(read("assets/home-v3.js").includes("window.CahiersSearch.mount"));
  assert.ok(read("sw.js").includes('"assets/search-index.js"'));
});
