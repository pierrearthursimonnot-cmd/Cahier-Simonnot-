"use strict";

const YOUTUBE_LITE_ORIGIN = "https://www.youtube-nocookie.com";
const YOUTUBE_LITE_ID = /^[A-Za-z0-9_-]{11}$/;

function youtubeLiteIsValidId(value) {
  return YOUTUBE_LITE_ID.test(String(value ?? ""));
}

function youtubeLiteEmbedUrl(videoId) {
  if (!youtubeLiteIsValidId(videoId)) return "";
  return `${YOUTUBE_LITE_ORIGIN}/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
}

function youtubeLitePosterSvg() {
  return '<svg class="youtube-lite-poster" viewBox="0 0 32 32" aria-hidden="true" focusable="false">'
    + '<circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" stroke-width="1.5"></circle>'
    + '<path d="M13 10.5 22 16l-9 5.5z" fill="currentColor"></path>'
    + "</svg>";
}

function youtubeLiteIframe(document, videoId) {
  const url = youtubeLiteEmbedUrl(videoId);
  if (!url) return null;
  const iframe = document.createElement("iframe");
  iframe.className = "youtube-lite-frame";
  iframe.setAttribute("src", url);
  iframe.setAttribute("title", "Lecteur vidéo, chargé après votre clic");
  iframe.setAttribute("loading", "lazy");
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  iframe.setAttribute("allow", "accelerometer; encrypted-media; picture-in-picture");
  iframe.setAttribute("allowfullscreen", "true");
  return iframe;
}

function youtubeLiteMount(container, options = {}) {
  const document = options.document || (typeof globalThis !== "undefined" ? globalThis.document : null);
  if (!document || !container || typeof document.createElement !== "function") return null;
  const videoId = options.videoId;
  if (!youtubeLiteIsValidId(videoId)) return null;
  const label = String(options.label || "la capsule vidéo");
  container.textContent = "";
  const figure = document.createElement("figure");
  figure.className = "youtube-lite";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "youtube-lite-play";
  button.setAttribute("data-video-id", videoId);
  button.setAttribute("aria-label", `Lire ${label} dans le lecteur YouTube sans cookie`);
  button.innerHTML = `${youtubeLitePosterSvg()}<span class="youtube-lite-label">Lire ${label}</span>`;
  figure.appendChild(button);
  container.appendChild(figure);
  button.addEventListener("click", () => {
    const iframe = youtubeLiteIframe(document, videoId);
    if (!iframe) return;
    figure.textContent = "";
    figure.appendChild(iframe);
  });
  return { figure, button, videoId };
}

function youtubeLiteAutoMount(options = {}) {
  const document = options.document || (typeof globalThis !== "undefined" ? globalThis.document : null);
  if (!document || typeof document.querySelectorAll !== "function") return 0;
  let mounted = 0;
  for (const node of document.querySelectorAll("[data-youtube-id]")) {
    const container = document.createElement("div");
    container.className = "youtube-lite-slot";
    node.appendChild(container);
    if (youtubeLiteMount(container, {
      document,
      videoId: node.getAttribute("data-youtube-id"),
      label: node.getAttribute("data-youtube-label") || undefined
    })) {
      mounted += 1;
    }
  }
  return mounted;
}

if (typeof window !== "undefined") {
  window.YoutubeLite = Object.freeze({
    origin: YOUTUBE_LITE_ORIGIN,
    isValidId: youtubeLiteIsValidId,
    embedUrl: youtubeLiteEmbedUrl,
    posterSvg: youtubeLitePosterSvg,
    mount: youtubeLiteMount,
    autoMount: youtubeLiteAutoMount
  });
  window.addEventListener("DOMContentLoaded", () => youtubeLiteAutoMount());
}
