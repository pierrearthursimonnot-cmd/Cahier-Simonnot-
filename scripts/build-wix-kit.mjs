#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const kit = path.join(root, "docs/wix");

const PAGES = [
  "index.html",
  "bts-cejm.html",
  "bts-ndrc.html",
  "bts-sam.html",
  "1stmg-droit.html",
  "1stmg-eco.html",
  "1stmg-mgmt.html",
  "sup-strategie.html",
  "sup-luxe.html",
  "tableau-de-bord.html",
  "mentions-legales.html",
  "offline.html"
];

const MEDIAS = [
  ["assets/icon.svg", "Icône du site et de l'application installable", "Identité du site, favicon et icône PWA"],
  ["assets/icons-sprite.svg", "Sprite de 12 icônes d'interface", "Icônes des sections, si le thème Wix ne les fournit pas"],
  ["manifest.webmanifest", "Manifeste d'installation", "Réglages PWA du site Wix, si l'offre les expose"]
];

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": "\"", "&#039;": "'", "&apos;": "'" };

function decode(value) {
  return value.replace(/&(amp|lt|gt|quot|apos|#039);/g, (match) => ENTITIES[match] || match);
}

function attribute(html, pattern) {
  const match = html.match(pattern);
  return match ? decode(match[1]).trim() : "";
}

function readPage(file) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  return {
    fichier: file,
    chemin: file === "index.html" ? "/" : `/${file}`,
    titre: attribute(html, /<title>([\s\S]*?)<\/title>/),
    description: attribute(html, /<meta name="description" content="([^"]*)"/),
    robots: attribute(html, /<meta name="robots" content="([^"]*)"/) || "index, follow",
    ogLocale: attribute(html, /property="og:locale" content="([^"]*)"/),
    ogType: attribute(html, /property="og:type" content="([^"]*)"/)
  };
}

function loadBank() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js", "assets/site-core.js", "assets/chapter-titles.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  return {
    bank: sandbox.window.QUIZ_BANK,
    core: sandbox.window.CahiersCore,
    titles: sandbox.window.CahiersChapterTitles || {}
  };
}

function chapterLibelle(titles, courseId, chapterId) {
  const label = `Chapitre ${String(Number(chapterId.replace(/\D/g, ""))).padStart(2, "0")}`;
  const title = titles[courseId] && titles[courseId][chapterId];
  return typeof title === "string" && title.length > 0 ? `${label} — ${title}` : label;
}

