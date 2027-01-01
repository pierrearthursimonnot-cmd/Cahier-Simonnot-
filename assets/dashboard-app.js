"use strict";

const DASHBOARD_MASTERY = 8;
const DASHBOARD_CATCHUP = 7;

function dashboardPassport() {
  return typeof window !== "undefined" && window.StudentPassport ? window.StudentPassport : null;
}

function dashboardEscape(value) {
  const core = typeof window !== "undefined" ? window.CahiersCore : null;
  if (core && typeof core.escapeHtml === "function") return core.escapeHtml(value);
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);
}

function dashboardCourses() {
  const core = typeof window !== "undefined" ? window.CahiersCore : null;
  if (core && Array.isArray(core.courses)) return core.courses;
  return [];
}

function dashboardChapterLabel(chapterId) {
  return `Chapitre ${String(Number(String(chapterId).replace(/\D/g, "")) || 0).padStart(2, "0")}`;
}

function dashboardRound(value) {
  return value === null ? null : Math.round(value * 10) / 10;
}

function dashboardAnalyze(scores, bank = null, courses = dashboardCourses()) {
  const passport = dashboardPassport();
  const clean = passport ? passport.readScores(scores) : {};
  const list = [];
  const totals = {
    chapters: 0,
    completed: 0,
    mastered: 0,
    average: null,
    best: 0,
    catchUp: 0,
    toReview: 0,
    remaining: 0
  };
  const allScores = [];
  for (const course of courses) {
    const recorded = clean[course.id] || {};
    const known = bank && bank[course.id] && typeof bank[course.id] === "object"
      ? Object.keys(bank[course.id]).sort()
      : Object.keys(recorded).sort();
    const scored = Object.keys(recorded).sort();
    const values = Object.values(recorded);
    const catchUp = scored
      .filter((chapterId) => recorded[chapterId] < DASHBOARD_CATCHUP)
      .map((chapterId) => ({ chapterId, score: recorded[chapterId] }));
    const toReview = scored.filter((chapterId) => recorded[chapterId] < DASHBOARD_MASTERY);
    const average = values.length
      ? dashboardRound(values.reduce((total, score) => total + score, 0) / values.length)
      : null;
    list.push({
      id: course.id,
      name: course.name,
      short: course.short || course.name,
      chaptersKnown: known.length,
      completed: scored.length,
      mastered: values.filter((score) => score >= DASHBOARD_MASTERY).length,
      average,
      best: values.length ? Math.max(...values) : 0,
      catchUp,
      toReview,
      remaining: Math.max(0, known.length - scored.length),
      scores: recorded
    });
    totals.chapters += known.length;
    totals.completed += scored.length;
    totals.mastered += values.filter((score) => score >= DASHBOARD_MASTERY).length;
    totals.catchUp += catchUp.length;
    totals.toReview += toReview.length;
    totals.remaining += Math.max(0, known.length - scored.length);
    allScores.push(...values);
  }
  totals.average = allScores.length
    ? dashboardRound(allScores.reduce((total, score) => total + score, 0) / allScores.length)
    : null;
  totals.best = allScores.length ? Math.max(...allScores) : 0;
  return { courses: list, totals };
}

function dashboardRenderKpis(analysis) {
  const totals = analysis.totals;
  const average = totals.average === null ? "N/A" : `${totals.average}/10`;
  const percent = totals.chapters ? Math.round((totals.completed / totals.chapters) * 100) : 0;
  return `<div class="progress-stat"><strong>${totals.completed}/${totals.chapters}</strong><span>chapitres terminés, ${percent} % du parcours</span></div>
    <div class="progress-stat"><strong>${average}</strong><span>moyenne générale</span></div>
    <div class="progress-stat"><strong>${totals.mastered}</strong><span>chapitres maîtrisés, seuil ${DASHBOARD_MASTERY}/10</span></div>
    <div class="progress-stat"><strong>${totals.catchUp}</strong><span>chapitres sous ${DASHBOARD_CATCHUP}/10</span></div>`;
}

