import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function rows(file) {
  const text = read(`docs/wix/${file}`).trim();
  const lines = [];
  let current = "";
  let quoted = false;
  for (const character of text) {
    if (character === "\"") quoted = !quoted;
    if (character === "\n" && !quoted) {
      lines.push(current);
      current = "";
      continue;
    }
    current += character;
  }
  if (current) lines.push(current);
  return lines.map((line) => {
    const cells = [];
    let value = "";
    let inside = false;
    for (let index = 0; index < line.length; index += 1) {
      const character = line[index];
      if (character === "\"") {
        if (inside && line[index + 1] === "\"") {
          value += "\"";
          index += 1;
          continue;
        }
        inside = !inside;
        continue;
      }
      if (character === "," && !inside) {
        cells.push(value);
        value = "";
        continue;
      }
      value += character;
    }
    cells.push(value);
    return cells;
  });
}

function table(file) {
  const [header, ...body] = rows(file);
  return body.map((cells) => Object.fromEntries(header.map((key, index) => [key, cells[index] ?? ""])));
}

function modules() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js", "assets/site-core.js", "assets/chapter-titles.js"]) {
    vm.runInContext(read(file), sandbox, { filename: path.basename(file) });
  }
  return { core: sandbox.window.CahiersCore, bank: sandbox.window.QUIZ_BANK, titles: sandbox.window.CahiersChapterTitles };
}

