import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const ORIGIN = "http://127.0.0.1:8000";

function makeResponse(url) {
  return { url, ok: true, clone() { return this; } };
}

function makeCache(store) {
  return {
    async addAll(urls) {
      for (const url of urls) store.set(url, makeResponse(`${ORIGIN}/${url}`));
    },
    async put(request, response) {
      store.set(request.url, response);
    },
    async match(request) {
      return store.get(request.url || request) || null;
    }
  };
}

class FakeCaches {
  constructor() {
    this.stores = new Map();
  }
  async open(name) {
    if (!this.stores.has(name)) this.stores.set(name, new Map());
    return makeCache(this.stores.get(name));
  }
  async keys() {
    return [...this.stores.keys()];
  }
  async delete(name) {
    return this.stores.delete(name);
  }
  async match(request) {
    const url = request && request.url ? request.url : request;
    for (const store of this.stores.values()) {
      if (store.has(url)) return store.get(url);
      for (const [key, value] of store.entries()) {
        if (url.endsWith(key)) return value;
      }
    }
    return null;
  }
}

function loadServiceWorker() {
  const handlers = {};
  const calls = { fetch: [], served: [] };
  const caches = new FakeCaches();
  const sandbox = {
    self: {
      location: { origin: ORIGIN },
      addEventListener: (type, handler) => {
        handlers[type] = handler;
      },
      skipWaiting: async () => {},
      clients: { claim: async () => {} }
    },
    caches,
    fetch: async (request) => {
      calls.fetch.push(request.url);
      if (request.url.includes("hors-ligne")) throw new Error("réseau indisponible");
      return makeResponse(request.url);
    },
    Response: { error: () => ({ ok: false, url: "error" }) },
    console
  };
  const source = `${read("sw.js")}\n;globalThis.__meta = { CACHE_NAME, PRECACHE_ASSETS, CACHE_VERSION, OFFLINE_URL };`;
  vm.runInNewContext(source, sandbox, { filename: "sw.js" });
  return { handlers, calls, caches, meta: sandbox.__meta, sandbox };
}

test("Le cache du service worker reste versionné et léger", () => {
  const { meta } = loadServiceWorker();
  assert.match(meta.CACHE_NAME, /^cahiers-shell-v\d+$/);
  assert.equal(meta.CACHE_NAME, `cahiers-shell-${meta.CACHE_VERSION}`);
  assert.ok(meta.PRECACHE_ASSETS.includes(meta.OFFLINE_URL));
  assert.ok(meta.PRECACHE_ASSETS.includes("index.html"));
  assert.ok(meta.PRECACHE_ASSETS.includes("manifest.webmanifest"));
  assert.ok(!meta.PRECACHE_ASSETS.some((asset) => asset.includes("quiz-bts")), "La banque doit être mise en cache à l’usage");
  let bytes = 0;
  for (const asset of meta.PRECACHE_ASSETS) {
    const file = asset === "./" ? "index.html" : asset;
    assert.ok(fs.existsSync(path.join(root, file)), `Fichier absent du précache: ${asset}`);
    bytes += fs.statSync(path.join(root, file)).size;
  }
  assert.ok(bytes < 170 * 1024, `Précache trop lourd: ${bytes} octets`); // 150 Ko + marge pour le lecteur 4 temps
});

test("L’installation précache l’app-shell et l’activation purge les anciens caches", async () => {
  const { handlers, caches, meta } = loadServiceWorker();
  const waits = [];
  handlers.install({ waitUntil: (promise) => waits.push(promise) });
  await Promise.all(waits);
  const shell = caches.stores.get(meta.CACHE_NAME);
  assert.equal(shell.size, meta.PRECACHE_ASSETS.length);
  caches.stores.set("cahiers-shell-v0", new Map([["index.html", makeResponse("old")]]));
  const activation = [];
  handlers.activate({ waitUntil: (promise) => activation.push(promise) });
  await Promise.all(activation);
  assert.deepEqual([...caches.stores.keys()], [meta.CACHE_NAME]);
});

test("Une navigation hors ligne retombe sur la page de repli", async () => {
  const { handlers, waits } = loadServiceWorker();
  const ready = [];
  handlers.install({ waitUntil: (promise) => ready.push(promise) });
  await Promise.all(ready);
  let captured = null;
  const event = {
    request: { method: "GET", mode: "navigate", url: `${ORIGIN}/hors-ligne.html` },
    respondWith: (promise) => {
      captured = promise;
    }
  };
  handlers.fetch(event);
  const response = await captured;
  assert.equal(response.ok, true);
  assert.ok(String(response.url).includes("offline.html"));
});

