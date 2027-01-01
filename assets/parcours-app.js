/*
 * assets/parcours-app.js : base du site dynamique, page cours.html?parcours=<slug>
 * Affiche les chapitres d'un parcours depuis les banques locales (QUIZ_BANK),
 * les médias du registre MEDIA_BANK (façade vidéo sans cookie, capsule audio)
 * et un quiz de 10 QCM avec enregistrement local du meilleur score.
 * Aucune requête réseau, aucun contenu inventé : tout vient du dépôt.
 */
"use strict";

(function () {
  const TEMPS = Object.freeze([
    Object.freeze({ id: "essentiel", label: "1. Essentiel & Médias" }),
    Object.freeze({ id: "cours", label: "2. Cours" }),
    Object.freeze({ id: "methode", label: "3. Méthode & Cas" }),
    Object.freeze({ id: "quiz", label: "4. Quiz 10" })
  ]);

  const METHOD_MATRICES = Object.freeze({
    juridique: Object.freeze({
      name: "Syllogisme juridique",
      steps: Object.freeze([
        "Qualification juridique des faits et problème de droit",
        "Majeure : la règle applicable",
        "Mineure : l'application aux faits",
        "Solution juridique"
      ])
    }),
    aei: Object.freeze({
      name: "Argumentation A.E.I. et lecture d'indicateur",
      steps: Object.freeze([
        "Affirmation",
        "Explication des mécanismes causaux",
        "Illustration factuelle ou statistique",
        "Lecture rigoureuse de l'indicateur (indice, taux d'évolution, part en %)"
      ])
    }),
    diagnostic: Object.freeze({
      name: "Diagnostic & arbitrage stratégique",
      steps: Object.freeze([
        "Caractérisation de l'organisation et problématique",
        "Diagnostic interne et externe structuré",
        "Préconisation stratégique justifiée",
        "Limites et arbitrage"
      ])
    }),
    situation: Object.freeze({
      name: "Situation professionnelle située",
      steps: Object.freeze([
        "Analyse du besoin et du contexte métier",
        "Mobilisation de l'outil ou calcul détaillé",
        "Interprétation opérationnelle",
        "Décision"
      ])
    })
  });

  const COURSE_MATRIX = Object.freeze({
    "1stmg-droit": "juridique",
    "tstmg-droit": "juridique",
    "ses-seconde": "aei",
    "1stmg-eco": "aei",
    "tstmg-eco": "aei",
    "1stmg-mgmt": "diagnostic",
    "sup-strategie": "diagnostic",
    "sup-luxe": "diagnostic",
    "bts-cejm": "situation",
    "bts-ndrc": "situation",
    "bts-sam": "situation"
  });

  const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
  const NOCOOKIE_EMBED_PATTERN = /^https:\/\/www\.youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]{11})/;

  function hashSeed(text) {
    let hash = 2166136261;
    const input = String(text);
    for (let index = 0; index < input.length; index += 1) {
      hash ^= input.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let state = seed >>> 0;
    return function next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(items, seed) {
    const result = items.slice();
    const random = mulberry32(seed);
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(random() * (index + 1));
      const temporary = result[index];
      result[index] = result[swap];
      result[swap] = temporary;
    }
    return result;
  }

  function resolveCourseId(search, courses) {
    let raw = null;
    try {
      raw = new URLSearchParams(String(search || "")).get("parcours");
    } catch (error) {
      return null;
    }
    if (!raw) return null;
    return (courses || []).some((course) => course.id === raw) ? raw : null;
  }

  function chapterIdsOf(bank, courseId) {
    const chapters = bank && bank[courseId];
    if (!chapters || typeof chapters !== "object") return [];
    return Object.keys(chapters).filter((chapterId) => Array.isArray(chapters[chapterId])).sort();
  }

  function chapterNumber(chapterId) {
    const value = parseInt(String(chapterId).replace(/\D/g, ""), 10);
    return Number.isFinite(value) ? value : 0;
  }

  function chapterTitle(titles, courseId, chapterId) {
    const sourced = titles && titles[courseId] && titles[courseId][chapterId];
    return typeof sourced === "string" && sourced ? sourced : `Chapitre ${chapterNumber(chapterId)}`;
  }

  function mediaFor(mediaBank, courseId, chapterId) {
    const entry = (mediaBank && mediaBank[courseId] && mediaBank[courseId][chapterId]) || {};
    let videoId = typeof entry.youtubeId === "string" && YOUTUBE_ID_PATTERN.test(entry.youtubeId) ? entry.youtubeId : "";
    if (!videoId && typeof entry.videoUrl === "string") {
      const match = entry.videoUrl.match(NOCOOKIE_EMBED_PATTERN);
      if (match) videoId = match[1];
    }
    const audioUrl = typeof entry.audioUrl === "string" && entry.audioUrl ? entry.audioUrl : "";
    return {
      title: typeof entry.title === "string" ? entry.title : "",
      videoId,
      audioUrl,
      audioDuration: typeof entry.audioDuration === "string" ? entry.audioDuration : "",
      hasVideo: Boolean(videoId),
      hasAudio: Boolean(audioUrl)
    };
  }

  function quizForChapter(bank, courseId, chapterId) {
    const questions = (bank && bank[courseId] && bank[courseId][chapterId]) || [];
    if (!Array.isArray(questions) || !questions.length) return [];
    const seed = hashSeed(`${courseId}/${chapterId}`);
    const ordered = shuffled(questions.map((question, index) => ({ question, index })), seed);
    return ordered.map((entry) => {
      const pairs = entry.question.options.map((text, optionIndex) => ({ text, correct: optionIndex === entry.question.answer }));
      const mixed = shuffled(pairs, hashSeed(`${seed}#${entry.index}`));
      return {
        q: entry.question.q,
        rule: typeof entry.question.rule === "string" ? entry.question.rule : "",
        options: mixed.map((pair) => pair.text),
        answer: mixed.findIndex((pair) => pair.correct)
      };
    });
  }

  function methodMatrixFor(courseId) {
    return METHOD_MATRICES[COURSE_MATRIX[courseId] || "situation"];
  }

  function scoreFor(progress, courseId, chapterId) {
    const entry = progress && progress.courses && progress.courses[courseId];
    const value = entry && entry.quizScores && entry.quizScores[chapterId];
    return typeof value === "number" ? value : null;
  }

  function loadProgress(core) {
    try {
      const raw = window.localStorage.getItem(core.storageKey);
      if (raw) {
        const parsed = core.validateProgress(JSON.parse(raw), window.QUIZ_BANK || null);
        if (parsed) return parsed;
      }
      const legacy = window.localStorage.getItem(core.legacyStorageKey);
      if (legacy) {
        const migrated = core.migrateProgress(JSON.parse(legacy), window.QUIZ_BANK || null);
        if (migrated) {
          window.localStorage.setItem(core.storageKey, JSON.stringify(migrated));
          window.localStorage.removeItem(core.legacyStorageKey);
          return migrated;
        }
      }
    } catch (error) {
      return core.emptyProgress();
    }
    return core.emptyProgress();
  }

  function saveProgress(core, progress) {
    try {
      window.localStorage.setItem(core.storageKey, JSON.stringify(progress));
    } catch (error) {
      return false;
    }
    window.dispatchEvent(new CustomEvent(core.progressEvent, {
      detail: { progress, summary: core.summarizeProgress(progress, window.QUIZ_BANK || null) }
    }));
    return true;
  }

  function mount(options) {
    const win = options.window;
    const doc = win.document;
    const core = win.CahiersCore;
    const root = doc.getElementById("course-app");
    if (!root || !core) return null;
    const bank = win.QUIZ_BANK || {};
    const titles = win.CahiersChapterTitles || {};
    const mediaBank = win.MEDIA_BANK || {};
    const courseId = resolveCourseId(win.location.search, core.courses);
    const course = core.courses.find((entry) => entry.id === courseId);
    if (!course) {
      root.innerHTML = `<section class="course-fallback" aria-labelledby="fallback-title">
        <h1 id="fallback-title">Parcours introuvable</h1>
        <p>Le paramètre « parcours » de l'adresse ne correspond à aucun des 11 parcours publiés.</p>
        <p><a class="button button-primary" href="index.html#parcours">Choisir un parcours</a></p>
      </section>`;
      return null;
    }

    const chapterIds = chapterIdsOf(bank, course.id);
    if (!chapterIds.length) return null;
    const hashChapter = String(win.location.hash || "").replace(/^#/, "");
    const state = {
      course,
      chapterId: chapterIds.includes(hashChapter) ? hashChapter : chapterIds[0],
      temp: "essentiel",
      progress: loadProgress(core),
      answered: {}
    };

    function escapeHtml(value) {
      return core.escapeHtml(value);
    }

    function chapterIndex() {
      return chapterIds.indexOf(state.chapterId);
    }

    function doneCount() {
      const entry = state.progress.courses[state.course.id];
      return entry && Array.isArray(entry.chaptersCompleted) ? entry.chaptersCompleted.length : 0;
    }

    function mediaBlock(media) {
      if (!media.hasVideo && !media.hasAudio) return "";
      const video = media.hasVideo
        ? `<div class="media-video" data-video-slot data-video-id="${escapeHtml(media.videoId)}" role="group" aria-label="Capsule vidéo du chapitre"></div>`
        : "";
      const audio = media.hasAudio
        ? `<figure class="media-audio"><figcaption>Capsule audio de synthèse${media.audioDuration ? ` (${escapeHtml(media.audioDuration)})` : ""}</figcaption><audio controls preload="none" src="${escapeHtml(media.audioUrl)}"></audio></figure>`
        : "";
      return `<section class="media-block" aria-label="Médias du chapitre">${video}${audio}</section>`;
    }

    function renderQuiz() {
      const questions = quizForChapter(bank, state.course.id, state.chapterId);
      const answered = state.answered[state.chapterId] || {};
      const items = questions.map((question, position) => {
        const chosen = typeof answered[position] === "number" ? answered[position] : null;
        const options = question.options.map((option, optionIndex) => {
          const letter = String.fromCharCode(65 + optionIndex);
          let cls = "quiz-option";
          let stateLabel = "";
          if (chosen !== null) {
            if (optionIndex === question.answer) { cls += " is-correct"; stateLabel = " <span class=\"quiz-mark\">Exact</span>"; }
            else if (optionIndex === chosen) { cls += " is-wrong"; stateLabel = " <span class=\"quiz-mark\">À revoir</span>"; }
          }
          const disabled = chosen !== null ? " disabled" : "";
          return `<button type="button" class="${cls}" data-position="${position}" data-option="${optionIndex}"${disabled}><span class="quiz-letter" aria-hidden="true">${letter}</span><span>${escapeHtml(option)}</span>${stateLabel}</button>`;
        }).join("");
        const rule = chosen !== null && question.rule
          ? `<p class="quiz-rule"><strong>À retenir par cœur :</strong> ${escapeHtml(question.rule)}</p>`
          : "";
        return `<fieldset class="quiz-item" data-position="${position}">
          <legend><span class="quiz-num">Question ${position + 1}/${questions.length}</span>${escapeHtml(question.q)}</legend>
          <div class="quiz-options">${options}</div>
          ${rule}
        </fieldset>`;
      }).join("");
      const score = questions.reduce((total, question, position) => total + (answered[position] === question.answer ? 1 : 0), 0);
      const answeredCount = Object.keys(answered).length;
      const recorded = scoreFor(state.progress, state.course.id, state.chapterId);
      return `<form class="quiz-form" id="quiz-form" onsubmit="return false">
        ${items}
        <div class="quiz-summary">
          <p class="quiz-score" aria-live="polite">Score actuel : ${score}/${questions.length}${answeredCount < questions.length ? ` (${answeredCount}/${questions.length} répondu)` : ""}</p>
          <p class="quiz-best">Meilleur score enregistré : ${recorded === null ? "aucun" : `${recorded}/10`}${recorded !== null && recorded >= core.masteryThreshold ? " : chapitre maîtrisé" : ""}</p>
          <button type="button" class="button button-gold" id="quiz-save">Enregistrer mon score</button>
        </div>
      </form>`;
    }

    function render() {
      const chapterId = state.chapterId;
      const index = chapterIndex();
      const title = chapterTitle(titles, state.course.id, chapterId);
      const media = mediaFor(mediaBank, state.course.id, chapterId);
      const questions = bank[state.course.id][chapterId];
      const matrix = methodMatrixFor(state.course.id);
      const done = doneCount();
      const percent = Math.round((done / chapterIds.length) * 100);
      const tabs = TEMPS.map((temp) => {
        const active = temp.id === state.temp;
        return `<button type="button" role="tab" id="tab-${temp.id}" aria-selected="${active}" aria-controls="panel-${temp.id}" class="temps-tab${active ? " is-active" : ""}" data-temp="${temp.id}">${escapeHtml(temp.label)}</button>`;
      }).join("");
      const panels = TEMPS.map((temp) => {
        const active = temp.id === state.temp;
        let content = "";
        if (temp.id === "essentiel") {
          content = `${mediaBlock(media)}
            <aside class="chapter-card" aria-label="Cartouche du chapitre">
              <h2>${escapeHtml(title)}</h2>
              <ul>
                <li>${questions.length} QCM « Par Cœur »</li>
                <li>Seuil de maîtrise : ${core.masteryThreshold}/10</li>
                <li>Meilleur score : ${scoreFor(state.progress, state.course.id, chapterId) ?? "aucun"}/10</li>
              </ul>
            </aside>`;
        } else if (temp.id === "cours") {
          const notions = questions.map((question) => `<li>${escapeHtml(question.q)}</li>`).join("");
          content = `<p>La fiche imprimable A4 de ce chapitre reste disponible sans script.</p>
            <p><a class="button button-secondary" href="${escapeHtml(state.course.id)}.html#${escapeHtml(chapterId)}">Ouvrir la fiche imprimable du chapitre ${chapterNumber(chapterId)}</a></p>
            <h2 class="panel-title">Notions abordées dans ce chapitre</h2>
            <ol class="notion-list">${notions}</ol>`;
        } else if (temp.id === "methode") {
          const steps = matrix.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
          content = `<h2 class="panel-title">${escapeHtml(matrix.name)}</h2>
            <ol class="method-steps">${steps}</ol>
            <p class="panel-note">En classe, l'atelier se dévoile étape par étape au vidéoprojecteur ; en autonomie, chaque étape se déplie après réflexion.</p>`;
        } else {
          content = renderQuiz();
        }
        return `<section role="tabpanel" id="panel-${temp.id}" aria-labelledby="tab-${temp.id}" class="temps-panel"${active ? "" : " hidden"}>${content}</section>`;
      }).join("");
      const options = chapterIds.map((id) => `<option value="${escapeHtml(id)}"${id === chapterId ? " selected" : ""}>Chapitre ${chapterNumber(id)} · ${escapeHtml(chapterTitle(titles, state.course.id, id))}</option>`).join("");
      root.innerHTML = `
        <nav class="breadcrumb" aria-label="Fil d’Ariane">
          <a href="index.html">Accueil</a><span aria-hidden="true">/</span><a href="index.html#parcours">Parcours</a><span aria-hidden="true">/</span><span>${escapeHtml(state.course.name)}</span><span aria-hidden="true">/</span><span>Chapitre ${chapterNumber(chapterId)}</span>
        </nav>
        <header class="course-head">
          <p class="eyebrow">Parcours dynamique · millésime 2026-2027</p>
          <h1>${escapeHtml(state.course.name)}</h1>
          <p class="course-lead">${chapterIds.length} chapitres et ${chapterIds.reduce((total, id) => total + bank[state.course.id][id].length, 0)} QCM locaux, seuil de maîtrise ${core.masteryThreshold}/10.</p>
          <div class="course-progress" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" aria-label="Chapitres maîtrisés"><div class="course-progress-fill" style="width:${percent}%"></div></div>
          <p class="course-progress-label">${done}/${chapterIds.length} chapitres maîtrisés</p>
          <div class="course-actions"><button type="button" class="button button-secondary" id="mode-classe" aria-pressed="false">Mode classe</button></div>
        </header>
        <div class="chapter-nav">
          <button type="button" class="button button-secondary" id="chapter-prev"${index === 0 ? " disabled" : ""}>Chapitre précédent</button>
          <label class="chapter-select" for="chapter-select">Chapitre
            <select id="chapter-select">${options}</select>
          </label>
          <button type="button" class="button button-secondary" id="chapter-next"${index === chapterIds.length - 1 ? " disabled" : ""}>Chapitre suivant</button>
        </div>
        <div class="temps-nav" role="tablist" aria-label="Les 4 temps du chapitre">${tabs}</div>
        ${panels}`;
      doc.title = `Chapitre ${chapterNumber(chapterId)} · ${state.course.name} · Cahiers Simonnot`;
      bind();
      const slot = root.querySelector("[data-video-slot]");
      if (slot && win.YoutubeLite) {
        win.YoutubeLite.mount(slot, { document: doc, videoId: slot.getAttribute("data-video-id"), label: `la capsule vidéo « ${media.title || title} »` });
      }
    }

    function setChapter(chapterId, updateHash) {
      if (!chapterIds.includes(chapterId)) return;
      state.chapterId = chapterId;
      state.temp = "essentiel";
      state.answered = {};
      if (updateHash) {
        win.history.replaceState(null, "", `?parcours=${encodeURIComponent(state.course.id)}#${chapterId}`);
      }
      render();
    }

    function bind() {
      root.querySelectorAll("[data-temp]").forEach((tab) => {
        tab.addEventListener("click", () => {
          state.temp = tab.getAttribute("data-temp");
          render();
        });
      });
      const select = doc.getElementById("chapter-select");
      if (select) select.addEventListener("change", () => setChapter(select.value, true));
      const prev = doc.getElementById("chapter-prev");
      if (prev) prev.addEventListener("click", () => setChapter(chapterIds[chapterIndex() - 1], true));
      const next = doc.getElementById("chapter-next");
      if (next) next.addEventListener("click", () => setChapter(chapterIds[chapterIndex() + 1], true));
      root.querySelectorAll(".quiz-option").forEach((button) => {
        button.addEventListener("click", () => {
          const position = Number(button.getAttribute("data-position"));
          const option = Number(button.getAttribute("data-option"));
          const questions = quizForChapter(bank, state.course.id, state.chapterId);
          if (typeof (state.answered[state.chapterId] || {})[position] === "number") return;
          state.answered[state.chapterId] = state.answered[state.chapterId] || {};
          state.answered[state.chapterId][position] = option;
          state.temp = "quiz";
          render();
        });
      });
      const modeButton = doc.getElementById("mode-classe");
      if (modeButton) {
        modeButton.addEventListener("click", () => {
          const active = doc.body.classList.toggle("mode-classe");
          modeButton.setAttribute("aria-pressed", String(active));
        });
      }
      const save = doc.getElementById("quiz-save");
      if (save) save.addEventListener("click", () => {
        const questions = quizForChapter(bank, state.course.id, state.chapterId);
        const answered = state.answered[state.chapterId] || {};
        const score = questions.reduce((total, question, position) => total + (answered[position] === question.answer ? 1 : 0), 0);
        const next = core.recordScore(state.progress, state.course.id, state.chapterId, score, bank);
        saveProgress(core, next);
        state.progress = next;
        render();
      });
    }

    win.addEventListener("hashchange", () => {
      const hashChapter = String(win.location.hash || "").replace(/^#/, "");
      if (hashChapter && hashChapter !== state.chapterId) setChapter(hashChapter, false);
    });
    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && doc.body.classList.contains("mode-classe")) {
        doc.body.classList.remove("mode-classe");
        const button = doc.getElementById("mode-classe");
        if (button) button.setAttribute("aria-pressed", "false");
      }
    });

    render();
    return { state, setChapter, render };
  }

  window.ParcoursApp = Object.freeze({
    TEMPS,
    METHOD_MATRICES,
    COURSE_MATRIX,
    resolveCourseId,
    chapterIdsOf,
    chapterNumber,
    chapterTitle,
    mediaFor,
    quizForChapter,
    methodMatrixFor,
    scoreFor,
    mount
  });

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("DOMContentLoaded", () => {
      window.ParcoursApp.mount({ window });
    });
  }
})();
