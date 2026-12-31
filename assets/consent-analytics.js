"use strict";

const CONSENT_STORAGE_KEY = "cahiers-consent-analytics-v1";
const CONSENT_ANALYTICS_PAGES = ["index.html", "mentions-legales.html"];

function consentPageName(pathname) {
  const raw = String(pathname ?? "");
  const clean = raw.split("?")[0].split("#")[0];
  const last = clean.split("/").filter(Boolean).pop();
  if (!last) return "index.html";
  return last;
}

function consentPageAllowsAnalytics(pathname) {
  return CONSENT_ANALYTICS_PAGES.includes(consentPageName(pathname));
}

function consentHasConsent(candidate) {
  const storage = candidate || (typeof window !== "undefined" ? window.localStorage : null);
  if (!storage || typeof storage.getItem !== "function") return false;
  try {
    const raw = storage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed && parsed.analytics === true);
  } catch (error) {
    return false;
  }
}

function consentWrite(candidate, granted) {
  const storage = candidate || (typeof window !== "undefined" ? window.localStorage : null);
  if (!storage || typeof storage.setItem !== "function") return false;
  try {
    storage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({
      analytics: granted === true,
      updatedAt: new Date().toISOString()
    }));
    return true;
  } catch (error) {
    return false;
  }
}

function consentDecide(candidate, pathname) {
  const page = consentPageName(pathname);
  if (!consentPageAllowsAnalytics(page)) return { allowed: false, reason: "page-eleve", page };
  if (!consentHasConsent(candidate)) return { allowed: false, reason: "sans-consentement", page };
  return { allowed: true, reason: "consentement-explicite", page };
}

function consentAcceptableUrl(tagUrl) {
  const value = String(tagUrl ?? "").trim();
  if (!value) return false;
  if (/[\s"'<>]/.test(value)) return false;
  return /^https:\/\/[a-z0-9.-]+\//i.test(value);
}

function consentLoad(candidate, tagUrl, pathname) {
  const target = pathname || (typeof window !== "undefined" ? window.location.pathname : "");
  const decision = consentDecide(candidate, target);
  if (!decision.allowed) return decision;
  if (!consentAcceptableUrl(tagUrl)) return { allowed: false, reason: "url-refusee", page: decision.page };
  const document = typeof globalThis !== "undefined" ? globalThis.document : null;
  if (!document || typeof document.createElement !== "function") {
    return { allowed: false, reason: "sans-document", page: decision.page };
  }
  const script = document.createElement("script");
  script.setAttribute("src", String(tagUrl).trim());
  script.setAttribute("async", "true");
  document.head.appendChild(script);
  return { allowed: true, reason: decision.reason, page: decision.page };
}

if (typeof window !== "undefined") {
  window.CahiersConsent = Object.freeze({
    storageKey: CONSENT_STORAGE_KEY,
    allowedPages: CONSENT_ANALYTICS_PAGES,
    pageName: consentPageName,
    pageAllowsAnalytics: consentPageAllowsAnalytics,
    hasConsent: consentHasConsent,
    grant: (storage) => consentWrite(storage, true),
    revoke: (storage) => consentWrite(storage, false),
    decide: consentDecide,
    acceptableUrl: consentAcceptableUrl,
    load: consentLoad
  });
}
