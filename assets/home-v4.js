/*
 * assets/home-v4.js : mise en page moderne de l'accueil (grille Bento)
 * Reprend les cartes rendues par home-v3.js et ajoute : bannière « Reprendre
 * ma session » (88 px réservés, anti-CLS), filtres par cycle, tuiles Bento
 * avec jauge de progression. Aucune requête réseau, lecture seule du stockage local.
 */
"use strict";

(function () {
  const CYCLE_LABELS = Object.freeze({
    tous: "Tous",
    lycee: "Lycée",
    bts: "BTS",
    superieur: "Supérieur"
  });

  const CYCLE_ORDER = Object.freeze(["tous", "lycee", "bts", "superieur"]);

  function cycleOf(courseId) {
    const id = String(courseId || "");
    if (id.startsWith("bts-")) return "bts";
    if (id.startsWith("sup-")) return "superieur";
    return "lycee";
  }

  function chapterIdsOf(bank, courseId) {
    const chapters = bank && bank[courseId];
    if (!chapters || typeof chapters !== "object") return [];
    return Object.keys(chapters).filter((chapterId) => Array.isArray(chapters[chapterId])).sort();
  }

  function masteryOf(progress, courseId, bank) {
    const ids = chapterIdsOf(bank, courseId);
    const entry = progress && progress.courses && progress.courses[courseId];
    const done = entry && Array.isArray(entry.chaptersCompleted)
      ? entry.chaptersCompleted.filter((chapterId) => ids.includes(chapterId)).length
      : 0;
    return { done, total: ids.length, ratio: ids.length ? done / ids.length : 0 };
  }

  function repriseTarget(progress, courses, bank) {
    let best = null;
    for (const course of courses || []) {
      const entry = progress && progress.courses && progress.courses[course.id];
      if (!entry || !entry.lastVisitedChapter) continue;
      const ids = chapterIdsOf(bank, course.id);
      if (ids.length && !ids.includes(entry.lastVisitedChapter)) continue;
      if (!best || (entry.updatedAt || 0) > (best.updatedAt || 0)) {
        best = {
          courseId: course.id,
          courseName: course.name,
          chapterId: entry.lastVisitedChapter,
          updatedAt: entry.updatedAt || 0
        };
      }
    }
    return best;
  }

  function chapterNumber(chapterId) {
    const value = parseInt(String(chapterId).replace(/\D/g, ""), 10);
    return Number.isFinite(value) ? value : 0;
  }

  function enhance(options) {
    const win = options.window;
    const doc = win.document;
    const core = win.CahiersCore;
    const courseList = doc.getElementById("course-list");
    if (!courseList || !core) return null;
    const bank = win.QUIZ_BANK || {};
    const escapeHtml = core.escapeHtml;
    let currentCycle = "tous";
    let bar = null;

    function loadProgress() {
      try {
        const raw = win.localStorage.getItem(core.storageKey);
        if (raw) {
          const parsed = core.validateProgress(JSON.parse(raw), bank);
          if (parsed) return parsed;
        }
        const legacy = win.localStorage.getItem(core.legacyStorageKey);
        if (legacy) {
          const migrated = core.migrateProgress(JSON.parse(legacy), bank);
          if (migrated) return migrated;
        }
      } catch (error) {
        return core.emptyProgress();
      }
      return core.emptyProgress();
    }

    function renderBar() {
      if (!bar) {
        bar = doc.createElement("div");
        bar.className = "home-v4-bar";
        courseList.parentElement.insertBefore(bar, courseList);
      }
      const reprise = repriseTarget(loadProgress(), core.courses, bank);
      const banner = reprise
        ? `<p class="reprise-title">Reprendre ma session</p>
           <a class="button button-gold reprise-link" href="cours.html?parcours=${escapeHtml(reprise.courseId)}#${escapeHtml(reprise.chapterId)}">Chapitre ${chapterNumber(reprise.chapterId)} · ${escapeHtml(reprise.courseName)}</a>`
        : `<p class="reprise-title">Aucune session en cours</p>
           <p class="reprise-hint">Lancez un chapitre depuis une tuile de parcours : il réapparaîtra ici.</p>`;
      const filters = CYCLE_ORDER.map((cycle) => {
        const active = cycle === currentCycle ? " is-active" : "";
        return `<button type="button" class="cycle-filter${active}" data-cycle="${cycle}" aria-pressed="${cycle === currentCycle}">${CYCLE_LABELS[cycle]}</button>`;
      }).join("");
      bar.innerHTML = `
        <aside class="reprise-banner" id="reprise-banner" aria-live="polite">${banner}</aside>
        <div class="cycle-filters" role="group" aria-label="Filtrer les parcours par cycle">${filters}</div>`;
      bar.querySelectorAll(".cycle-filter").forEach((button) => {
        button.addEventListener("click", () => {
          currentCycle = button.getAttribute("data-cycle");
          applyFilter();
          renderBar();
        });
      });
    }

    function applyFilter() {
      const cards = Array.from(courseList.querySelectorAll(".course-card"));
      let visibleIndex = 0;
      for (const card of cards) {
        const cycle = cycleOf(card.getAttribute("data-course"));
        const show = currentCycle === "tous" || cycle === currentCycle;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.style.gridColumn = visibleIndex === 0 ? "span 3" : "span 2";
          visibleIndex += 1;
        }
      }
    }

    function enhanceCards() {
      const progress = loadProgress();
      for (const card of courseList.querySelectorAll(".course-card")) {
        const courseId = card.getAttribute("data-course");
        const mastery = masteryOf(progress, courseId, bank);
        let gauge = card.querySelector(".tile-gauge");
        if (!gauge) {
          gauge = doc.createElement("div");
          gauge.className = "tile-gauge";
          gauge.setAttribute("role", "progressbar");
          gauge.setAttribute("aria-valuemin", "0");
          gauge.setAttribute("aria-valuemax", String(mastery.total));
          gauge.setAttribute("aria-label", `Progression de ${courseId}`);
          const fill = doc.createElement("div");
          fill.className = "tile-gauge-fill";
          gauge.appendChild(fill);
          const count = doc.createElement("span");
          count.className = "tile-count";
          card.appendChild(gauge);
          card.appendChild(count);
        }
        gauge.setAttribute("aria-valuenow", String(mastery.done));
        gauge.querySelector(".tile-gauge-fill").style.width = `${Math.round(mastery.ratio * 100)}%`;
        card.querySelector(".tile-count").textContent = `${mastery.done}/${mastery.total} acquis`;
      }
    }

    function refresh() {
      renderBar();
      enhanceCards();
      applyFilter();
    }

    renderBar();
    enhanceCards();
    applyFilter();

    const observer = new win.MutationObserver(() => {
      enhanceCards();
      applyFilter();
    });
    observer.observe(courseList, { childList: true });
    win.addEventListener(core.progressEvent, refresh);

    return { refresh, applyFilter };
  }

  window.HomeV4 = Object.freeze({
    CYCLE_LABELS,
    CYCLE_ORDER,
    cycleOf,
    chapterIdsOf,
    masteryOf,
    repriseTarget,
    enhance
  });

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("DOMContentLoaded", () => {
      window.HomeV4.enhance({ window });
    });
  }
})();
