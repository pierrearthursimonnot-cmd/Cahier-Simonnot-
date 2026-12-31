import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const sandbox = { window: { addEventListener() {} } };
vm.createContext(sandbox);
for (const file of ["assets/quiz-bts.js", "assets/site-core.js", "assets/student-passport.js", "assets/dashboard-app.js"]) {
  vm.runInContext(read(file), sandbox, { filename: path.basename(file) });
}
const core = sandbox.window.CahiersCore;
const passport = sandbox.window.StudentPassport;
const dashboard = sandbox.window.CahiersDashboard;
const bank = sandbox.window.QUIZ_BANK;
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

test("Le code de progression fait un aller-retour sans perte", () => {
  const scores = { "bts-cejm": { ch01: 9, ch02: 6, ch12: 10 }, "bts-sam": { ch01: 7 } };
  const code = passport.encode(scores);
  assert.match(code, /^[A-Za-z0-9_-]+$/);
  assert.ok(code.length < 200, `Code trop long: ${code.length}`);
  const decoded = passport.decode(code);
  assert.equal(decoded.ok, true);
  assert.deepEqual(plain(decoded.scores), scores);
  assert.equal(passport.encode({}), "");
  assert.deepEqual(plain(passport.decode("")), { ok: false, error: "code-vide" });
});

test("Le CRC16 rejette toute altération du code", () => {
  const code = passport.encode({ "bts-cejm": { ch01: 9, ch02: 6 } });
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  let rejections = 0;
  for (let index = 0; index < code.length; index += 1) {
    const replacement = alphabet[(alphabet.indexOf(code[index]) + 7) % alphabet.length];
    const altered = code.slice(0, index) + replacement + code.slice(index + 1);
    if (!passport.decode(altered).ok) rejections += 1;
  }
  assert.equal(rejections, code.length, "Chaque caractère altéré doit être rejeté");
  assert.equal(passport.decode(code.slice(0, -2)).ok, false);
  assert.equal(passport.decode(`${code}AA`).ok, false);
  assert.equal(passport.decode("abc").ok, false);
});

test("Les scores hors bornes et les identifiants invalides sont écartés", () => {
  const clean = passport.readScores({
    "bts-cejm": { ch01: 11, ch02: 0, ch03: "8", ch04: 4, ch99x: 5 },
    "BTS MAJUSCULE": { ch01: 5 },
    inconnu: "pas un objet"
  });
  assert.deepEqual(plain(clean), { "bts-cejm": { ch04: 4 } });
  assert.throws(() => passport.encode({ "bts-cejm": { ch16: 5 } }), /Chapitre hors format court/);
});

test("La fusion conserve le meilleur score par chapitre", () => {
  const merged = passport.merge(
    { "bts-cejm": { ch01: 8, ch02: 4 } },
    { "bts-cejm": { ch01: 5, ch02: 9 }, "bts-sam": { ch01: 7 } }
  );
  assert.deepEqual(plain(merged), { "bts-cejm": { ch01: 8, ch02: 9 }, "bts-sam": { ch01: 7 } });
  assert.deepEqual(plain(passport.merge({}, {})), {});
});

test("Le fragment #sync= transporte et restitue le code", () => {
  const code = passport.encode({ "bts-sam": { ch01: 7 } });
  assert.equal(passport.buildSyncHash(code), `#sync=${code}`);
  assert.equal(passport.parseSyncHash(`#sync=${code}`), code);
  assert.equal(passport.parseSyncHash(`#autre=${code}`), "");
  assert.equal(passport.parseSyncHash(""), "");
  assert.equal(passport.normalizeCode(` sync=${code} `), code);
});

test("Le stockage privilégie le contrat v2 puis retombe sur v1", () => {
  const v2 = JSON.stringify({ version: 2, courses: { "bts-cejm": { quizScores: { ch01: 9 } } } });
  const v1 = JSON.stringify({ version: 1, scores: { "bts-sam": { ch01: 5 } } });
  const storage = memoryStorage({ [passport.storageKeys[0]]: v2, [passport.storageKeys[1]]: v1 });
  const loaded = passport.loadScores(storage);
  assert.equal(loaded.key, passport.storageKeys[0]);
  assert.deepEqual(plain(loaded.scores), { "bts-cejm": { ch01: 9 } });
  const legacy = passport.loadScores(memoryStorage({ [passport.storageKeys[1]]: v1 }));
  assert.equal(legacy.key, passport.storageKeys[1]);
  assert.deepEqual(plain(legacy.scores), { "bts-sam": { ch01: 5 } });
  assert.deepEqual(plain(passport.loadScores(memoryStorage()).scores), {});
});

test("L’écriture respecte le schéma de la clé utilisée", () => {
  const scores = { "bts-cejm": { ch01: 9, ch02: 6 } };
  const modern = memoryStorage();
  assert.equal(passport.saveScores(modern, passport.storageKeys[0], scores), true);
  const storedV2 = JSON.parse(modern.dump()[passport.storageKeys[0]]);
  assert.equal(storedV2.version, 2);
  assert.deepEqual(storedV2.courses["bts-cejm"].chaptersCompleted, ["ch01"]);
  assert.equal(storedV2.courses["bts-cejm"].bestScore, 9);
  const legacy = memoryStorage();
  assert.equal(passport.saveScores(legacy, passport.storageKeys[1], scores), true);
  const storedV1 = JSON.parse(legacy.dump()[passport.storageKeys[1]]);
  assert.equal(storedV1.version, 1);
  assert.deepEqual(storedV1.scores, scores);
  assert.equal(passport.clearScores(modern), true);
  assert.deepEqual(modern.dump(), {});
});

