import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function load() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js", "assets/site-core.js", "assets/chapter-titles.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  return {
    bank: sandbox.window.QUIZ_BANK,
    core: sandbox.window.CahiersCore,
    titles: sandbox.window.CahiersChapterTitles
  };
}

function traceabilityRows() {
  const text = fs.readFileSync(path.join(root, "docs/wix/titres-chapitres.md"), "utf8");
  const rows = [];
  for (const line of text.split("\n")) {
    if (!/^\| (bts-[\w-]+|ses-seconde|tstmg-[\w-]+|sup-[\w-]+) /.test(line)) continue;
    const cells = line.split("|").map((cell) => cell.trim()).filter((cell, index, all) => !(index === 0 && cell === "") && !(index === all.length - 1 && cell === ""));
    if (cells.length !== 4 || cells[0] === "Chapitre banque") continue;
    rows.push({ chapter: cells[0], decision: cells[1], referentiel: cells[2], segment: cells[3] });
  }
  return rows;
}

test("Chaque titre déclaré correspond à un chapitre réel de la banque", () => {
  const { bank, core, titles } = load();
  const courseIds = new Set(core.courses.map((course) => course.id));
  for (const [courseId, chapters] of Object.entries(titles)) {
    assert.ok(courseIds.has(courseId), `Parcours inconnu : ${courseId}`);
    for (const [chapterId, title] of Object.entries(chapters)) {
      assert.ok(Array.isArray(bank[courseId][chapterId]), `Chapitre absent de la banque : ${courseId}.${chapterId}`);
      assert.equal(typeof title, "string");
      assert.ok(title.trim().length > 0, `Titre vide : ${courseId}.${chapterId}`);
    }
  }
});

test("Chaque titre appliqué est un segment verbatim de l'intitulé référentiel cité", () => {
  const { bank, titles } = load();
  const rows = traceabilityRows();
  assert.equal(rows.length, 86, "La table de traçabilité doit couvrir les 86 chapitres");
  let applied = 0;
  for (const row of rows) {
    const [courseId, chapterId] = row.chapter.split(" ");
    const title = titles[courseId] && titles[courseId][chapterId];
    if (row.decision === "Titre appliqué") {
      applied += 1;
      assert.ok(title, `Titre appliqué absent des données : ${row.chapter}`);
      assert.equal(title.toLowerCase(), row.segment.toLowerCase(), `Titre ≠ segment cité : ${row.chapter}`);
      assert.ok(
        row.referentiel.toLowerCase().includes(row.segment.toLowerCase()),
        `Segment absent de l'intitulé référentiel : ${row.chapter}`
      );
    } else {
      assert.equal(row.decision, "Sans titre", `Décision inconnue : ${row.decision}`);
      assert.equal(title, undefined, `Titre appliqué malgré un refus documenté : ${row.chapter}`);
    }
    assert.ok(Array.isArray(bank[courseId][chapterId]), `Chapitre de traçabilité absent de la banque : ${row.chapter}`);
  }
  assert.equal(applied, 82, "Le nombre de titres appliqués doit rester celui arbitré");
});

test("Les quatre chapitres sans titre fidèle restent sans titre", () => {
  const { titles } = load();
  for (const [courseId, chapterId] of [["bts-cejm", "ch05"], ["bts-cejm", "ch11"], ["bts-ndrc", "ch07"], ["bts-sam", "ch04"]]) {
    assert.equal(titles[courseId][chapterId], undefined, `Titre inattendu : ${courseId}.${chapterId}`);
  }
});

test("Le référentiel source versionné couvre les 86 intitulés et porte les segments appliqués", () => {
  const text = fs.readFileSync(path.join(root, "docs/wix/referentiel-editorial-source.md"), "utf8");
  const sections = {};
  let current = null;
  for (const line of text.split("\n")) {
    const header = line.match(/^## (CEJM|NDRC|SAM|SES-Seconde|Tle-Droit|Tle-Eco|Tle-MSGN|NDRC-E4|NDRC-E5B|SP3S|Sup-Paid-Media)$/);
    if (header) {
      current = { CEJM: "cejm", NDRC: "ndrc", SAM: "sam", "SES-Seconde": "ses-seconde", "Tle-Droit": "tstmg-droit", "Tle-Eco": "tstmg-eco", "Tle-MSGN": "tstmg-msgn", "NDRC-E4": "ndrc-nego", "NDRC-E5B": "ndrc-wp", "SP3S": "sp3s", "Sup-Paid-Media": "sup-paid-media" }[header[1]];
      sections[current] = []; continue;
    }
    const entry = line.match(/^- (?:Chapitre|Module) \d+ \((ch\d\d)\) — (.+)$/);
    if (entry) sections[current].push({ chapterId: entry[1], intitule: entry[2] });
  }
  assert.deepEqual(
    Object.fromEntries(Object.entries(sections).map(([key, list]) => [key, list.length])),
    { cejm: 12, ndrc: 8, sam: 5, "ses-seconde": 6, "tstmg-droit": 10, "tstmg-eco": 12, "tstmg-msgn": 10, "ndrc-nego": 6, "ndrc-wp": 4, sp3s: 5, "sup-paid-media": 8 }
  );
  const { titles } = load();
  for (const [courseId, chapters] of Object.entries(titles)) {
    const section = sections[courseId.replace(/^bts-/, "")];
    assert.ok(section, `Section absente du référentiel versionné : ${courseId}`);
    for (const [chapterId, title] of Object.entries(chapters)) {
      const row = traceabilityRows().find((item) => item.chapter === `${courseId} ${chapterId}`);
      const cited = row && row.decision === "Titre appliqué" ? row.referentiel : null;
      assert.ok(cited, `Ligne de traçabilité appliquée attendue : ${courseId}.${chapterId}`);
      assert.ok(
        section.some((entry) => entry.intitule.toLowerCase() === cited.toLowerCase()),
        `Intitulé cité absent du référentiel versionné : ${courseId}.${chapterId}`
      );
      assert.ok(
        cited.toLowerCase().includes(title.toLowerCase()),
        `Titre absent de l'intitulé source versionné : ${courseId}.${chapterId}`
      );
    }
  }
});

test("Les fiches générées portent les intitulés sourcés", () => {
  const { core, titles } = load();
  for (const course of core.courses) {
    const html = fs.readFileSync(path.join(root, `${course.id}.html`), "utf8");
    const chapters = Object.keys(titles[course.id] || {});
    if (chapters.length === 0) {
      assert.ok(html.includes("Chapitre 01"), `${course.id} doit afficher ses chapitres`);
      continue;
    }
    for (const chapterId of chapters) {
      const numero = chapterId.replace(/\D/g, "");
      const expected = `Chapitre ${numero} — ${titles[course.id][chapterId]}`;
      assert.ok(html.includes(`>${expected}<`), `Intitulé absent de ${course.id}.html : ${expected}`);
    }
  }
  const cejm = fs.readFileSync(path.join(root, "bts-cejm.html"), "utf8");
  assert.ok(cejm.includes('>Chapitre 05<'), "Le chapitre sans titre doit rester « Chapitre 05 »");
  assert.ok(!cejm.includes("Chapitre 05 —"), "Le chapitre sans titre ne doit pas porter d'intitulé");
});