test("Le kit Wix est à jour avec ses sources", () => {
  const result = spawnSync(process.execPath, ["scripts/build-wix-kit.mjs", "--check"], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
});

test("Le plan SEO couvre les douze pages et respecte les longueurs", () => {
  const seo = table("seo.csv");
  assert.equal(seo.length, 12);
  assert.deepEqual(
    seo.map((row) => row.fichier).sort(),
    ["1stmg-droit.html", "1stmg-eco.html", "1stmg-mgmt.html", "bts-cejm.html", "bts-ndrc.html", "bts-sam.html", "index.html", "mentions-legales.html", "offline.html", "sup-luxe.html", "sup-strategie.html", "tableau-de-bord.html"]
  );
  for (const row of seo) {
    assert.equal(Number(row.longueur_titre), row.titre.length, `Longueur de titre incohérente : ${row.fichier}`);
    assert.equal(Number(row.longueur_description), row.description.length);
    assert.ok(row.titre.length <= 65, `Titre trop long : ${row.fichier}`);
    assert.ok(row.description.length <= 160, `Description trop longue : ${row.fichier}`);
    assert.ok(row.canonical.startsWith("https://www.cahiers-simonnot.fr/"), `Canonical hors domaine retenu : ${row.fichier}`);
    assert.ok(!row.canonical.includes("og:url"));
  }
  for (const fiche of seo.filter((row) => ["bts-cejm", "bts-ndrc", "bts-sam", "1stmg-droit", "1stmg-eco", "1stmg-mgmt", "sup-strategie", "sup-luxe"].includes(row.fichier.replace(".html", "")))) {
    assert.ok(fiche.titre.length >= 50, `Titre trop court : ${fiche.fichier}`);
    assert.ok(fiche.description.length >= 150, `Description trop courte : ${fiche.fichier}`);
  }
  const noindex = seo.filter((row) => row.robots.includes("noindex")).map((row) => row.fichier).sort();
  assert.deepEqual(noindex, ["mentions-legales.html", "offline.html", "tableau-de-bord.html"]);
});

test("Les volumes du kit correspondent à la banque de QCM", () => {
  const volumes = table("volumes.csv");
  const { core, bank } = modules();
  assert.equal(volumes.length, core.courses.length);
  let chapitres = 0;
  let questions = 0;
  for (const row of volumes) {
    const source = bank[row.parcours];
    const ids = Object.keys(source);
    const total = ids.reduce((sum, id) => sum + source[id].length, 0);
    assert.equal(Number(row.chapitres), ids.length, `Chapitres de ${row.parcours}`);
    assert.equal(Number(row.questions), total, `Questions de ${row.parcours}`);
    assert.equal(row.libelle_min, "Chapitre 01");
    assert.equal(row.libelle_max, `Chapitre ${String(ids.length).padStart(2, "0")}`);
    chapitres += Number(row.chapitres);
    questions += Number(row.questions);
  }
  assert.equal(chapitres, 130);
  assert.equal(questions, 1300);
});

test("Le modèle CMS ne contient aucune donnée d'élève", () => {
  const collections = table("collections.csv");
  const names = [...new Set(collections.map((row) => row.collection))].sort();
  assert.deepEqual(names, ["chapitres", "parcours", "questions"]);
  const champs = collections.map((row) => row.champ).join(" ");
  for (const interdit of ["eleve", "élève", "progression", "score", "classe", "email", "nom_eleve", "adresse"]) {
    assert.ok(!champs.toLowerCase().includes(interdit), `Champ interdit dans le modèle CMS : ${interdit}`);
  }
  assert.ok(collections.some((row) => row.champ === "index_correct" && row.regle.includes("jamais exposé")));
  assert.ok(collections.some((row) => row.champ === "libelle" && row.regle.includes("aucun titre inventé")));
});

test("Les médias déclarés existent avec leur taille réelle", () => {
  const medias = table("medias.csv");
  assert.ok(medias.length >= 3);
  for (const row of medias) {
    const absolute = path.join(root, row.fichier);
    assert.ok(fs.existsSync(absolute), `Média absent : ${row.fichier}`);
    assert.equal(Number(row.octets), fs.statSync(absolute).size, `Taille incohérente : ${row.fichier}`);
    assert.ok(row.cible_wix.length > 10, `Cible Wix non renseignée : ${row.fichier}`);
  }
});

test("chapitres.csv dérive de la banque et des intitulés sourcés", () => {
  const chapitres = table("chapitres.csv");
  const { core, bank, titles } = modules();
  assert.equal(chapitres.length, 130);
  const parCourse = {};
  for (const row of chapitres) {
    const questions = bank[row.parcours] && bank[row.parcours][row.id_chapitre];
    assert.ok(Array.isArray(questions), `Chapitre absent de la banque : ${row.id_chapitre}`);
    assert.equal(Number(row.nb_questions), questions.length, `Questions de ${row.id_chapitre}`);
    assert.equal(row.id_chapitre, `ch${String(row.numero).padStart(2, "0")}`);
    const source = titles[row.parcours] && titles[row.parcours][row.id_chapitre];
    const libelleAttendu = source
      ? `Chapitre ${String(row.numero).padStart(2, "0")} — ${source}`
      : `Chapitre ${String(row.numero).padStart(2, "0")}`;
    assert.equal(row.libelle, libelleAttendu);
    parCourse[row.parcours] = (parCourse[row.parcours] || 0) + 1;
  }
  assert.deepEqual(parCourse, {
    "bts-cejm": 12, "bts-ndrc": 8, "bts-sam": 5,
    "1stmg-droit": 9, "1stmg-eco": 9, "1stmg-mgmt": 8,
    "sup-strategie": 8, "sup-luxe": 10,
    "ses-seconde": 6, "tstmg-droit": 10, "tstmg-eco": 12,
    "tstmg-msgn": 10, "bts-ndrc-nego": 6, "bts-ndrc-wp": 4, "bts-sp3s": 5, "sup-paid-media": 8
  });
  assert.equal(JSON.stringify(chapitres.map((row) => row.parcours).filter((value, index, all) => all.indexOf(value) === index)), JSON.stringify(core.courses.map((course) => course.id)));
});

test("questions.csv reprend la banque mot pour mot", () => {
  const questions = table("questions.csv");
  const { core, bank } = modules();
  assert.equal(questions.length, 1300);
  const byId = new Map(questions.map((row) => [row.id_question, row]));
  assert.equal(byId.size, 1300, "Identifiants de question uniques attendus");
  const counts = {};
  for (const course of core.courses) {
    const chapters = Object.entries(bank[course.id]).sort(([a], [b]) => a.localeCompare(b));
    for (const [chapterId, list] of chapters) {
      list.forEach((question, index) => {
        const id = `${course.id}-${chapterId}-${String(index + 1).padStart(2, "0")}`;
        const row = byId.get(id);
        assert.ok(row, `Ligne absente : ${id}`);
        assert.equal(row.parcours, course.id);
        assert.equal(row.chapitre, chapterId);
        assert.equal(row.enonce, question.q);
        assert.equal(JSON.stringify([row.option_a, row.option_b, row.option_c, row.option_d]), JSON.stringify(question.options));
        assert.equal(Number(row.index_correct), question.answer);
        assert.ok(Number(row.index_correct) >= 0 && Number(row.index_correct) <= 3, `Index hors bornes : ${id}`);
        assert.equal(row.regle, question.rule);
        counts[course.id] = (counts[course.id] || 0) + 1;
      });
    }
  }
  assert.deepEqual(counts, {
      "bts-cejm": 120, "bts-ndrc": 80, "bts-sam": 50,
      "1stmg-droit": 90, "1stmg-eco": 90, "1stmg-mgmt": 80,
      "sup-strategie": 80, "sup-luxe": 100,
      "ses-seconde": 60, "tstmg-droit": 100, "tstmg-eco": 120,
      "tstmg-msgn": 100, "bts-ndrc-nego": 60, "bts-ndrc-wp": 40, "bts-sp3s": 50, "sup-paid-media": 80
    });
  const header = read("docs/wix/questions.csv").split("\n")[0].toLowerCase();
  for (const interdit of ["eleve", "élève", "progression", "score", "classe", "email", "adresse"]) {
    assert.ok(!header.includes(interdit), `Champ interdit dans questions.csv : ${interdit}`);
  }
});

test("Le plan de pages couvre les sept pages et leurs ancres", () => {
  const plan = read("docs/wix/plan-de-pages.md");
  for (const page of ["index.html", "bts-cejm.html", "tableau-de-bord.html", "mentions-legales.html", "offline.html"]) {
    assert.ok(plan.includes(page), `Page absente du plan : ${page}`);
  }
  for (const ancre of ["#parcours", "#recherche", "#confidentialite"]) {
    assert.ok(plan.includes(ancre), `Ancre absente du plan : ${ancre}`);
  }
  assert.match(plan, /Headless/, "Le plan doit nommer la seule architecture capable de porter les fonctions interactives");
  assert.match(plan, /entre crochets/);
});

test("Le runbook interdit de deviner un endpoint et impose la sécurité", () => {
  const runbook = read("docs/wix/runbook-mcp.md");
  assert.ok(runbook.includes("SearchSiteApiDocs"));
  assert.ok(runbook.includes("ReadFullDocsMethodSchema"));
  assert.ok(!/wixapis\.com\/[a-z0-9-]+\/v\d/.test(runbook), "Aucun endpoint REST ne doit être figé dans le runbook");
  assert.match(runbook, /401/);
  assert.match(runbook, /accord explicite/);
  assert.match(runbook, /16 \/ 130 \/ 1 300/);
  assert.match(runbook, /hasMutations: true/);
});

test("La recette couvre les fonctions du socle", () => {
  const recette = read("docs/wix/recette.md");
  for (const marqueur of ["Thème clair", "Impression A4", "44 pixels", "noindex", "sitemap.xml", "Ctrl"]) {
    assert.ok(recette.includes(marqueur), `Critère de recette absent : ${marqueur}`);
  }
});

test("Le brief de lecture seule interdit toute écriture", () => {
  const brief = read("docs/wix/brief-lecture-seule.md");
  for (const outil of ["ExecuteWixAPI", "CallWixSiteAPI", "GenerateVisitorToken"]) {
    assert.ok(brief.includes(outil), `Outil à proscrire non nommé : ${outil}`);
  }
  assert.match(brief, /Outils interdits/);
  assert.match(brief, /Aucun contenu inventé/);
  assert.match(brief, /VALIDATION\.md/);
  assert.ok(brief.includes("GetBusinessDetails"));
  assert.ok(brief.includes("SearchInSite"));
  assert.ok(!brief.includes("hasMutations: true"), "Le brief de lecture seule ne doit porter aucune mutation");
});

test("Le paquet de collage reprend les textes des pages du dépôt", () => {
  const paquet = read("docs/wix/paquet-collage-manuel.md");
  for (const extrait of ["Réviser avec des repères clairs.", "La progression reste sur votre appareil", "Trouver une notion", "Choisir un chapitre", "Vous êtes hors ligne", "Pierre-Arthur SIMONNOT", "Mon tableau de bord", "Chapitre NN"]) {
    assert.ok(paquet.includes(extrait), `Texte absent du paquet : ${extrait}`);
  }
  assert.ok(paquet.includes("Aucune phrase n'est inventée"));
  assert.ok(paquet.includes("chapitres.csv") && paquet.includes("questions.csv"));
});

test("Le kit ne contient aucun secret", () => {
  const files = ["README.md", "plan-de-pages.md", "runbook-mcp.md", "recette.md", "brief-lecture-seule.md", "seo.csv", "volumes.csv", "collections.csv", "chapitres.csv", "questions.csv", "medias.csv", "etat-des-lieux.md", "preparation-ecriture-cms.md", "sources-titres-chapitres.md", "paquet-collage-manuel.md"];
  for (const file of files) {
    const source = read(`docs/wix/${file}`);
    assert.ok(!/Bearer\s+[A-Za-z0-9._-]{20,}/.test(source), `Jeton apparent dans ${file}`);
    assert.ok(!/\b[A-Fa-f0-9]{32,}\b/.test(source), `Valeur ressemblant à une clé dans ${file}`);
    assert.ok(!source.includes("api_key"), `Clé apparente dans ${file}`);
  }
});

test("La documentation du dépôt mentionne le kit Wix", () => {
  const readme = read("README.md");
  assert.ok(readme.includes("docs/wix/"), "Le README doit pointer vers le kit Wix");
  assert.ok(readme.includes("build-wix-kit.mjs"));
});

test("Le guide de collage CMS suit les données versionnées", () => {
  const guide = read("docs/wix/collage-cms.md");
  const collections = table("collections.csv");
  for (const collection of new Set(collections.map((row) => row.collection))) {
    assert.ok(guide.includes(`| \`${collection}\` |`), `Collection absente du guide : ${collection}`);
  }
  for (const [attendu, mention] of [[16, "parcours` = 16"], [130, "chapitres` = 130"], [1300, "questions` = 1300"]]) {
    assert.ok(guide.includes(mention), `Comptage absent du guide : ${mention}`);
  }
  for (const sansTitre of ["cejm ch05", "cejm ch11", "ndrc ch07", "sam ch04"]) {
    assert.ok(guide.includes(sansTitre), `Chapitre sans intitulé non listé : ${sansTitre}`);
  }
  assert.ok(guide.includes("Lecture : admin seulement"), "La collection questions doit rester en lecture admin");
  assert.ok(guide.includes("aucune collection de progression"), "L'interdit progression doit figurer dans le guide");
  assert.ok(guide.includes("recette.md"), "La publication reste encadrée par la recette");
});