function csv(rows) {
  return rows
    .map((row) => row.map((cell) => {
      const value = String(cell ?? "");
      return /[",\n]/.test(value) ? `"${value.replace(/"/g, "\"\"")}"` : value;
    }).join(","))
    .join("\n") + "\n";
}

function seoRows() {
  const rows = [["fichier", "chemin", "titre", "longueur_titre", "description", "longueur_description", "robots", "og_type", "og_locale", "canonical"]];
  for (const page of PAGES.map(readPage)) {
    rows.push([
      page.fichier,
      page.chemin,
      page.titre,
      page.titre.length,
      page.description,
      page.description.length,
      page.robots,
      page.ogType,
      page.ogLocale,
      "https://www.cahiers-simonnot.fr/" + (page.chemin === "/" ? "" : page.chemin.slice(1))
    ]);
  }
  return rows;
}

function volumeRows(core, bank) {
  const rows = [["parcours", "nom", "code_court", "ordre", "chapitres", "questions", "libelle_min", "libelle_max"]];
  core.courses.forEach((course, position) => {
    const chapters = bank[course.id] || {};
    const ids = Object.keys(chapters).filter((id) => Array.isArray(chapters[id])).sort();
    const questions = ids.reduce((total, id) => total + chapters[id].length, 0);
    const labels = ids.map((id) => `Chapitre ${id.replace(/\D/g, "")}`);
    rows.push([course.id, course.name, course.short, position + 1, ids.length, questions, labels[0], labels[labels.length - 1]]);
  });
  return rows;
}

function collectionRows() {
  const rows = [["collection", "champ", "type", "obligatoire", "regle"]];
  const add = (collection, fields) => {
    for (const field of fields) rows.push([collection, field[0], field[1], field[2], field[3]]);
  };

  add("parcours", [
    ["id_parcours", "Texte", "oui", "Identifiant stable : bts-cejm, bts-ndrc, bts-sam, 1stmg-droit, 1stmg-eco, 1stmg-mgmt, sup-strategie, sup-luxe"],
    ["nom", "Texte", "oui", "Nom affiché du parcours, repris de site-core.js"],
    ["code_court", "Texte", "oui", "Badge de trois à quatre lettres"],
    ["ordre", "Nombre", "oui", "Ordre d'affichage, 1 à 3"],
    ["nb_chapitres", "Nombre", "oui", "Dérivé de la banque, jamais saisi à la main"],
    ["nb_questions", "Nombre", "oui", "Dérivé de la banque, jamais saisi à la main"]
  ]);

  add("chapitres", [
    ["id_chapitre", "Texte", "oui", "ch01 à chNN, clé du contrat de progression"],
    ["parcours", "Référence parcours", "oui", "Parcours parent"],
    ["numero", "Nombre", "oui", "Extrait de id_chapitre"],
    ["libelle", "Texte", "oui", "Chapitre NN, dérivé de l'identifiant, complété de l'intitulé sourcé de docs/wix/titres-chapitres.md quand il existe, aucun titre inventé"],
    ["nb_questions", "Nombre", "oui", "Dérivé de la banque"]
  ]);

  add("questions", [
    ["id_question", "Texte", "oui", "parcours-chapitre-index, par exemple bts-cejm-ch01-01"],
    ["parcours", "Référence parcours", "oui", "Parcours parent"],
    ["chapitre", "Référence chapitres", "oui", "Chapitre parent"],
    ["enonce", "Texte", "oui", "Énoncé repris mot pour mot des banques quiz-bts.js, quiz-1stmg.js, quiz-sup.js, quiz-ses.js, quiz-tstmg.js et les cinq banques quiz-lot2-*.js"],
    ["option_a", "Texte", "oui", "Première proposition"],
    ["option_b", "Texte", "oui", "Deuxième proposition"],
    ["option_c", "Texte", "oui", "Troisième proposition"],
    ["option_d", "Texte", "oui", "Quatrième proposition"],
    ["index_correct", "Nombre", "oui", "0 à 3, jamais exposé au visiteur"],
    ["regle", "Texte", "oui", "Règle pédagogique, révélée seulement après réponse"]
  ]);

  return rows;
}

function chapterRows(core, bank, titles) {
  const rows = [["id_chapitre", "parcours", "numero", "libelle", "nb_questions"]];
  for (const course of core.courses) {
    const chapters = bank[course.id] || {};
    const ids = Object.keys(chapters).filter((id) => Array.isArray(chapters[id])).sort();
    for (const id of ids) {
      const numero = Number(id.replace(/\D/g, ""));
      rows.push([id, course.id, numero, chapterLibelle(titles, course.id, id), chapters[id].length]);
    }
  }
  return rows;
}

function questionRows(core, bank) {
  const rows = [["id_question", "parcours", "chapitre", "enonce", "option_a", "option_b", "option_c", "option_d", "index_correct", "regle"]];
  for (const course of core.courses) {
    const chapters = bank[course.id] || {};
    const ids = Object.keys(chapters).filter((id) => Array.isArray(chapters[id])).sort();
    for (const id of ids) {
      chapters[id].forEach((question, position) => {
        rows.push([
          `${course.id}-${id}-${String(position + 1).padStart(2, "0")}`,
          course.id,
          id,
          question.q,
          question.options[0],
          question.options[1],
          question.options[2],
          question.options[3],
          question.answer,
          question.rule
        ]);
      });
    }
  }
  return rows;
}

function mediaRows() {
  const rows = [["fichier", "octets", "role", "cible_wix"]];
  for (const [file, role, target] of MEDIAS) {
    const absolute = path.join(root, file);
    const size = fs.existsSync(absolute) ? fs.statSync(absolute).size : "";
    rows.push([file, size, role, target]);
  }
  return rows;
}

function outputs() {
  const { bank, core, titles } = loadBank();
  return new Map([
    ["seo.csv", csv(seoRows())],
    ["volumes.csv", csv(volumeRows(core, bank))],
    ["collections.csv", csv(collectionRows())],
    ["chapitres.csv", csv(chapterRows(core, bank, titles))],
    ["questions.csv", csv(questionRows(core, bank))],
    ["medias.csv", csv(mediaRows())]
  ]);
}

function main() {
  const check = process.argv.includes("--check");
  const files = outputs();
  const drifted = [];
  fs.mkdirSync(kit, { recursive: true });
  for (const [name, content] of files) {
    const target = path.join(kit, name);
    if (check) {
      const existing = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
      if (existing !== content) drifted.push(name);
      continue;
    }
    fs.writeFileSync(target, content, "utf8");
  }
  if (check) {
    if (drifted.length) {
      console.error(`Kit Wix désynchronisé : ${drifted.join(", ")}. Lancez node scripts/build-wix-kit.mjs.`);
      process.exitCode = 1;
      return;
    }
    console.log(`Kit Wix à jour : ${[...files.keys()].join(", ")}.`);
    return;
  }
  console.log(`Kit Wix généré dans docs/wix : ${[...files.keys()].join(", ")}.`);
}

main();
