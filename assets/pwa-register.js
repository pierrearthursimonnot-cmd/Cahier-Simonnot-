"use strict";

if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      document.documentElement.setAttribute("data-pwa", "indisponible");
    });
  });
}
