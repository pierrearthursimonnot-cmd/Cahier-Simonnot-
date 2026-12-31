"use strict";

window.addEventListener("DOMContentLoaded", () => {
  const core = window.CahiersCore;
  const bank = window.QUIZ_BANK || {};
  const storageKey = core ? core.storageKey : "portail_acad_progress_v2";
  const elements = {
    courseList: document.getElementById("course-list"),
    searchInput: document.getElementById("search-input"),
    searchStatus: document.getElementById("search-status"),
    searchResults: document.getElementById("search-results"),
    searchShortcut: document.getElementById("search-shortcut"),
    readerDialog: document.getElementById("reader-dialog"),
    readerCourse: document.getElementById("reader-course"),
    readerTitle: document.getElementById("reader-title"),
    readerContent: document.getElementById("reader-content"),
    readerClose: document.getElementById("reader-close"),
    progressDialog: document.getElementById("progress-dialog"),
    progressContent: document.getElementById("progress-content"),
    progressOpen: document.getElementById("progress-open"),
    privacyProgress: document.getElementById("privacy-progress"),
    progressClose: document.getElementById("progress-close"),
    progressExport: document.getElementById("progress-export"),
    progressImport: document.getElementById("progress-import"),
    progressClear: document.getElementById("progress-clear"),
    progressHelp: document.getElementById("progress-help"),
    toast: document.getElementById("toast")
  };

  if (!core) {
    elements.searchStatus.textContent = "Le moteur local n’a pas pu être chargé.";
    return;
  }

  const escapeHtml = core.escapeHtml;
  let progress = core.emptyProgress();
  let readerState = null;
  let searchResults = [];
  let toastTimer = null;

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("visible");
    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("visible");
    }, 3400);
  }

  function openDialog(dialog) {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeDialog(dialog) {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = core.validateProgress(JSON.parse(raw), bank);
        if (parsed) return parsed;
      }
    } catch (error) {
      return adoptLegacyProgress();
    }
    return adoptLegacyProgress();
  }

  function adoptLegacyProgress() {
    try {
      const raw = window.localStorage.getItem(core.legacyStorageKey);
      if (!raw) return core.emptyProgress();
      const migrated = core.migrateProgress(JSON.parse(raw), bank);
      if (!migrated) return core.emptyProgress();
      window.localStorage.setItem(storageKey, JSON.stringify(migrated));
      window.localStorage.removeItem(core.legacyStorageKey);
      return migrated;
    } catch (error) {
      return core.emptyProgress();
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch (error) {
      showToast("Le stockage local est indisponible. Exportez vos scores pour les conserver.");
      return false;
    }
    window.dispatchEvent(new CustomEvent(core.progressEvent, {
      detail: { progress, summary: core.summarizeProgress(progress, bank) }
    }));
    return true;
  }

  function courseById(courseId) {
    return core.courses.find((course) => course.id === courseId);
  }

  function chapterNumber(chapterId) {
    return String(Number(chapterId.replace(/\D/g, "")) || 0).padStart(2, "0");
  }

  function scoreFor(courseId, chapterId) {
    const value = progress.courses[courseId]?.quizScores?.[chapterId];
    return typeof value === "number" ? value : null;
  }

  function renderCourses() {
    elements.courseList.innerHTML = core.courses.map((course) => {
      const chapters = bank[course.id] || {};
      const chapterIds = Object.keys(chapters).filter((chapterId) => Array.isArray(chapters[chapterId])).sort();
      const questionCount = chapterIds.reduce((total, chapterId) => total + chapters[chapterId].length, 0);
      const chapterButtons = chapterIds.map((chapterId) => {
        const score = scoreFor(course.id, chapterId);
        const scoreLabel = score === null ? "" : `<span class="chapter-score" aria-label="Meilleur score ${score} sur 10">${score}/10</span>`;
        return `<button class="chapter-button" type="button" data-course="${escapeHtml(course.id)}" data-chapter="${escapeHtml(chapterId)}" aria-label="Ouvrir ${escapeHtml(course.name)}, chapitre ${chapterNumber(chapterId)}"><span>Chapitre ${chapterNumber(chapterId)}</span>${scoreLabel}</button>`;
      }).join("");
      return `<article class="course-card">
        <div class="course-card-header"><span class="course-badge">${escapeHtml(course.short)}</span><span class="course-count">${questionCount} QCM</span></div>
        <h3>${escapeHtml(course.name)}</h3>
        <p class="course-description">${chapterIds.length} chapitres avec correction et règle pédagogique.</p>
        <div class="chapter-grid">${chapterButtons}</div>
      </article>`;
    }).join("");
  }

  function renderSearch() {
    const query = elements.searchInput.value;
    if (core.normalize(query).length < 2) {
      searchResults = [];
      elements.searchStatus.textContent = "Saisissez au moins deux caractères pour lancer la recherche.";
      elements.searchResults.innerHTML = "";
      return;
    }
    searchResults = core.filterQuestions(bank, query, 12);
    if (!searchResults.length) {
      elements.searchStatus.textContent = "Aucun résultat pour cette recherche.";
      elements.searchResults.innerHTML = "<p class=\"empty-state\">Essayez un autre mot-clé ou une notion plus générale.</p>";
      return;
    }
    elements.searchStatus.textContent = searchResults.length === 12
      ? "12 premiers résultats affichés. Affinez la recherche pour réduire la liste."
      : `${searchResults.length} résultat${searchResults.length > 1 ? "s" : ""} trouvé${searchResults.length > 1 ? "s" : ""}.`;
    elements.searchResults.innerHTML = searchResults.map((result, index) => `<button class="search-result" type="button" data-result-index="${index}">
      <span><span class="result-meta">${escapeHtml(result.courseName)}, chapitre ${chapterNumber(result.chapterId)}, question ${result.questionIndex + 1}</span><span class="result-question">${escapeHtml(result.question.q)}</span></span>
      <span class="result-arrow" aria-hidden="true">→</span>
    </button>`).join("");
  }

  function focusSearch() {
    elements.searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
    elements.searchInput.focus({ preventScroll: true });
  }

  function openReader(courseId, chapterId, questionIndex = 0) {
    const questions = bank[courseId]?.[chapterId];
    const course = courseById(courseId);
    if (!course || !Array.isArray(questions) || !questions.length) {
      showToast("Ce chapitre n’est pas disponible dans la banque locale.");
      return;
    }
    const safeIndex = Math.max(0, Math.min(Number(questionIndex) || 0, questions.length - 1));
    readerState = {
      courseId,
      chapterId,
      questions,
      index: safeIndex,
      answers: Array(questions.length).fill(null),
      finished: false,
      score: null
    };
    renderReader();
    openDialog(elements.readerDialog);
  }

  function renderReader() {
    if (!readerState) return;
    const course = courseById(readerState.courseId);
    elements.readerCourse.textContent = course.name;
    elements.readerTitle.textContent = `Chapitre ${chapterNumber(readerState.chapterId)}`;
    if (readerState.finished) renderReaderResult();
    else renderQuestion();
  }

  function renderQuestion() {
    const state = readerState;
    const question = state.questions[state.index];
    const selected = state.answers[state.index];
    const answered = selected !== null;
    const options = question.options.map((option, optionIndex) => {
      let className = "option-label";
      if (answered && optionIndex === question.answer) className += " correct";
      if (answered && optionIndex === selected && optionIndex !== question.answer) className += " incorrect";
      const checked = selected === optionIndex ? " checked" : "";
      const disabled = answered ? " disabled" : "";
      return `<label class="${className}"><input type="radio" name="answer" value="${optionIndex}"${checked}${disabled}><span class="option-letter">${String.fromCharCode(65 + optionIndex)}</span><span class="option-text">${escapeHtml(option)}</span></label>`;
    }).join("");
    const feedback = answered
      ? `<p class="answer-feedback ${selected === question.answer ? "correct" : "incorrect"}">${selected === question.answer ? "Bonne réponse." : `Réponse incorrecte. La bonne réponse est ${String.fromCharCode(65 + question.answer)}.`}</p>
         <div class="rule-box"><strong>Règle pédagogique</strong><p>${escapeHtml(question.rule)}</p></div>`
      : "";
    elements.readerContent.innerHTML = `<div class="reader-progress"><span class="question-count">Question ${state.index + 1} / ${state.questions.length}</span><progress max="${state.questions.length}" value="${state.index + 1}" aria-label="Progression dans le chapitre"></progress></div>
      <h3 class="reader-question" tabindex="-1">${escapeHtml(question.q)}</h3>
      <form id="answer-form">
        <fieldset class="options-list"${answered ? " disabled" : ""}><legend class="sr-only">Choisissez une réponse</legend>${options}</fieldset>
        ${answered ? "" : "<button class=\"button button-primary\" type=\"submit\">Valider ma réponse</button>"}
      </form>
      ${feedback}
      <div class="reader-actions">
        <button class="button button-secondary" id="reader-previous" type="button"${state.index === 0 ? " disabled" : ""}>Précédente</button>
        <button class="button button-primary" id="reader-next" type="button">${state.index === state.questions.length - 1 ? "Voir le résultat" : "Question suivante"}</button>
      </div>`;

    const form = document.getElementById("answer-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const value = data.get("answer");
      if (value === null) {
        showToast("Sélectionnez une réponse avant de valider.");
        return;
      }
      state.answers[state.index] = Number(value);
      renderQuestion();
    });
    document.getElementById("reader-previous").addEventListener("click", () => readerMove(-1));
    document.getElementById("reader-next").addEventListener("click", () => {
      if (state.index >= state.questions.length - 1) finishReader();
      else readerMove(1);
    });
  }

  function readerMove(delta, focusHeading = false) {
    if (!readerState || readerState.finished) return;
    const next = readerState.index + delta;
    if (next < 0 || next > readerState.questions.length - 1) return;
    readerState.index = next;
    renderQuestion();
    elements.readerDialog.scrollTop = 0;
    if (!focusHeading) return;
    const heading = elements.readerContent.querySelector(".reader-question");
    if (heading && typeof heading.focus === "function") heading.focus({ preventScroll: true });
  }

  function dialogOpen(dialog) {
    return Boolean(dialog && (dialog.open || dialog.hasAttribute("open")));
  }

  function finishReader() {
    const state = readerState;
    const score = state.questions.reduce((total, question, index) => {
      return total + (state.answers[index] === question.answer ? 1 : 0);
    }, 0);
    state.score = score;
    state.finished = true;
    progress = core.recordScore(progress, state.courseId, state.chapterId, score, bank);
    saveProgress();
    renderCourses();
    renderProgress();
    renderReaderResult();
  }

  function renderReaderResult() {
    const state = readerState;
    const answers = state.questions.map((question, index) => {
      const success = state.answers[index] === question.answer;
      return `<li>Question ${index + 1} : ${success ? "réussie" : "à revoir"}</li>`;
    }).join("");
    elements.readerContent.innerHTML = `<div class="result-card"><span class="result-score">${state.score}/10</span><h3>Chapitre terminé</h3><p>Le meilleur score est conservé sur cet appareil. Les questions non traitées sont comptées comme non réussies.</p></div>
      <ul class="result-list">${answers}</ul>
      <div class="reader-actions"><button class="button button-secondary" id="reader-restart" type="button">Recommencer</button><button class="button button-primary" id="reader-result-close" type="button">Fermer</button></div>`;
    document.getElementById("reader-restart").addEventListener("click", () => {
      state.answers = Array(state.questions.length).fill(null);
      state.index = 0;
      state.finished = false;
      state.score = null;
      renderQuestion();
    });
    document.getElementById("reader-result-close").addEventListener("click", () => closeDialog(elements.readerDialog));
  }

  function progressEntries() {
    const entries = [];
    for (const course of core.courses) {
      const chapters = progress.courses[course.id]?.quizScores || {};
      for (const chapterId of Object.keys(chapters).sort()) {
        entries.push({ course, chapterId, score: chapters[chapterId] });
      }
    }
    return entries;
  }

  function renderProgress() {
    const summary = core.summarizeProgress(progress, bank);
    const entries = progressEntries();
    const average = summary.average === null ? "N/A" : `${summary.average}/10`;
    const list = entries.length
      ? `<ul class="progress-list">${entries.map((entry) => `<li><span>${escapeHtml(entry.course.name)}, chapitre ${chapterNumber(entry.chapterId)}</span><strong>${entry.score}/10</strong></li>`).join("")}</ul>`
      : "<p class=\"empty-state\">Aucun chapitre terminé pour le moment.</p>";
    elements.progressContent.innerHTML = `<div class="progress-summary"><div class="progress-stat"><strong>${summary.completed}</strong><span>chapitre${summary.completed > 1 ? "s" : ""} terminé${summary.completed > 1 ? "s" : ""}</span></div><div class="progress-stat"><strong>${average}</strong><span>moyenne des scores enregistrés</span></div></div>${list}`;
    elements.progressExport.disabled = summary.completed === 0;
    elements.progressClear.disabled = summary.completed === 0;
  }

  function openProgress() {
    renderProgress();
    openDialog(elements.progressDialog);
  }

  function exportProgress() {
    const summary = core.summarizeProgress(progress, bank);
    if (!summary.completed) return;
    const payload = { ...progress, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `cahiers-simonnot-${new Date().toISOString().slice(0, 10)}.cahier`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    elements.progressHelp.textContent = "Export créé. Le fichier contient uniquement les scores et leur date d’export.";
    showToast("Fichier .cahier exporté.");
  }

  async function importProgress(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = core.migrateProgress(parsed, bank);
      if (!incoming) throw new Error("Format invalide");
      progress = core.mergeProgress(progress, incoming, bank);
      saveProgress();
      renderCourses();
      renderProgress();
      elements.progressHelp.textContent = "Import terminé. Le meilleur score est conservé pour chaque chapitre.";
      showToast("Progression importée.");
    } catch (error) {
      elements.progressHelp.textContent = "Fichier illisible. Utilisez un export .cahier version 1 ou 2 avec des scores de 0 à 10.";
      showToast("Import refusé, format invalide.");
    } finally {
      event.target.value = "";
    }
  }

  function clearProgress() {
    if (!core.summarizeProgress(progress, bank).completed) return;
    if (!window.confirm("Effacer tous les scores enregistrés sur cet appareil ?")) return;
    progress = core.emptyProgress();
    try {
      window.localStorage.removeItem(storageKey);
      window.localStorage.removeItem(core.legacyStorageKey);
    } catch (error) {
      showToast("Le stockage local est indisponible.");
    }
    renderCourses();
    renderProgress();
    elements.progressHelp.textContent = "Les scores locaux ont été effacés.";
    showToast("Traces locales effacées.");
  }

  elements.courseList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-course][data-chapter]");
    if (!button) return;
    openReader(button.dataset.course, button.dataset.chapter, 0);
  });

  elements.searchResults.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-result-index]");
    if (!button) return;
    const result = searchResults[Number(button.dataset.resultIndex)];
    if (result) openReader(result.courseId, result.chapterId, result.questionIndex);
  });

  elements.searchInput.addEventListener("input", renderSearch);
  elements.searchShortcut.addEventListener("click", focusSearch);
  elements.readerClose.addEventListener("click", () => closeDialog(elements.readerDialog));
  elements.progressOpen.addEventListener("click", openProgress);
  elements.privacyProgress.addEventListener("click", openProgress);
  elements.progressClose.addEventListener("click", () => closeDialog(elements.progressDialog));
  elements.progressExport.addEventListener("click", exportProgress);
  elements.progressImport.addEventListener("change", importProgress);
  elements.progressClear.addEventListener("click", clearProgress);

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      focusSearch();
      return;
    }
    if (event.key === "Escape") {
      if (dialogOpen(elements.readerDialog)) closeDialog(elements.readerDialog);
      else if (dialogOpen(elements.progressDialog)) closeDialog(elements.progressDialog);
      return;
    }
    if (!readerState || !dialogOpen(elements.readerDialog)) return;
    const tag = event.target && event.target.tagName ? event.target.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      readerMove(1, true);
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      readerMove(-1, true);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey && event.key !== core.legacyStorageKey) return;
    progress = loadProgress();
    renderCourses();
    renderProgress();
  });

  progress = loadProgress();
  renderCourses();
  renderProgress();
});
