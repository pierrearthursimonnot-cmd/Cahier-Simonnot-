"use strict";

const CACHE_VERSION = "v1";
const CACHE_NAME = `cahiers-shell-${CACHE_VERSION}`;
const OFFLINE_URL = "offline.html";
const PRECACHE_ASSETS = [
  "./",
  "index.html",
  "offline.html",
  "mentions-legales.html",
  "confidentialite.html",
  "accessibilite.html",
  "plan-du-site.html",
  "glossaire.html",
  "methodologie.html",
  "manifest.webmanifest",
  "assets/styles.css",
  "assets/site-core.js",
  "assets/home-v3.js",
  "assets/search-index.js",
  "assets/theme.js",
  "assets/glossaire.js",
  "assets/pwa-register.js",
  "assets/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(PRECACHE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function cacheResponse(request, response) {
  if (response && response.ok) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }
  return response;
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  return cacheResponse(request, await fetch(request));
}

async function networkFirst(request) {
  try {
    return cacheResponse(request, await fetch(request));
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;
    const offline = await caches.match(OFFLINE_URL);
    return offline || Response.error();
  }
}

self.addEventListener("message", (event) => {
  const data = event && event.data ? event.data : {};
  if (data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  if (!request.url.startsWith(self.location.origin)) return;
  event.respondWith(request.mode === "navigate" ? networkFirst(request) : cacheFirst(request));
});