test("Les ressources déjà en cache sont servies sans réseau", async () => {
  const { handlers, calls, caches, meta } = loadServiceWorker();
  const ready = [];
  handlers.install({ waitUntil: (promise) => ready.push(promise) });
  await Promise.all(ready);
  const request = { method: "GET", mode: "cors", url: `${ORIGIN}/assets/site-core.js` };
  let captured = null;
  handlers.fetch({ request, respondWith: (promise) => { captured = promise; } });
  await captured;
  assert.equal(calls.fetch.length, 0, "Aucun appel réseau pour une ressource précachée");
  assert.ok(caches.stores.get(meta.CACHE_NAME).size >= meta.PRECACHE_ASSETS.length);
  const unknown = { method: "GET", mode: "cors", url: `${ORIGIN}/assets/inconnu.js` };
  handlers.fetch({ request: unknown, respondWith: (promise) => { captured = promise; } });
  const response = await captured;
  assert.equal(response.ok, true);
  assert.equal(calls.fetch.length, 1);
});

test("Le service worker ignore les requêtes non sûres ou hors origine", () => {
  const { handlers } = loadServiceWorker();
  let called = 0;
  handlers.fetch({ request: { method: "POST", mode: "navigate", url: `${ORIGIN}/index.html` }, respondWith: () => { called += 1; } });
  handlers.fetch({ request: { method: "GET", mode: "cors", url: "https://exemple.invalid/x.js" }, respondWith: () => { called += 1; } });
  assert.equal(called, 0);
});

test("Le manifeste et l’icône sont locaux et complets", () => {
  const manifest = JSON.parse(read("manifest.webmanifest"));
  assert.equal(manifest.lang, "fr");
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.name.length > 10);
  assert.ok(manifest.start_url);
  assert.ok(!/^https?:/i.test(manifest.start_url));
  assert.match(manifest.theme_color, /^#[0-9a-f]{6}$/i);
  assert.ok(manifest.icons.length >= 1);
  for (const icon of manifest.icons) {
    assert.ok(!/^https?:/i.test(icon.src), "Icône externe interdite");
    assert.ok(fs.existsSync(path.join(root, icon.src)), `Icône absente: ${icon.src}`);
    assert.equal(icon.type, "image/svg+xml");
  }
  const icon = read("assets/icon.svg");
  assert.ok(icon.startsWith("<svg"));
  assert.ok(icon.includes("viewBox="));
});

test("Le rechargement hors ligne et l’enregistrement du service worker sont câblés", () => {
  const offline = read("offline.html");
  assert.equal((offline.match(/<h1[\s>]/g) || []).length, 1);
  assert.ok(offline.includes('name="robots" content="noindex, nofollow"'));
  assert.ok(!/<script/i.test(offline), "Aucun script dans la page de repli");
  assert.ok(offline.includes('href="index.html"'));
  for (const reference of [...offline.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1])) {
    assert.ok(fs.existsSync(path.join(root, reference)), `Fichier absent: ${reference}`);
  }
  const register = read("assets/pwa-register.js");
  assert.ok(register.includes('"serviceWorker" in navigator'));
  assert.ok(register.includes('register("sw.js")'));
  assert.ok(!/https?:\/\//i.test(register));
  const index = read("index.html");
  assert.ok(index.includes('<link rel="manifest" href="manifest.webmanifest">'));
  assert.ok(index.includes('name="theme-color"'));
  assert.ok(index.includes('src="assets/pwa-register.js"'));
  assert.ok(index.includes("connect-src 'none'"));
});

test("Le bandeau hors ligne annonce l’état du réseau en aria-live", () => {
  const handlers = {};
  const created = [];
  const document = {
    readyState: "complete",
    body: { appendChild: (element) => created.push(element) },
    documentElement: { setAttribute() {} },
    addEventListener() {},
    getElementById: (id) => (id === "pwa-status" && created.length ? created[0] : null),
    createElement: () => ({
      id: "",
      className: "",
      textContent: "",
      hidden: true,
      attributes: {},
      setAttribute(name, value) {
        this.attributes[name] = String(value);
      }
    })
  };
  const window = {
    addEventListener: (type, handler) => {
      handlers[type] = handler;
    },
    setTimeout: () => 1,
    clearTimeout() {}
  };
  const sandbox = { window, document, navigator: { onLine: false } };
  vm.createContext(sandbox);
  vm.runInContext(read("assets/pwa-register.js"), sandbox, { filename: "pwa-register.js" });
  assert.equal(created.length, 1, "Un seul bandeau doit être créé");
  const banner = created[0];
  assert.equal(banner.className, "pwa-banner");
  assert.equal(banner.attributes.role, "status");
  assert.equal(banner.attributes["aria-live"], "polite");
  assert.equal(banner.hidden, false);
  assert.match(banner.textContent, /hors ligne/);
  handlers.online();
  assert.match(banner.textContent, /Connexion rétablie/);
  handlers.offline();
  assert.match(banner.textContent, /hors ligne/);
  assert.ok(read("assets/styles.css").includes(".pwa-banner {"));
  const print = read("assets/styles.css").slice(read("assets/styles.css").indexOf("@media print"));
  assert.ok(print.includes(".pwa-banner"), "Le bandeau ne doit pas s’imprimer");
});
