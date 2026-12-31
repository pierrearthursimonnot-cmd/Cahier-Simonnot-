#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STYLE_FILE = "assets/styles.css";
const SOURCE_EXTENSIONS = [".html", ".js", ".mjs"];
const IGNORED_DIRECTORIES = new Set([".git", "node_modules", "reports", "tests"]);

function argument(name) {
  const index = process.argv.indexOf(name);
  if (index === -1) return null;
  return process.argv[index + 1] || null;
}

function walk(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (IGNORED_DIRECTORIES.has(entry.name)) continue;
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(target));
    else if (SOURCE_EXTENSIONS.includes(path.extname(entry.name))) files.push(target);
  }
  return files;
}

function stylePath() {
  return path.resolve(root, argument("--css") || STYLE_FILE);
}

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function readSources() {
  const contents = new Map();
  for (const file of walk(root)) {
    const relative = path.relative(root, file);
    if (relative === STYLE_FILE || relative.startsWith("reports")) continue;
    if (relative === path.relative(root, fileURLToPath(import.meta.url))) continue;
    contents.set(relative, fs.readFileSync(file, "utf8"));
  }
  return contents;
}

function classTokens(css) {
  const tokens = new Set();
  for (const match of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) tokens.add(match[1]);
  return tokens;
}

function usedTokens(sources) {
  const used = new Set();
  for (const content of sources.values()) {
    for (const match of content.matchAll(/[a-z][a-z0-9-]*/g)) used.add(match[0]);
  }
  return used;
}

function mediaConditions(css) {
  const conditions = [];
  for (const match of css.matchAll(/@media([^{]+)\{/g)) {
    conditions.push(match[1].trim().replace(/\s+/g, " "));
  }
  return conditions;
}

function keyframeNames(css) {
  return [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((match) => match[1]);
}

function declaredVariables(css) {
  return new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]));
}

function usedVariables(css) {
  return new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((match) => match[1]));
}

function splitRules(css) {
  const rules = [];
  let depth = 0;
  let start = 0;
  let selectorStart = 0;
  for (let index = 0; index < css.length; index += 1) {
    const character = css[index];
    if (character === "{") {
      if (depth === 0) {
        const selector = css.slice(selectorStart, index).trim();
        rules.push({ type: "block", selector, start: selectorStart, bodyStart: index, end: -1 });
      }
      depth += 1;
    } else if (character === "}") {
      depth -= 1;
      if (depth === 0) {
        const last = rules[rules.length - 1];
        if (last && last.end === -1) last.end = index + 1;
        selectorStart = index + 1;
        start = index + 1;
      }
    }
  }
  return rules.filter((rule) => rule.end > rule.bodyStart);
}

function selectorsOf(selectorText) {
  return selectorText.split(",").map((selector) => selector.trim()).filter(Boolean);
}

function isPrunable(selectorText, unused) {
  const selectors = selectorsOf(selectorText);
  if (!selectors.length) return false;
  return selectors.every((selector) => {
    const tokens = [...selector.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((match) => match[1]);
    if (!tokens.length) return false;
    if (!tokens.every((token) => unused.has(token))) return false;
    const withoutClasses = selector.replace(/\.[a-zA-Z][\w-]*/g, "");
    return /^[\s>+~:()[\]a-z-]*$/i.test(withoutClasses);
  });
}

function report() {
  const raw = fs.readFileSync(stylePath(), "utf8");
  const css = stripComments(raw);
  const sources = readSources();
  const used = usedTokens(sources);
  const declared = classTokens(css);
  const unused = new Set([...declared].filter((token) => !used.has(token)));
  const conditions = mediaConditions(css);
  const duplicated = [...new Set(conditions.filter((condition, index) => conditions.indexOf(condition) !== index))];
  const keyframes = keyframeNames(css).filter((name) => !used.has(name));
  const variables = declaredVariables(css);
  const referenced = usedVariables(css);
  const deadVariables = [...variables].filter((variable) => !referenced.has(variable));
  const rules = splitRules(css);
  const prunable = rules.filter((rule) => !rule.selector.startsWith("@") && isPrunable(rule.selector, unused));
  const nestedPrunable = rules
    .filter((rule) => rule.selector.startsWith("@"))
    .flatMap((rule) => splitRules(css.slice(rule.bodyStart + 1, rule.end - 1)))
    .filter((rule) => !rule.selector.startsWith("@") && isPrunable(rule.selector, unused));
  return {
    sourceFiles: sources.size,
    declaredClasses: declared.size,
    unusedClasses: [...unused].sort(),
    duplicatedMediaQueries: duplicated,
    unusedKeyframes: keyframes,
    unusedVariables: deadVariables.sort(),
    prunableRules: prunable.map((rule) => rule.selector),
    nestedPrunableRules: nestedPrunable.map((rule) => rule.selector),
    raw,
    css
  };
}

function pruneCssText(css, unused) {
  const rules = splitRules(css);
  if (!rules.length) return css;
  let output = "";
  let cursor = 0;
  for (const rule of rules) {
    output += css.slice(cursor, rule.start);
    cursor = rule.end;
    if (rule.selector.startsWith("@")) {
      const body = css.slice(rule.bodyStart + 1, rule.end - 1);
      const prunedBody = pruneCssText(body, unused);
      if (prunedBody.trim()) output += `${css.slice(rule.start, rule.bodyStart)}{${prunedBody}}`;
    } else if (!isPrunable(rule.selector, unused)) {
      output += css.slice(rule.start, rule.end);
    }
  }
  return output + css.slice(cursor);
}

function prune() {
  const data = report();
  if (!data.prunableRules.length && !data.nestedPrunableRules.length) {
    console.log("Aucune règle morte à retirer.");
    return;
  }
  const unused = new Set(data.unusedClasses);
  const css = pruneCssText(data.css, unused)
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^[ \t]*\{/gm, "{");
  fs.writeFileSync(stylePath(), `${css.trimEnd()}\n`, "utf8");
  console.log(`${data.prunableRules.length + data.nestedPrunableRules.length} règle(s) morte(s) retirée(s), ${data.unusedClasses.length} classe(s) inutilisée(s).`);
}

const mode = argument("--mode") || "report";
const result = report();
if (mode === "prune") {
  prune();
} else {
  const summary = {
    sourceFiles: result.sourceFiles,
    declaredClasses: result.declaredClasses,
    unusedClasses: result.unusedClasses,
    duplicatedMediaQueries: result.duplicatedMediaQueries,
    unusedKeyframes: result.unusedKeyframes,
    unusedVariables: result.unusedVariables,
    prunableRules: result.prunableRules,
    nestedPrunableRules: result.nestedPrunableRules
  };
  if (argument("--output")) {
    fs.writeFileSync(path.resolve(root, argument("--output")), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
  }
  console.log(JSON.stringify(summary, null, 2));
}
