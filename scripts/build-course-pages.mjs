#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadSources() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const file of ["assets/quiz-bts.js", "assets/quiz-1stmg.js", "assets/quiz-sup.js", "assets/quiz-ses.js", "assets/quiz-tstmg.js", "assets/quiz-lot2-msgn.js", "assets/quiz-lot2-nego.js", "assets/quiz-lot2-wp.js", "assets/quiz-lot2-sp3s.js", "assets/quiz-lot2-paid.js", "assets/site-core.js", "assets/chapter-titles.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  return { bank: sandbox.window.QUIZ_BANK, core: sandbox.window.CahiersCore, titles: sandbox.window.CahiersChapterTitles || {} };
}

function educationalLevel(courseId) {
  if (["ses-seconde", "tstmg-droit", "tstmg-eco", "tstmg-msgn"].includes(courseId) || courseId.startsWith("1stmg")) return "Lycée";
  if (courseId.startsWith("sup-")) return "Enseignement supérieur";
  return "BTS";
}

function chapterHeading(courseId, chapterId, titles) {
  const label = `Chapitre ${chapterId.replace(/\D/g, "")}`;
  const title = titles[courseId] && titles[courseId][chapterId];
  return typeof title === "string" && title.length > 0 ? `${label} — ${title}` : label;
}

function buildPage(core, course, chapters, titles) {
  const escape = core.escapeHtml;
  const chapterIds = Object.keys(chapters).sort();
  const questionCount = chapterIds.reduce((total, chapterId) => total + chapters[chapterId].length, 0);
  const chapterCount = chapterIds.length;
  const title = `${course.name} : réviser les ${chapterCount} chapitres et ${questionCount} QCM corrigés`;
  const description = course.resume || `${course.name} : ${chapterCount} chapitres et ${questionCount} QCM corrigés avec règle pédagogique. Recherche locale, scores conservés sur l'appareil, sans compte ni traceur. Aucun réseau.`;
  if (title.length < 50 || title.length > 65) {
    throw new Error(`Titre hors cible pour ${course.id}: ${title.length} caractères`);
  }
  if (description.length < 150 || description.length > 160) {
    throw new Error(`Description hors cible pour ${course.id}: ${description.length} caractères`);
  }

  const sections = chapterIds.map((chapterId) => {
    const questions = chapters[chapterId].map((question) => {
      const options = question.options
        .map((option) => `<li>${escape(option)}</li>`)
        .join("");
      return `          <li>${escape(question.q)}\n            <ol class="chapter-options">${options}</ol>\n          </li>`;
    }).join("\n");
    return `      <section class="course-chapter" id="${chapterId}" aria-labelledby="${chapterId}-title">
        <h2 id="${chapterId}-title">${chapterHeading(course.id, chapterId, titles)}</h2>
        <p class="chapter-meta">${chapters[chapterId].length} questions, correction disponible dans le QCM interactif.</p>
        <figure class="chapter-schema">
          <img src="assets/schemas/${escape(course.id)}/${escape(chapterId)}.svg" alt="Schéma de synthèse du chapitre : ${escape(chapterHeading(course.id, chapterId, titles))}" width="800" height="540" loading="lazy">
          <figcaption>Schéma de synthèse original du chapitre, lisible à l'impression.</figcaption>
        </figure>
        <ol class="chapter-questions">
${questions}
        </ol>
      </section>`;
  }).join("\n");

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description,
    inLanguage: "fr",
    isAccessibleForFree: true,
    educationalLevel: educationalLevel(course.id),
    provider: {
      "@type": "Organization",
      name: "Cahiers Simonnot"
    }
  }).replace(/</g, "\\u003c");

  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="color-scheme" content="light dark">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="fr_FR">
  <title>${escape(title)}</title>
  <link rel="stylesheet" href="assets/styles.css">
  <script type="application/ld+json">${structuredData}</script>
</head>
<body>
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="index.html" aria-label="Cahiers Simonnot, retour à l’accueil">
        <span class="brand-text"><strong>Cahiers</strong><span>Simonnot</span></span>
      </a>
      <nav class="main-nav" aria-label="Navigation principale">
        <a href="index.html#parcours">Parcours</a>
        <a href="index.html#recherche">Recherche</a>
        <a href="confidentialite.html">Confidentialité</a>
        <a href="glossaire.html">Glossaire</a>
        <a href="methodologie.html">Méthodologie</a>
      </nav>
    </div>
  </header>

  <main id="contenu" class="page-shell">
    <article class="course-page" aria-labelledby="course-title">
      <p class="eyebrow">Fiche de révision</p>
      <h1 id="course-title">${escape(course.name)}</h1>
      <p class="hero-intro">${chapterCount} chapitres et ${questionCount} questions à choix multiple. Les corrections et les règles pédagogiques restent dans le QCM interactif, pour permettre de s'entraîner sans voir la réponse.</p>
      <p><a class="button button-primary" href="index.html#parcours">S'entraîner avec les QCM corrigés</a></p>
${sections}
    </article>
  </main>

  <footer class="site-footer">
    <div class="page-shell footer-inner">
      <p>Cahiers Simonnot, fiche de révision statique du parcours ${escape(course.name)}.</p>
      <p><a href="mentions-legales.html">Mentions légales &amp; Confidentialité</a> · <a href="accessibilite.html">Accessibilité</a> · <a href="plan-du-site.html">Plan du site</a></p>
      <p>Aucun script, aucune requête tierce, progression conservée sur l'appareil.</p>
    </div>
  </footer>
</body>
</html>
`;
}

function validateTitles(bank, core, titles) {
  const courseIds = new Set(core.courses.map((course) => course.id));
  for (const [courseId, chapters] of Object.entries(titles)) {
    if (!courseIds.has(courseId)) {
      throw new Error(`Titres déclarés pour un parcours inconnu : ${courseId}`);
    }
    for (const [chapterId, title] of Object.entries(chapters)) {
      if (!Array.isArray(bank[courseId][chapterId])) {
        throw new Error(`Titre déclaré pour un chapitre absent de la banque : ${courseId}.${chapterId}`);
      }
      if (typeof title !== "string" || title.trim().length === 0) {
        throw new Error(`Titre vide pour ${courseId}.${chapterId}`);
      }
    }
  }
}

function main() {
  const check = process.argv.includes("--check");
  const { bank, core, titles } = loadSources();
  validateTitles(bank, core, titles);
  const outputs = core.courses.map((course) => {
    const chapters = bank[course.id];
    if (!chapters || typeof chapters !== "object") {
      throw new Error(`Banque absente pour ${course.id}`);
    }
    return { file: `${course.id}.html`, content: buildPage(core, course, chapters, titles) };
  });

  const drifted = [];
  for (const output of outputs) {
    const target = path.join(root, output.file);
    if (check) {
      const existing = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
      if (existing !== output.content) drifted.push(output.file);
    } else {
      fs.writeFileSync(target, output.content, "utf8");
    }
  }

  if (check) {
    if (drifted.length) {
      console.error(`Pages désynchronisées : ${drifted.join(", ")}. Lancez node scripts/build-course-pages.mjs.`);
      process.exitCode = 1;
      return;
    }
    console.log(`Pages de cours à jour : ${outputs.map((output) => output.file).join(", ")}.`);
    return;
  }
  console.log(`Pages de cours générées : ${outputs.map((output) => output.file).join(", ")}.`);
}

main();
