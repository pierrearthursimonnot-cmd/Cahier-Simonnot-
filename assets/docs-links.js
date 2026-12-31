"use strict";

const DOCS_LINKS_HOST = "docs.google.com";
const DOCS_LINKS_PATH = /^\/document\/d\/([A-Za-z0-9_-]{20,})\/?/;

function docsLinkNormalize(value) {
  const raw = String(value ?? "").trim();
  if (!raw || /[\s"'<>]/.test(raw)) return "";
  let parsed;
  try {
    parsed = new URL(raw);
  } catch (error) {
    return "";
  }
  if (parsed.protocol !== "https:") return "";
  if (parsed.hostname !== DOCS_LINKS_HOST) return "";
  const match = parsed.pathname.match(DOCS_LINKS_PATH);
  if (!match) return "";
  return `https://${DOCS_LINKS_HOST}/document/d/${match[1]}/preview`;
}

function docsLinkFor(courseId, chapterId, registry) {
  const source = registry || (typeof window !== "undefined" ? window.DOCS_LINKS : null);
  if (!source || typeof source !== "object") return "";
  const course = source[courseId];
  if (!course || typeof course !== "object") return "";
  return docsLinkNormalize(course[chapterId]);
}

function docsLinkCount(registry) {
  const source = registry || (typeof window !== "undefined" ? window.DOCS_LINKS : null);
  if (!source || typeof source !== "object") return 0;
  let total = 0;
  for (const course of Object.values(source)) {
    if (!course || typeof course !== "object") continue;
    for (const value of Object.values(course)) {
      if (docsLinkNormalize(value)) total += 1;
    }
  }
  return total;
}

function docsLinkRender(container, courseId, chapterId, label, document) {
  if (!container) return false;
  const target = typeof document !== "undefined" ? document : null;
  if (!target || typeof target.createElement !== "function") return false;
  const url = docsLinkFor(courseId, chapterId);
  if (!url) {
    container.textContent = "";
    return false;
  }
  container.textContent = "";
  const anchor = target.createElement("a");
  anchor.className = "button button-secondary docs-link";
  anchor.setAttribute("href", url);
  anchor.setAttribute("target", "_blank");
  anchor.setAttribute("rel", "noopener noreferrer");
  anchor.textContent = label || "Ouvrir le support Google Docs";
  container.appendChild(anchor);
  return true;
}

if (typeof window !== "undefined") {
  window.DOCS_LINKS = window.DOCS_LINKS || {};
  window.DocsLinks = Object.freeze({
    host: DOCS_LINKS_HOST,
    normalize: docsLinkNormalize,
    for: docsLinkFor,
    count: docsLinkCount,
    render: docsLinkRender
  });
}
