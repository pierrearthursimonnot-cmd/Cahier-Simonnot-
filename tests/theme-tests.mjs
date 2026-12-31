import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

function storage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => {
      data.set(key, String(value));
    },
    removeItem: (key) => {
      data.delete(key);
    },
    size: () => data.size
  };
}

function page(stored = {}) {
  const attributes = new Map();
  const label = { textContent: "" };
  const button = {
    attributes: new Map(),
    handler: null,
    setAttribute(name, value) {
      this.attributes.set(name, String(value));
    },
    addEventListener(type, handler) {
      if (type === "click") this.handler = handler;
    },
    querySelector() {
      return label;
    }
  };
  const documentElement = {
    getAttribute: (name) => (attributes.has(name) ? attributes.get(name) : null),
    setAttribute: (name, value) => attributes.set(name, String(value)),
    removeAttribute: (name) => attributes.delete(name)
  };
  const document = {
    documentElement,
    readyState: "complete",
    querySelectorAll: (selector) => (selector === "[data-theme-toggle]" ? [button] : []),
    addEventListener() {}
  };
  const window = { localStorage: storage(stored) };
  const sandbox = { window, document };
  vm.createContext(sandbox);
  vm.runInContext(read("assets/theme.js"), sandbox, { filename: "theme.js" });
  return { theme: sandbox.window.CahiersTheme, window, button, label, attributes };
}

function tokens(css, marker) {
  const index = css.indexOf(marker);
  assert.notEqual(index, -1, `Bloc de jetons introuvable : ${marker}`);
  const open = css.indexOf("{", index);
  const close = css.indexOf("}", open);
  const values = {};
  for (const line of css.slice(open + 1, close).split("\n")) {
    const match = line.match(/^\s*(--[\w-]+):\s*(.+);$/);
    if (match) values[match[1]] = match[2].trim();
  }
  return values;
}

test("Le thème propose les trois modes attendus et leurs libellés", () => {
  const { theme } = page();
  assert.deepEqual([...theme.modes], ["auto", "light", "dark"]);
  assert.equal(theme.storageKey, "portail_acad_theme");
  assert.deepEqual({ ...theme.labels }, {
    auto: "Thème automatique",
    light: "Thème clair",
    dark: "Thème sombre"
  });
});

test("Sans préférence enregistrée, la page suit le réglage du système", () => {
  const { theme, attributes, label, button } = page();
  assert.equal(theme.read(), "auto");
  assert.equal(attributes.has("data-theme"), false);
  assert.equal(label.textContent, "Thème automatique");
  assert.equal(button.attributes.get("data-theme-mode"), "auto");
});

test("Le bouton parcourt automatique, clair, sombre puis revient", () => {
  const { theme, attributes, label, button } = page();
  const expected = ["light", "dark", "auto", "light"];
  for (const mode of expected) {
    button.handler();
    assert.equal(theme.current(), mode);
    if (mode === "auto") assert.equal(attributes.has("data-theme"), false);
    else assert.equal(attributes.get("data-theme"), mode);
    assert.equal(label.textContent, theme.labels[mode]);
    assert.equal(button.attributes.get("data-theme-mode"), mode);
  }
});

test("La préférence est conservée et relue au chargement suivant", () => {
  const first = page();
  first.theme.set("dark");
  assert.equal(first.window.localStorage.getItem("portail_acad_theme"), "dark");
  const second = page({ portail_acad_theme: "dark" });
  assert.equal(second.attributes.get("data-theme"), "dark");
  assert.equal(second.label.textContent, "Thème sombre");
  const third = page({ portail_acad_theme: "inconnu" });
  assert.equal(third.attributes.has("data-theme"), false);
  assert.equal(third.theme.read(), "auto");
});

test("Une préférence illisible ne casse pas le chargement", () => {
  const { theme } = page();
  theme.set("bizarre");
  assert.equal(theme.current(), "auto");
  const broken = page();
  broken.window.localStorage.getItem = () => {
    throw new Error("stockage refusé");
  };
  assert.equal(theme.read(), "auto");
});

