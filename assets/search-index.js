"use strict";

(function () {
  const CHAPTER_QUERY = /^(?:chapitre|ch)\s*0*(\d{1,2})$/;
  const RESULTS_LIMIT = 12;
  const CHAPTER_RESULTS = 3;

  function chapterLabel(chapterId) {
    const number = String(Number(String(chapterId).replace(/\D/g, "")) || 0);
    return `Chapitre ${number.padStart(2, "0")}`;
  }

  function questionText(entry) {
    return entry.question && entry.question.q ? entry.question.q : entry.label;
  }

  function buildIndex(bank, core) {
    const chapters = [];
    const questions = [];
    for (const course of core.courses || []) {
      const source = bank && bank[course.id] ? bank[course.id] : {};
      const chapterIds = Object.keys(source).filter((chapterId) => Array.isArray(source[chapterId])).sort();
      for (const chapterId of chapterIds) {
        const list = source[chapterId];
        const label = chapterLabel(chapterId);
        const haystack = core.normalize(
          list.map((question) => `${question.q} ${question.rule || ""} ${(question.options || []).join(" ")}`).join(" ")
        );
        chapters.push({
          kind: "chapter",
          courseId: course.id,
          courseName: course.name,
          courseShort: course.short,
          chapterId,
          label,
          questionCount: list.length,
          haystack
        });
        list.forEach((question, questionIndex) => {
          questions.push({
            kind: "question",
            courseId: course.id,
            courseName: course.name,
            courseShort: course.short,
            chapterId,
            label,
            questionIndex,
            question,
            haystack: core.normalize(
              `${question.q} ${question.rule || ""} ${(question.options || []).join(" ")}`
            )
          });
        });
      }
    }
    return { chapters, questions };
  }

  function countOccurrences(haystack, needle) {
    if (!needle) return 0;
    let total = 0;
    let at = haystack.indexOf(needle);
    while (at !== -1) {
      total += 1;
      at = haystack.indexOf(needle, at + needle.length);
    }
    return total;
  }

  function compareResults(left, right) {
    if (right.score !== left.score) return right.score - left.score;
    if (left.courseId !== right.courseId) return left.courseId < right.courseId ? -1 : 1;
    if (left.chapterId !== right.chapterId) return left.chapterId < right.chapterId ? -1 : 1;
    return (left.questionIndex || 0) - (right.questionIndex || 0);
  }

  function rank(index, query, core, maximum = RESULTS_LIMIT) {
    const needle = core.normalize(query);
    if (needle.length < 2) return [];
    const chapters = [];
    const questions = [];
    const requested = CHAPTER_QUERY.exec(needle);
    for (const chapter of index.chapters) {
      const number = Number(String(chapter.chapterId).replace(/\D/g, "")) || 0;
      const found = countOccurrences(chapter.haystack, needle);
      if (requested && Number(requested[1]) === number) {
        chapters.push({ ...chapter, score: 3 });
        continue;
      }
      if (requested) continue;
      if (found) chapters.push({ ...chapter, score: 1 + found });
    }
    for (const entry of index.questions) {
      const score = countOccurrences(entry.haystack, needle);
      if (score) questions.push({ ...entry, score });
    }
    chapters.sort(compareResults);
    questions.sort(compareResults);
    const chapterLimit = requested ? chapters.length : Math.min(chapters.length, CHAPTER_RESULTS);
    return chapters.slice(0, chapterLimit).concat(questions).slice(0, maximum);
  }

  function group(results, core) {
    const groups = [];
    for (const course of core.courses || []) {
      const items = results.filter((result) => result.courseId === course.id);
      if (items.length) groups.push({ course, items });
    }
    return groups;
  }

  function resultMarkup(result, position, escapeHtml) {
    const title = result.kind === "chapter"
      ? `${result.label}, ${result.questionCount} QCM`
      : `${result.label}, question ${result.questionIndex + 1}`;
    return `<button class="search-result" type="button" data-result-index="${position}">`
      + `<span><span class="result-meta">${escapeHtml(title)}</span>`
      + `<span class="result-question">${escapeHtml(questionText(result))}</span></span>`
      + '<span class="result-arrow" aria-hidden="true">→</span></button>';
  }

  function mount(options) {
    const { core, bank, elements, open } = options;
    const escapeHtml = core.escapeHtml;
    const index = buildIndex(bank, core);
    const state = { results: [], active: -1 };

    function buttons() {
      return [...elements.results.querySelectorAll("button[data-result-index]")];
    }

    function focusResult(position) {
      const list = buttons();
      if (!list.length) return;
      const next = Math.max(0, Math.min(position, list.length - 1));
      state.active = next;
      list[next].focus({ preventScroll: true });
      if (typeof list[next].scrollIntoView === "function") list[next].scrollIntoView({ block: "nearest" });
    }

    function render(query) {
      state.results = rank(index, query, core);
      state.active = -1;
      if (core.normalize(query).length < 2) {
        elements.status.textContent = "Saisissez au moins deux caractères pour lancer la recherche.";
        elements.results.innerHTML = "";
        return state.results;
      }
      if (!state.results.length) {
        elements.status.textContent = "Aucun résultat pour cette recherche.";
        elements.results.innerHTML = '<p class="empty-state">Essayez un autre mot-clé ou une notion plus générale.</p>';
        return state.results;
      }
      const chapters = state.results.filter((result) => result.kind === "chapter").length;
      const groups = group(state.results, core);
      elements.status.textContent = `${state.results.length} résultat${state.results.length > 1 ? "s" : ""}, `
        + `dont ${chapters} chapitre${chapters > 1 ? "s" : ""}, groupé${state.results.length > 1 ? "s" : ""} par parcours.`;
      let position = 0;
      elements.results.innerHTML = groups.map((entry) => {
        const markup = entry.items.map((result) => resultMarkup(result, position++, escapeHtml)).join("");
        const header = `<p class="result-meta">${escapeHtml(entry.course.name)}, ${entry.items.length} résultat${entry.items.length > 1 ? "s" : ""}</p>`;
        return `${header}${markup}`;
      }).join("");
      return state.results;
    }

    elements.results.addEventListener("click", (event) => {
      const target = event.target;
      const button = target && typeof target.closest === "function" ? target.closest("button[data-result-index]") : null;
      if (!button) return;
      const result = state.results[Number(button.dataset.resultIndex)];
      if (result) open(result);
    });

    elements.results.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusResult(state.active + 1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (state.active <= 0) elements.input.focus();
        else focusResult(state.active - 1);
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        elements.input.focus();
      }
    });

    elements.input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && state.results.length) {
        event.preventDefault();
        focusResult(0);
        return;
      }
      if (event.key === "Enter" && state.results.length) {
        event.preventDefault();
        open(state.results[0]);
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        elements.input.value = "";
        render("");
      }
    });

    return { render, rank: (query) => rank(index, query, core), index, results: () => state.results };
  }

  window.CahiersSearch = Object.freeze({
    chapterLabel,
    buildIndex,
    rank,
    group,
    mount,
    resultsLimit: RESULTS_LIMIT
  });
})();
