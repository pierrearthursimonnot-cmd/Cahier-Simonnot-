"use strict";

(function () {
  const MODES = Object.freeze(["auto", "light", "dark"]);
  const STORAGE_KEY = "portail_acad_theme";
  const LABELS = Object.freeze({
    auto: "Thème automatique",
    light: "Thème clair",
    dark: "Thème sombre"
  });
  const NEXT = Object.freeze({ auto: "light", light: "dark", dark: "auto" });

  function themeRead() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return MODES.includes(stored) ? stored : "auto";
    } catch (error) {
      return "auto";
    }
  }

  function themeApply(mode) {
    const resolved = MODES.includes(mode) ? mode : "auto";
    const root = document.documentElement;
    if (resolved === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", resolved);
    for (const button of document.querySelectorAll("[data-theme-toggle]")) {
      button.setAttribute("data-theme-mode", resolved);
      button.setAttribute("title", LABELS[resolved]);
      const label = button.querySelector("[data-theme-label]");
      if (label) label.textContent = LABELS[resolved];
    }
    return resolved;
  }

  function themeSet(mode) {
    const resolved = themeApply(mode);
    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch (error) {
      return resolved;
    }
    return resolved;
  }

  function themeCurrent() {
    return document.documentElement.getAttribute("data-theme") || "auto";
  }

  function themeBind() {
    for (const button of document.querySelectorAll("[data-theme-toggle]")) {
      button.addEventListener("click", () => {
        themeSet(NEXT[themeCurrent()]);
      });
    }
    themeApply(themeRead());
  }

  themeApply(themeRead());

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", themeBind);
  else themeBind();

  window.CahiersTheme = Object.freeze({
    modes: MODES,
    storageKey: STORAGE_KEY,
    labels: LABELS,
    next: NEXT,
    read: themeRead,
    apply: themeApply,
    set: themeSet,
    current: themeCurrent
  });
})();