function dashboardRenderCourses(analysis) {
  if (!analysis.courses.length) {
    return `<p class="empty-state">Aucun parcours disponible dans la banque locale.</p>`;
  }
  return analysis.courses.map((course) => {
    const percent = course.chaptersKnown
      ? Math.round((course.completed / course.chaptersKnown) * 100)
      : 0;
    const average = course.average === null ? "N/A" : `${course.average}/10`;
    const review = course.catchUp.length
      ? `<ul class="progress-list">${course.catchUp.map((entry) => `<li><span>${dashboardChapterLabel(entry.chapterId)}</span><strong>${entry.score}/10</strong></li>`).join("")}</ul>`
      : `<p class="empty-state">Aucun chapitre sous ${DASHBOARD_CATCHUP}/10 pour ce parcours.</p>`;
    return `<article class="dashboard-course" data-course="${dashboardEscape(course.id)}">
      <header class="dashboard-course-header">
        <h3>${dashboardEscape(course.name)}</h3>
        <span class="course-badge">${dashboardEscape(course.short)}</span>
      </header>
      <p class="course-description">${course.completed} chapitres sur ${course.chaptersKnown}, moyenne ${average}, meilleur score ${course.best}/10, ${course.mastered} maîtrisé${course.mastered > 1 ? "s" : ""}, ${course.remaining} restant${course.remaining > 1 ? "s" : ""}.</p>
      <progress max="100" value="${percent}" aria-label="Avancement de ${dashboardEscape(course.name)}"></progress>
      <h4>À rattraper, sous ${DASHBOARD_CATCHUP}/10</h4>
      ${review}
      <p><a class="button button-secondary" href="index.html#parcours">Travailler ce parcours</a></p>
    </article>`;
  }).join("");
}

function dashboardRenderCatchUp(analysis) {
  const entries = analysis.courses.flatMap((course) => course.catchUp.map((entry) => ({ course, entry })));
  entries.sort((left, right) => left.entry.score - right.entry.score);
  if (!entries.length) {
    return `<p class="empty-state">Rien à rattraper : aucun chapitre enregistré sous ${DASHBOARD_CATCHUP}/10.</p>`;
  }
  return `<ol class="progress-list">${entries.map(({ course, entry }) => `<li><span>${dashboardEscape(course.name)}, ${dashboardChapterLabel(entry.chapterId)}</span><strong>${entry.score}/10</strong></li>`).join("")}</ol>`;
}

function dashboardRenderCodes(scores) {
  const passport = dashboardPassport();
  if (!passport) return { code: "", hash: "" };
  const code = passport.encode(scores);
  return { code, hash: code ? passport.buildSyncHash(code) : "" };
}

function dashboardRender(scores, bank, elements) {
  const analysis = dashboardAnalyze(scores, bank, dashboardCourses());
  const codes = dashboardRenderCodes(scores);
  if (elements.kpis) elements.kpis.innerHTML = dashboardRenderKpis(analysis);
  if (elements.courses) elements.courses.innerHTML = dashboardRenderCourses(analysis);
  if (elements.catchUp) elements.catchUp.innerHTML = dashboardRenderCatchUp(analysis);
  if (elements.code) {
    elements.code.textContent = codes.code
      ? `${codes.code} (${codes.code.length} caractères, partageable sans serveur)`
      : "Aucun code : enregistrez au moins un score pour obtenir un code de progression.";
  }
  return { analysis, codes };
}

function dashboardCollect(root) {
  return {
    root,
    kpis: document.getElementById("dashboard-kpis"),
    courses: document.getElementById("dashboard-courses"),
    catchUp: document.getElementById("dashboard-catchup"),
    code: document.getElementById("dashboard-code"),
    status: document.getElementById("dashboard-status"),
    sync: document.getElementById("dashboard-sync"),
    copy: document.getElementById("dashboard-copy"),
    link: document.getElementById("dashboard-link"),
    exportButton: document.getElementById("dashboard-export"),
    importInput: document.getElementById("dashboard-import"),
    clearButton: document.getElementById("dashboard-clear")
  };
}

