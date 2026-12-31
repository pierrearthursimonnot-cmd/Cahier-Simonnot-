"use strict";

(function () {
  const OFFLINE_MESSAGE = "Vous êtes hors ligne. Les pages déjà consultées restent accessibles.";
  const ONLINE_MESSAGE = "Connexion rétablie.";
  let timer = null;

  function statusElement() {
    const existing = document.getElementById("pwa-status");
    if (existing) return existing;
    const element = document.createElement("p");
    element.id = "pwa-status";
    element.className = "pwa-banner";
    element.setAttribute("role", "status");
    element.setAttribute("aria-live", "polite");
    element.hidden = true;
    document.body.appendChild(element);
    return element;
  }

  function announce(message, persistent = false) {
    if (!document.body) return;
    const element = statusElement();
    window.clearTimeout(timer);
    element.textContent = message;
    element.hidden = !message;
    if (!message || persistent) return;
    timer = window.setTimeout(() => {
      element.textContent = "";
      element.hidden = true;
    }, 5000);
  }

  function watchNetwork() {
    announce(navigator.onLine === false ? OFFLINE_MESSAGE : "", true);
    window.addEventListener("offline", () => announce(OFFLINE_MESSAGE, true));
    window.addEventListener("online", () => announce(ONLINE_MESSAGE));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watchNetwork);
  else watchNetwork();

  if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        document.documentElement.setAttribute("data-pwa", "indisponible");
      });
    });
  }
})();
