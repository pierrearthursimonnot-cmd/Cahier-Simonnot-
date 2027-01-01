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
    qrOpen: document.getElementById("qr-open"),
    qrDialog: document.getElementById("qr-dialog"),
    qrClose: document.getElementById("qr-close"),
    qrCode: document.getElementById("qr-code"),
    qrAddress: document.getElementById("qr-address"),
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
  let toastTimer = null;

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("visible");
    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("visible");
    }, 3400);
  }

  function focusSearch() {
    if (!elements.searchInput) return;
    elements.searchInput.scrollIntoView({ block: "center" });
    elements.searchInput.focus();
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
      return `<article class="course-card" data-course="${escapeHtml(course.id)}">
        <div class="course-card-header"><span class="course-badge">${escapeHtml(course.short)}</span><span class="course-count">${questionCount} QCM</span></div>
        <h3>${escapeHtml(course.name)}</h3>
        <p class="course-description">${chapterIds.length} chapitres avec correction et règle pédagogique.</p>
        <div class="chapter-grid">${chapterButtons}</div>
      </article>`;
    }).join("");
  }

  const search = window.CahiersSearch
    ? window.CahiersSearch.mount({
        core,
        bank,
        elements: {
          input: elements.searchInput,
          status: elements.searchStatus,
          results: elements.searchResults
        },
        open: (result) => openReader(
          result.courseId,
          result.chapterId,
          result.kind === "chapter" ? 0 : result.questionIndex
        )
      })
    : null;

  function renderSearch() {
    if (search) {
      search.render(elements.searchInput.value);
      return;
    }
    const results = core.filterQuestions(bank, elements.searchInput.value, 12);
    elements.searchStatus.textContent = results.length
      ? `${results.length} résultat${results.length > 1 ? "s" : ""} trouvé${results.length > 1 ? "s" : ""}.`
      : "Aucun résultat pour cette recherche.";
    elements.searchResults.innerHTML = "";
  }

  function openReader(courseId, chapterId, questionIndex = 0) {
    const questions = bank[courseId]?.[chapterId];
    const course = courseById(courseId);
    if (!course || !Array.isArray(questions) || !questions.length) {
      showToast("Ce chapitre n’est pas disponible dans la banque locale.");
      return;
    }
    const safeIndex = Math.max(0, Math.min(Number(questionIndex) || 0, questions.length - 1));
    elements.readerDialog.dataset.course = courseId;
    readerState = {
      courseId,
      chapterId,
      questions,
      index: safeIndex,
      answers: Array(questions.length).fill(null),
      finished: false,
      score: null,
      tab: "quiz"
    };
    renderReader();
    openDialog(elements.readerDialog);
  }

  const TEMPS = [
    { id: "essentiel", label: "Essentiel & Médias" },
    { id: "cours", label: "Cours structuré" },
    { id: "methode", label: "Méthode & Cas" },
    { id: "quiz", label: "Quiz 10" }
  ];

  function chapterContent() {
    const content = window.CHAPTER_CONTENT || {};
    return (content[readerState.courseId] && content[readerState.courseId][readerState.chapterId]) || null;
  }

  function renderReader() {
    if (!readerState) return;
    const course = courseById(readerState.courseId);
    elements.readerCourse.textContent = course.name;
    const content = chapterContent();
    elements.readerTitle.textContent = content ? content.titre : `Chapitre ${chapterNumber(readerState.chapterId)}`;
    renderTempsTabs();
    if (readerState.finished) renderReaderResult();
    else renderTempsPanel();
  }

  function renderTempsTabs() {
    const tabs = TEMPS.map((temps, index) => {
      const selected = readerState.tab === temps.id ? "true" : "false";
      return `<button type="button" role="tab" id="temps-tab-${temps.id}" aria-controls="temps-panel" aria-selected="${selected}" data-temps="${temps.id}" ${index === 0 ? 'tabindex="0"' : 'tabindex="-1"'}><span class="temps-num">${index + 1}</span>${escapeHtml(temps.label)}</button>`;
    }).join("");
    const bar = `<div class="temps-tabs" role="tablist" aria-label="Les 4 temps du chapitre">${tabs}</div>`;
    const current = elements.readerContent.querySelector(".temps-tabs");
    if (current) current.remove();
    if (readerState.finished) return;
    elements.readerContent.insertAdjacentHTML("afterbegin", bar);
    for (const button of elements.readerContent.querySelectorAll(".temps-tabs button")) {
      button.addEventListener("click", () => {
        readerState.tab = button.dataset.temps;
        renderReader();
      });
    }
  }

  function renderTempsPanel() {
    const existing = elements.readerContent.querySelector("#temps-panel");
    if (existing) existing.remove();
    const content = chapterContent();
    let html = "";
    if (readerState.tab === "essentiel") html = renderEssentiel(content);
    else if (readerState.tab === "cours") html = renderCours(content);
    else if (readerState.tab === "methode") html = renderMethode(content);
    else html = renderQuizPanel();
    const panel = document.createElement("div");
    panel.id = "temps-panel";
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", `temps-tab-${readerState.tab}`);
    panel.innerHTML = html;
    elements.readerContent.appendChild(panel);
    bindTempsPanel(panel);
  }

  function renderEssentiel(content) {
    if (!content) return "<p>Contenus du chapitre indisponibles.</p>";
    const schemaUrl = `assets/schemas/${escapeHtml(readerState.courseId)}/${escapeHtml(readerState.chapterId)}.svg`;
    const flashcards = content.flashcards.map((card) => `
      <details class="flashcard">
        <summary>Carte ${String(card.id).padStart(2, "0")} : ${escapeHtml(card.recto)}</summary>
        <p class="flashcard-verso"><strong>${escapeHtml(card.verso)}</strong><br>${escapeHtml(card.regle)}</p>
      </details>`).join("");
    return `
      <p class="hero-intro">${escapeHtml(content.accroche)}</p>
      <img src="${schemaUrl}" alt="Schéma de synthèse du chapitre" width="800" height="540" style="max-width:100%;height:auto;border:1px solid var(--border);border-radius:12px">
      <div id="media-video" class="media-video"></div>
      <h3>Flashcards « Par Cœur »</h3>
      <div class="flashcard-list">${flashcards}</div>`;
  }

  function renderCoursBloc(bloc) {
    switch (bloc.type) {
      case "h3": return `<h3>${escapeHtml(bloc.text)}</h3>`;
      case "h4": return `<h4>${escapeHtml(bloc.text)}</h4>`;
      case "p": return `<p>${escapeHtml(bloc.text)}</p>`;
      case "ul": return `<ul>${bloc.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
      case "ol": return `<ol>${bloc.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
      case "vigilance": return `<div class="encadre encadre--vigilance"><p class="encadre-type">Point de vigilance</p><p class="encadre-texte">${escapeHtml(bloc.text)}</p></div>`;
      case "application": return `<div class="cours-application"><p class="encadre-type">${escapeHtml(bloc.titre)}</p><ol>${bloc.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol></div>`;
      case "table": return `<div class="cours-table-wrap"><p class="encadre-type">${escapeHtml(bloc.titre)}</p><table class="cours-table"><thead><tr>${bloc.header.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${bloc.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "details": return `<details class="cours-corrige"><summary>${escapeHtml(bloc.titre)}</summary><div class="cours-corrige-body">${bloc.blocs.map(renderCoursBloc).join("")}</div></details>`;
      default: return "";
    }
  }

  function renderCours(content) {
    if (!content) return "<p>Contenus du chapitre indisponibles.</p>";
    const encadreClass = { definition: "encadre", reference: "encadre encadre--reference", illustration: "encadre encadre--illustration", vigilance: "encadre encadre--vigilance" };
    const encadres = content.encadres.map((enc) => `
      <div class="${encadreClass[enc.type] || "encadre"}">
        <p class="encadre-type">${escapeHtml(enc.titre)}</p>
        <p class="encadre-texte">${escapeHtml(enc.texte)}</p>
        ${enc.detail ? `<p class="encadre-detail">${escapeHtml(enc.detail)}</p>` : ""}
      </div>`).join("");
    const synthese = content.synthese.map((point) => `<li>${escapeHtml(point)}</li>`).join("");
    const coursComplet = content.coursComplet
      ? `<section class="cours-complet"><p class="dialog-kicker">${escapeHtml(content.coursComplet.theme || "")}</p><h3>${escapeHtml(content.coursComplet.titre)}</h3>${content.coursComplet.blocs.map(renderCoursBloc).join("")}</section>`
      : "";
    return `
      ${coursComplet}
      <h3>Les 4 encadrés sémantiques</h3>
      ${encadres}
      <h3>L'essentiel pour l'épreuve : 5 points clés</h3>
      <ol>${synthese}</ol>`;
  }

  function renderMethode(content) {
    if (!content) return "<p>Contenus du chapitre indisponibles.</p>";
    const etapes = content.methode.etapes.map((etape, index) => `<li data-num="${index + 1}">${escapeHtml(etape)}</li>`).join("");
    const vraiFaux = content.vraiFaux.map((item, index) => `
      <div class="vrai-faux-item" data-index="${index}">
        <p>${escapeHtml(item.affirmation)}</p>
        <div class="vf-actions">
          <button class="button button-secondary" type="button" data-vf="true">Vrai</button>
          <button class="button button-secondary" type="button" data-vf="false">Faux</button>
        </div>
        <p class="vf-correction" hidden><strong>${item.reponse ? "Vrai." : "Faux."}</strong> ${escapeHtml(item.correction)}</p>
      </div>`).join("");
    return `
      <h3>Échauffement : 3 affirmations Vrai / Faux</h3>
      ${vraiFaux}
      <h3>Atelier méthodologique : ${escapeHtml(content.methode.label)}</h3>
      <ol class="methode-etapes">${etapes}</ol>`;
  }

  function renderQuizPanel() {
    return "";
  }

  function mountMedia(panel) {
    const content = chapterContent();
    const media = (content && content.media) || {};
    const videoSlot = panel.querySelector("#media-video");
    if (videoSlot && media.youtubeId && window.YoutubeLite) {
      const label = `la capsule vidéo du chapitre ${chapterNumber(readerState.chapterId)}`;
      window.YoutubeLite.mount(videoSlot, { videoId: media.youtubeId, label, document });
      const info = document.createElement("p");
      info.className = "media-info";
      info.textContent = "Lecture externe YouTube (mode sans cookie publicitaire, youtube-nocookie.com). En cliquant sur Lire, votre navigateur établira une connexion directe avec les serveurs de YouTube (Google Ireland Ltd).";
      videoSlot.appendChild(info);
    }
  }

  function bindTempsPanel(panel) {
    if (readerState.tab === "essentiel") mountMedia(panel);
    for (const item of panel.querySelectorAll(".vrai-faux-item")) {
      const index = Number(item.dataset.index);
      const content = chapterContent();
      for (const button of item.querySelectorAll("button[data-vf]")) {
        button.addEventListener("click", () => {
          const expected = content.vraiFaux[index].reponse;
          const given = button.dataset.vf === "true";
          item.dataset.repondu = "true";
          const correction = item.querySelector(".vf-correction");
          correction.hidden = false;
          correction.innerHTML = `<strong>${given === expected ? "Exact." : "À revoir."}</strong> ${escapeHtml(content.vraiFaux[index].correction)}`;
        });
      }
    }
    if (readerState.tab === "quiz") {
      const holder = document.createElement("div");
      holder.id = "quiz-holder";
      panel.appendChild(holder);
      renderQuestion();
    }
  }

  function renderQuestion() {
    const state = readerState;
    if (state.tab !== "quiz") return;
    const target = elements.readerContent.querySelector("#quiz-holder") || elements.readerContent;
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
    const schemaUrl = `assets/schemas/${escapeHtml(state.courseId)}/${escapeHtml(state.chapterId)}.svg`;
    target.innerHTML = `<div class="reader-progress"><span class="question-count">Question ${state.index + 1} / ${state.questions.length}</span><progress max="${state.questions.length}" value="${state.index + 1}" aria-label="Progression dans le chapitre"></progress></div>
      <details class="schema-block">
        <summary>Schéma de synthèse du chapitre</summary>
        <img src="${schemaUrl}" alt="Carte mentale de synthèse du chapitre ${escapeHtml(chapterNumber(state.chapterId))}" width="800" height="540" loading="lazy">
      </details>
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

  elements.searchInput.addEventListener("input", renderSearch);
  elements.searchShortcut.addEventListener("click", focusSearch);
  elements.readerClose.addEventListener("click", () => closeDialog(elements.readerDialog));
  elements.progressOpen.addEventListener("click", openProgress);
  elements.privacyProgress.addEventListener("click", openProgress);
  elements.progressClose.addEventListener("click", () => closeDialog(elements.progressDialog));
  function renderQrSeance() {
    const passport = window.StudentPassport;
    const payload = { ...progress, exportedAt: new Date().toISOString() };
    const code = passport && passport.encode ? passport.encode(payload) : "";
    const hash = passport && passport.buildSyncHash ? passport.buildSyncHash(code) : (code ? `#sync=${code}` : "");
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    if (window.QrLocal && hash) {
      elements.qrCode.innerHTML = window.QrLocal.renderSvg(url, { scale: 8 });
    } else {
      elements.qrCode.textContent = "QR indisponible hors ligne dans ce navigateur.";
    }
    elements.qrAddress.textContent = url.length > 60 ? `${url.slice(0, 57)}...` : url;
  }

  if (elements.qrOpen) {
    elements.qrOpen.addEventListener("click", () => {
      renderQrSeance();
      openDialog(elements.qrDialog);
    });
  }
  if (elements.qrClose) elements.qrClose.addEventListener("click", () => closeDialog(elements.qrDialog));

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