function dashboardInit() {
  const root = document.getElementById("dashboard-root");
  if (!root || typeof document === "undefined") return;
  const passport = dashboardPassport();
  const core = typeof window !== "undefined" ? window.CahiersCore : null;
  if (!passport) {
    root.textContent = "Le module de passeport n’a pas pu être chargé.";
    return;
  }
  const bank = typeof window !== "undefined" && window.QUIZ_BANK ? window.QUIZ_BANK : null;
  const elements = dashboardCollect(root);
  let state = passport.loadScores();

  function say(message) {
    if (elements.status) elements.status.textContent = message;
  }

  function refresh() {
    dashboardRender(state.scores, bank, elements);
    if (elements.clearButton) {
      elements.clearButton.disabled = !Object.keys(state.scores).length;
    }
  }

  async function persistQuota() {
    try {
      if (navigator.storage && typeof navigator.storage.persist === "function") {
        await navigator.storage.persist();
      }
    } catch (error) {
      return false;
    }
    return true;
  }

  async function commit(scores, message) {
    state.scores = scores;
    await persistQuota();
    if (!passport.saveScores(null, state.key, state.scores)) {
      say("Le stockage local est indisponible. Utilisez le code de progression pour conserver vos scores.");
      return false;
    }
    refresh();
    say(message);
    return true;
  }

  function offerSync() {
    const code = passport.parseSyncHash(window.location.hash);
    if (!code || !elements.sync) return;
    const decoded = passport.decode(code);
    if (!decoded.ok) {
      elements.sync.innerHTML = `<p class="prototype-note">Le code du lien est illisible (${dashboardEscape(decoded.error)}).</p>`;
      return;
    }
    elements.sync.innerHTML = `<div class="privacy-panel"><div><p class="eyebrow eyebrow-dark">Lien de synchronisation</p>
      <h2>Synchroniser la progression reçue</h2>
      <p>Le lien contient un code de ${code.length} caractères. Aucun envoi réseau n’a eu lieu : le code est lu dans le fragment de l’URL.</p></div>
      <button class="button button-primary" id="dashboard-sync-apply" type="button">Fusionner ce code</button></div>`;
    const apply = document.getElementById("dashboard-sync-apply");
    if (apply) {
      apply.addEventListener("click", () => {
        commit(passport.merge(state.scores, decoded.scores), "Code fusionné, meilleurs scores conservés.");
        elements.sync.innerHTML = "";
      });
    }
  }

  if (elements.copy) {
    elements.copy.addEventListener("click", async () => {
      const code = passport.encode(state.scores);
      if (!code) {
        say("Aucun code à copier pour le moment.");
        return;
      }
      try {
        await navigator.clipboard.writeText(code);
        say("Code copié.");
      } catch (error) {
        say(`Copie refusée par le navigateur. Code : ${code}`);
      }
    });
  }

  if (elements.link) {
    elements.link.addEventListener("click", async () => {
      const code = passport.encode(state.scores);
      if (!code) {
        say("Aucun lien à copier pour le moment.");
        return;
      }
      const link = `${window.location.origin}${window.location.pathname}${passport.buildSyncHash(code)}`;
      try {
        await navigator.clipboard.writeText(link);
        say("Lien de synchronisation copié, sans envoi réseau.");
      } catch (error) {
        say(`Copie refusée par le navigateur. Lien : ${link}`);
      }
    });
  }

  if (elements.exportButton) {
    elements.exportButton.addEventListener("click", () => {
      if (!Object.keys(state.scores).length) {
        say("Rien à exporter : aucun score enregistré.");
        return;
      }
      const payload = passport.exportPayload(state.scores);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `cahiers-passport-${new Date().toISOString().slice(0, 10)}.cahier`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      say("Fichier .cahier exporté, code et scores inclus.");
    });
  }

  if (elements.importInput) {
    elements.importInput.addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const incoming = passport.importPayload(parsed);
        if (!incoming) throw new Error("Format invalide");
        await commit(passport.merge(state.scores, incoming), "Import terminé, meilleurs scores conservés.");
      } catch (error) {
        say("Fichier illisible : utilisez un export .cahier avec code ou scores.");
      } finally {
        event.target.value = "";
      }
    });
  }

  if (elements.clearButton) {
    elements.clearButton.addEventListener("click", () => {
      if (!Object.keys(state.scores).length) return;
      if (!window.confirm("Effacer tous les scores enregistrés sur cet appareil ?")) return;
      passport.clearScores(null);
      state = { key: passport.storageKeys[0], scores: {} };
      refresh();
      say("Traces locales effacées.");
    });
  }

  refresh();
  offerSync();
  if (core && core.progressEvent) {
    window.addEventListener(core.progressEvent, () => {
      state = passport.loadScores();
      refresh();
    });
  }
}

if (typeof window !== "undefined") {
  window.CahiersDashboard = Object.freeze({
    masteryThreshold: DASHBOARD_MASTERY,
    catchUpThreshold: DASHBOARD_CATCHUP,
    analyze: dashboardAnalyze,
    render: dashboardRender,
    renderKpis: dashboardRenderKpis,
    renderCourses: dashboardRenderCourses,
    renderCatchUp: dashboardRenderCatchUp,
    chapterLabel: dashboardChapterLabel
  });
  window.addEventListener("DOMContentLoaded", dashboardInit);
}