test("Le thème clair réutilise les jetons de base et le sombre reste aligné sur le réglage système", () => {
  const css = read("assets/styles.css");
  const base = tokens(css, ":root {");
  const media = tokens(css, "@media (prefers-color-scheme: dark)");
  const dark = tokens(css, ':root[data-theme="dark"] {');
  assert.deepEqual(dark, media, "Les deux écritures du thème sombre doivent rester identiques");
  assert.ok(Object.keys(base).length >= 16, "Jeu de jetons de couleur incomplet");
  assert.ok(Object.keys(dark).length >= 16, "Jeu de jetons sombres incomplet");
  assert.notEqual(dark["--ink"], base["--ink"], "Le thème sombre doit réellement inverser l'encre");
  assert.ok(
    css.includes("@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {"),
    "Le réglage système ne doit s'appliquer qu'en mode automatique"
  );
  assert.ok(css.includes(':root[data-theme="light"] {\n  color-scheme: light;\n}'));
  assert.ok(css.includes(':root[data-theme="dark"] {\n  color-scheme: dark;'));
});

test("L'impression neutralise les jetons quel que soit le thème choisi", () => {
  const css = read("assets/styles.css");
  const print = css.slice(css.indexOf("@media print"));
  assert.ok(print.includes(':root,\n  :root[data-theme="light"],\n  :root[data-theme="dark"] {'));
  assert.ok(print.includes("--ink: #000000;"));
});

test("Les pages interactives offrent le sélecteur de thème", () => {
  for (const page of ["index.html", "tableau-de-bord.html"]) {
    const html = read(page);
    assert.ok(html.includes('<script src="assets/theme.js"></script>'), `theme.js absent de ${page}`);
    assert.ok(html.includes("data-theme-toggle"), `Bouton de thème absent de ${page}`);
    assert.ok(html.includes("<span data-theme-label>"), `Libellé de thème absent de ${page}`);
    assert.match(html, /script-src 'self'/, `CSP incompatible avec theme.js : ${page}`);
    const head = html.slice(0, html.indexOf("</head>"));
    assert.ok(head.includes("assets/theme.js"), `theme.js doit être chargé dans l'en-tête de ${page}`);
  }
});

test("Les pages sans script le restent, y compris la page hors ligne", () => {
  for (const page of ["offline.html", "mentions-legales.html", "bts-cejm.html", "bts-ndrc.html", "bts-sam.html"]) {
    const html = read(page);
    assert.ok(!html.includes("data-theme-toggle"), `Le sélecteur ne doit pas être ajouté à ${page}`);
    assert.ok(!html.includes("assets/theme.js"), `theme.js ne doit pas être ajouté à ${page}`);
  }
  assert.match(read("offline.html"), /script-src 'none'/);
  assert.match(read("mentions-legales.html"), /script-src 'none'/);
});

test("Le service worker précache le module de thème", () => {
  const source = read("sw.js");
  assert.ok(source.includes('"assets/theme.js"'));
  assert.ok(source.includes('"assets/styles.css"'));
});

test("Le lecteur se pilote au clavier et ferme sur Échap", () => {
  const source = read("assets/home-v3.js");
  assert.ok(source.includes('event.key === "Escape"'));
  assert.ok(source.includes('event.key === "ArrowRight"'));
  assert.ok(source.includes('event.key === "ArrowLeft"'));
  assert.ok(source.includes('tag === "INPUT"'), "Les flèches doivent rester au champ de saisie actif");
  assert.ok(source.includes("function readerMove("));
  assert.ok(source.includes('class="reader-question" tabindex="-1"'), "Le titre doit recevoir le focus");
});

test("Le sélecteur de thème reste accessible", () => {
  const css = read("assets/styles.css");
  const rule = css.slice(css.indexOf(".theme-toggle {"));
  assert.ok(rule.startsWith(".theme-toggle {\n  border-color: var(--border);"));
  const html = read("index.html");
  assert.match(html, /<button class="button theme-toggle" type="button" data-theme-toggle[^>]*title="Thème automatique">/);
  assert.ok(html.includes('aria-hidden="true"'), "L'icône du thème doit être décorative");
  assert.ok(css.includes(".theme-toggle svg {\n  width: 20px;\n  height: 20px;\n}"));
});
