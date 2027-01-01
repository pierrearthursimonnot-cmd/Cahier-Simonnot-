import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

const BANK_FILES = [
  "assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js",
  "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js"
];

function load() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of [...BANK_FILES, "assets/site-core.js", "assets/chapter-titles.js", "assets/chapter-content.js"]) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  return sandbox.window;
}

test("Le générateur de contenus éditoriaux est à jour (--check)", () => {
  const result = spawnSync(process.execPath, ["scripts/build-chapter-content.mjs", "--check"], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("Les 130 chapitres ont leurs blocs éditoriaux (flashcards, V/F, encadrés, synthèse, matrice)", () => {
  const win = load();
  const content = win.CHAPTER_CONTENT;
  const bank = win.QUIZ_BANK;
  let total = 0;
  for (const [courseId, chapters] of Object.entries(bank)) {
    for (const chapterId of Object.keys(chapters)) {
      const bloc = content[courseId] && content[courseId][chapterId];
      assert.ok(bloc, `Bloc éditorial absent : ${courseId}/${chapterId}`);
      assert.ok(bloc.flashcards.length >= 5 && bloc.flashcards.length <= 8, `Flashcards hors cible (5-8) : ${courseId}/${chapterId}`);
      assert.equal(bloc.vraiFaux.length, 3, `3 Vrai/Faux attendus : ${courseId}/${chapterId}`);
      assert.equal(bloc.encadres.length, 4, `4 encadrés attendus : ${courseId}/${chapterId}`);
      assert.equal(bloc.synthese.length, 5, `Synthèse en 5 points : ${courseId}/${chapterId}`);
      assert.ok(["syllogisme", "aei", "diagnostic", "situation"].includes(bloc.methode.id), `Matrice inconnue : ${bloc.methode.id}`);
      assert.equal(bloc.methode.etapes.length, 4, `4 étapes méthodologiques : ${courseId}/${chapterId}`);
      total += 1;
    }
  }
  assert.equal(total, 130);
});

test("La matrice méthodologique suit la discipline du parcours", () => {
  const win = load();
  const content = win.CHAPTER_CONTENT;
  assert.equal(content["tstmg-droit"].ch01.methode.id, "syllogisme");
  assert.equal(content["ses-seconde"].ch01.methode.id, "aei");
  assert.equal(content["1stmg-mgmt"].ch01.methode.id, "diagnostic");
  assert.equal(content["bts-ndrc-nego"].ch01.methode.id, "situation");
});

test("Le lecteur affiche le sélecteur des 4 temps et charge le contenu généré", () => {
  const home = read("assets/home-v3.js");
  for (const id of ["essentiel", "cours", "methode", "quiz"]) {
    assert.ok(home.includes(`"${id}"`), `Onglet manquant : ${id}`);
  }
  assert.ok(home.includes("CHAPTER_CONTENT"), "Le lecteur consomme assets/chapter-content.js");
  assert.ok(read("index.html").includes("assets/chapter-content.js"), "chapter-content.js chargé par l'accueil");
});

test("La charte §8.2 est appliquée (jetons jour/nuit de la note)", () => {
  const css = read("assets/styles.css");
  for (const token of ["#fafbfd", "#0f172a", "#0b1e3f", "#1d4ed8", "#8a620a", "#ae8112"]) {
    assert.ok(css.includes(token), `Jeton clair absent : ${token}`);
  }
  for (const token of ["#0a101d", "#121c2e", "#e5c158", "#d4af37", "#22324c"]) {
    assert.ok(css.includes(token), `Jeton sombre absent : ${token}`);
  }
});

test("Le câblage média est prêt (façade nocookie vidéo seule) dans l'onglet Essentiel", () => {
  const home = read("assets/home-v3.js");
  assert.ok(home.includes("mountMedia"), "mountMedia présent");
  assert.ok(home.includes("content.media"), "Médias lus depuis le contenu généré (registre hors page)");
  assert.ok(home.includes("YoutubeLite.mount"), "Façade vidéo RGPD montée au clic");
  assert.ok(read("assets/youtube-lite-rgpd.js").includes("youtube-nocookie.com"), "Domaine sans cookie");
  assert.ok(!home.includes("audio"), "Aucun lecteur audio dans le lecteur");
  const index = read("index.html");
  assert.ok(index.includes("assets/youtube-lite-rgpd.js"), "Façade vidéo chargée par l'accueil");
  assert.ok(!index.includes("media-bank.js"), "Le registre média reste hors des pages (donnée embarquée dans chapter-content.js)");
  const generated = read("assets/chapter-content.js");
  assert.ok(generated.includes('"media"'), "Bloc média présent dans le contenu généré");
});

test("Les micro-interactions §8.6 sont sobres et coupées si réduction d'animations", () => {
  const css = read("assets/styles.css");
  assert.ok(css.includes("transition: transform 120ms"), "Retour tactile 120 ms");
  assert.ok(css.includes("prefers-reduced-motion: reduce"), "Respect de la préférence système");
  assert.ok(css.includes(":focus-visible"), "Anneau de focus clavier visible");
});

test("La modale QR de séance est câblée (encodeur local, fragment #sync, adresse courte)", () => {
  const home = read("assets/home-v3.js");
  assert.ok(home.includes("renderQrSeance"), "Génération du QR de séance");
  assert.ok(home.includes("QrLocal.renderSvg"), "Rendu QR local sans réseau");
  assert.ok(home.includes("buildSyncHash"), "Code de synchro via fragment #sync=");
  assert.ok(read("index.html").includes("assets/qr-local.js"), "Encodeur QR chargé");
  assert.ok(read("index.html").includes('id="qr-dialog"'), "Modale QR présente");
  const qr = read("assets/qr-local.js");
  assert.ok(!/https?:\/\//.test(qr.replace('xmlns="http://www.w3.org/2000/svg"', "")), "Encodeur QR sans URL externe");
});

test("L'encodeur QR local produit une matrice valide et refuse les textes trop longs", () => {
  const sandbox = { window: {}, TextEncoder };
  vm.runInContext(read("assets/qr-local.js"), vm.createContext(sandbox), { filename: "qr-local.js" });
  const Q = sandbox.window.QrLocal;
  const { size, version } = Q.encode("HELLO WORLD");
  assert.equal(version, 1);
  assert.equal(size, 21);
  assert.throws(() => Q.encode("x".repeat(200)), /trop long/);
});

test("Aucun résidu audio dans le socle (styles, lecteur, contenu généré)", () => {
  assert.ok(!/audio/i.test(read("assets/styles.css")), "Aucun style audio");
  assert.ok(!/audio/i.test(read("assets/home-v3.js")), "Aucun code audio dans l'accueil");
  assert.ok(!/audioUrl|audioDuration/.test(read("assets/chapter-content.js")), "Aucun champ audio dans le contenu généré");
});

test("Les 81 cours complets du pilote sont embarqués et rendus, par parcours", () => {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["assets/quiz-tstmg.js", "assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js", "assets/chapter-content.js"]) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  const cc = sandbox.window.CHAPTER_CONTENT;
  const attendu = {
    "tstmg-droit": 10, "tstmg-eco": 12,
    "1stmg-droit": 9, "1stmg-eco": 9, "1stmg-mgmt": 8,
    "bts-cejm": 12, "bts-ndrc": 1, "bts-sam": 1, "bts-sp3s": 1,
    "bts-ndrc-nego": 1, "bts-ndrc-wp": 3,
    "sup-luxe": 2, "sup-strategie": 6, "ses-seconde": 6
  };
  let total = 0;
  for (const [course, count] of Object.entries(attendu)) {
    const n = Object.keys(cc[course]).filter((k) => cc[course][k].coursComplet).length;
    assert.equal(n, count, `cours complets attendus pour ${course}`);
    total += n;
  }
  assert.equal(total, 81, "81 cours complets du pilote au total");
  const chapitre = cc["tstmg-droit"].ch01;
  assert.match(chapitre.coursComplet.titre, /formation du contrat/i);
  assert.ok(chapitre.coursComplet.blocs.length >= 20, "cours magistral complet embarqué");
  const types = new Set(chapitre.coursComplet.blocs.map((b) => b.type));
  for (const t of ["h3", "p", "ul", "vigilance", "application", "details"]) {
    assert.ok(types.has(t), `type de bloc manquant : ${t}`);
  }
  for (const [course, count] of [["tstmg-droit", 10], ["tstmg-eco", 12]]) {
    for (let i = 1; i <= count; i++) {
      const entry = cc[course][`ch${String(i).padStart(2, "0")}`].coursComplet;
      assert.ok(entry && entry.blocs.length >= 20, `cours complet insuffisant ${course}.ch${i}`);
    }
  }
  for (const [course, chapters] of Object.entries(attendu)) {
    for (const ch of Object.keys(cc[course])) {
      const entry = cc[course][ch].coursComplet;
      if (entry) assert.ok(entry.blocs.length >= 10, `cours complet insuffisant ${course}.${ch}`);
    }
  }
  const home = read("assets/home-v3.js");
  assert.ok(home.includes("renderCoursBloc"), "rendu des blocs du cours complet câblé");
  assert.ok(home.includes("cours-complet"), "section cours complet rendue dans l'onglet Cours");
  assert.ok(read("assets/styles.css").includes(".cours-table"), "styles du cours complet présents");
});

test("Les sources de cours du pilote restent hors des pages et du précache", () => {
  assert.ok(!read("index.html").includes("course-sources"), "course-sources.js non chargé par les pages");
  assert.ok(!read("sw.js").includes("course-sources"), "course-sources.js hors précache");
  const source = read("assets/course-sources.js");
  assert.ok(!/https?:\/\//i.test(source), "aucune URL externe dans les sources de cours");
});
