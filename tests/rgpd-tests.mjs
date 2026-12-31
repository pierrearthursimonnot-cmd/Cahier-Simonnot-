import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function fakeNode(tagName) {
  const node = {
    tagName,
    className: "",
    children: [],
    attributes: {},
    listeners: {},
    _html: "",
    setAttribute(name, value) {
      this.attributes[name] = String(value);
    },
    getAttribute(name) {
      return this.attributes[name] ?? null;
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    addEventListener(type, handler) {
      this.listeners[type] = handler;
    },
    click() {
      if (this.listeners.click) this.listeners.click();
    },
    get textContent() {
      return this._text || "";
    },
    set textContent(value) {
      this._text = String(value);
      this.children = [];
      this._html = "";
    }
  };
  Object.defineProperty(node, "innerHTML", {
    get() {
      return this._html;
    },
    set(value) {
      this._html = String(value);
    }
  });
  return node;
}

function fakeDocument() {
  const head = fakeNode("head");
  return {
    head,
    createElement: (tagName) => fakeNode(tagName),
    querySelectorAll: () => []
  };
}

function loadModules() {
  const sandbox = { window: { addEventListener() {} }, console };
  vm.createContext(sandbox);
  vm.runInContext(read("assets/youtube-lite-rgpd.js"), sandbox, { filename: "youtube-lite-rgpd.js" });
  vm.runInContext(read("assets/consent-analytics.js"), sandbox, { filename: "consent-analytics.js" });
  return { youtube: sandbox.window.YoutubeLite, consent: sandbox.window.CahiersConsent };
}

const { youtube, consent } = loadModules();
const plain = (value) => JSON.parse(JSON.stringify(value));

function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    dump: () => Object.fromEntries(map)
  };
}

test("La façade YouTube ne référence aucune miniature externe", () => {
  assert.equal(youtube.origin, "https://www.youtube-nocookie.com");
  assert.ok(youtube.isValidId("AbCdEf12345"));
  assert.equal(youtube.isValidId("court"), false);
  assert.equal(youtube.isValidId(""), false);
  const url = youtube.embedUrl("AbCdEf12345");
  assert.ok(url.startsWith("https://www.youtube-nocookie.com/embed/AbCdEf12345?"));
  assert.equal(youtube.embedUrl("trop-court"), "");
  const poster = youtube.posterSvg();
  assert.ok(poster.startsWith("<svg"));
  assert.ok(!/https?:\/\//i.test(poster));
  for (const file of ["assets/youtube-lite-rgpd.js"]) {
    const source = read(file);
    assert.ok(!source.includes("i.ytimg.com"), "Miniature externe interdite");
    assert.ok(!source.includes("youtube.com/embed"), "Le domaine avec cookie est interdit");
    assert.ok(!/youtube\.com(?!-nocookie)/.test(source), "Le domaine avec cookie est interdit");
    assert.ok(!source.includes("\u2014"));
  }
});

test("Aucune iframe n’est injectée avant le clic de l’élève", () => {
  const document = fakeDocument();
  const container = fakeNode("div");
  const mounted = youtube.mount(container, { document, videoId: "AbCdEf12345", label: "la capsule SES" });
  assert.ok(mounted);
  assert.equal(container.children.length, 1);
  const figure = container.children[0];
  assert.equal(figure.tagName, "figure");
  assert.equal(figure.children.length, 1);
  const button = figure.children[0];
  assert.equal(button.tagName, "button");
  assert.ok(button.getAttribute("aria-label").includes("sans cookie"));
  assert.equal(figure.children.some((child) => child.tagName === "iframe"), false);
  assert.ok(!JSON.stringify(figure.children.map((child) => child.attributes)).includes("youtube"));
  button.click();
  assert.equal(figure.children.length, 1);
  const iframe = figure.children[0];
  assert.equal(iframe.tagName, "iframe");
  assert.ok(iframe.getAttribute("src").startsWith("https://www.youtube-nocookie.com/embed/AbCdEf12345?"));
  assert.equal(iframe.getAttribute("loading"), "lazy");
  assert.equal(iframe.getAttribute("referrerpolicy"), "strict-origin-when-cross-origin");
  assert.equal(youtube.mount(fakeNode("div"), { document, videoId: "x" }), null);
  assert.equal(youtube.mount(fakeNode("div"), { videoId: "AbCdEf12345" }), null);
});

test("Les pages élèves n’autorisent jamais l’analytique", () => {
  assert.equal(consent.pageAllowsAnalytics("/"), true);
  assert.equal(consent.pageAllowsAnalytics("/index.html"), true);
  assert.equal(consent.pageAllowsAnalytics("/mentions-legales.html"), true);
  assert.equal(consent.pageAllowsAnalytics("/mentions-legales.html?x=1#y"), true);
  assert.equal(consent.pageAllowsAnalytics("/bts-cejm.html"), false);
  assert.equal(consent.pageAllowsAnalytics("/tableau-de-bord.html"), false);
  assert.equal(consent.pageAllowsAnalytics("/cours/ses-seconde.html"), false);
});

test("Le coupe-circuit exige un consentement explicite et une page autorisée", () => {
  const storage = memoryStorage();
  assert.equal(consent.hasConsent(storage), false);
  assert.deepEqual(plain(consent.decide(storage, "/index.html")), { allowed: false, reason: "sans-consentement", page: "index.html" });
  assert.equal(consent.grant(storage), true);
  assert.equal(consent.hasConsent(storage), true);
  assert.deepEqual(plain(consent.decide(storage, "/index.html")), { allowed: true, reason: "consentement-explicite", page: "index.html" });
  assert.deepEqual(plain(consent.decide(storage, "/bts-cejm.html")), { allowed: false, reason: "page-eleve", page: "bts-cejm.html" });
  assert.equal(consent.revoke(storage), true);
  assert.equal(consent.hasConsent(storage), false);
  const broken = memoryStorage({ [consent.storageKey]: "{invalide" });
  assert.equal(consent.hasConsent(broken), false);
  assert.equal(consent.hasConsent(memoryStorage({ [consent.storageKey]: JSON.stringify({ analytics: "oui" }) })), false);
});

test("Le chargement de balise refuse les URL douteuses et les pages élèves", () => {
  assert.equal(consent.acceptableUrl("https://analytics.exemple.fr/gtm.js"), true);
  assert.equal(consent.acceptableUrl("http://exemple.fr/x.js"), false);
  assert.equal(consent.acceptableUrl("javascript:alert(1)"), false);
  assert.equal(consent.acceptableUrl('https://exemple.fr/x.js" onload="x'), false);
  assert.equal(consent.acceptableUrl("  "), false);
  const refused = consent.load(memoryStorage(), "https://analytics.exemple.fr/gtm.js", "/bts-cejm.html");
  assert.equal(refused.allowed, false);
  assert.equal(refused.reason, "page-eleve");
  const storage = memoryStorage();
  consent.grant(storage);
  const blocked = consent.load(storage, "javascript:alert(1)", "/index.html");
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.reason, "url-refusee");
});

test("Le module d’analytique ne contient aucune balise ni identifiant en dur", () => {
  const source = read("assets/consent-analytics.js");
  assert.ok(!/https?:\/\//i.test(source), "Aucune URL d’analytique en dur");
  assert.ok(!/GTM-[A-Z0-9]+/i.test(source), "Aucun identifiant de conteneur en dur");
  assert.ok(!/document\.write/.test(source));
  assert.ok(source.includes("cahiers-consent-analytics-v1"));
  assert.ok(!source.includes("\u2014"));
});