test("L’export .cahier se relit par code ou par scores", () => {
  const scores = { "bts-ndrc": { ch03: 8, ch04: 3 } };
  const payload = passport.exportPayload(scores);
  assert.equal(payload.format, "cahier-passport");
  assert.equal(typeof payload.exportedAt, "string");
  assert.deepEqual(plain(passport.importPayload(payload)), scores);
  assert.deepEqual(plain(passport.importPayload({ code: payload.code })), scores);
  assert.equal(passport.importPayload({ format: "autre" }), null);
});

test("Le tableau de bord calcule acquis, moyenne et panier de rattrapage", () => {
  const analysis = dashboard.analyze({ "bts-cejm": { ch01: 9, ch02: 6 }, "bts-sam": { ch01: 5 } }, bank);
  assert.equal(analysis.totals.chapters, 25);
  assert.equal(analysis.totals.completed, 3);
  assert.equal(analysis.totals.mastered, 1);
  assert.equal(analysis.totals.catchUp, 2);
  assert.equal(analysis.totals.toReview, 2);
  assert.equal(analysis.totals.average, 6.7);
  assert.equal(analysis.totals.best, 9);
  assert.equal(analysis.totals.remaining, 22);
  const cejm = analysis.courses.find((course) => course.id === "bts-cejm");
  assert.deepEqual(plain(cejm.catchUp), [{ chapterId: "ch02", score: 6 }]);
  assert.equal(cejm.mastered, 1);
  assert.equal(dashboard.renderCatchUp(analysis).includes("BTS SAM"), true);
  const empty = dashboard.analyze({}, bank);
  assert.equal(empty.totals.average, null);
  assert.equal(dashboard.renderCatchUp(empty).includes("Rien à rattraper"), true);
});

test("La page de suivi reste locale, non indexée et sans ressource tierce", () => {
  const html = read("tableau-de-bord.html");
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  assert.ok(html.includes('<meta name="robots" content="noindex, follow">'));
  assert.ok(html.includes("connect-src 'none'"));
  assert.ok(html.includes('lang="fr"'));
  assert.ok(!/https?:\/\//i.test(html), "URL externe interdite");
  assert.ok(!html.includes("\u2014"), "Tiret cadratin interdit");
  for (const reference of [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1])) {
    if (reference.startsWith("#")) {
      assert.ok(html.includes(`id="${reference.slice(1)}"`), `Ancre absente: ${reference}`);
      continue;
    }
    const [file, fragment] = reference.split("#");
    assert.ok(fs.existsSync(path.join(root, file)), `Fichier absent: ${reference}`);
    if (fragment) {
      assert.ok(read(file).includes(`id="${fragment}"`), `Ancre absente dans ${file}: ${fragment}`);
    }
  }
  assert.ok(!/deprecated/i.test(html));
  assert.ok(dashboard.analyze.length >= 1);
});

test("L’accueil mène au tableau de bord", () => {
  const index = read("index.html");
  assert.ok(index.includes('href="tableau-de-bord.html"'));
});

test("Le câblage du domaine du tableau de bord existe dans la page", () => {
  const html = read("tableau-de-bord.html");
  const source = read("assets/dashboard-app.js");
  const ids = [...source.matchAll(/getElementById\("([^"]+)"\)/g)].map((match) => match[1]);
  assert.ok(ids.length >= 8, "Câblage incomplet");
  for (const id of new Set(ids)) {
    const injected = source.includes(`id="${id}"`);
    assert.ok(html.includes(`id="${id}"`) || injected, `Élément absent de la page et non injecté: ${id}`);
  }
  for (const file of ["assets/student-passport.js", "assets/dashboard-app.js"]) {
    const content = read(file);
    assert.ok(!/https?:\/\//i.test(content), `URL externe dans ${file}`);
    assert.ok(!/\bfetch\s*\(/.test(content), `Appel fetch dans ${file}`);
    assert.ok(!/XMLHttpRequest/.test(content), `Appel XHR dans ${file}`);
    assert.ok(!content.includes("\u2014"), `Tiret cadratin dans ${file}`);
  }
});

test("Le rendu du tableau de bord produit les indicateurs attendus", () => {
  const elements = { kpis: {}, courses: {}, catchUp: {}, code: {} };
  const result = dashboard.render({ "bts-cejm": { ch01: 9, ch02: 5 }, "bts-sam": { ch01: 8 } }, bank, elements);
  assert.ok(elements.kpis.innerHTML.includes("3/25"), "Compteur de chapitres");
  assert.ok(elements.kpis.innerHTML.includes("7.3"), "Moyenne générale");
  assert.ok(elements.kpis.innerHTML.includes(">2<"), "Deux chapitres maîtrisés");
  assert.ok(elements.courses.innerHTML.includes("BTS CEJM"));
  assert.ok(elements.courses.innerHTML.includes("BTS SAM"));
  assert.ok(elements.catchUp.innerHTML.includes("Chapitre 02"));
  assert.ok(elements.code.textContent.includes("caractères"));
  assert.ok(result.codes.code.length > 0);
  assert.ok(result.codes.hash.startsWith("#sync="));
  assert.ok(!elements.courses.innerHTML.includes("\u2014"));
  assert.ok(!/<script/i.test(elements.courses.innerHTML));
});
