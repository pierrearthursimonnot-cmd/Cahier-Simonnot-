#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FLOOR = 4.5;
const BODY_FLOOR = 7;
const BODY_PAIRS = new Set(["ink-sur-surface", "ink-sur-canvas"]);

function argument(name) {
  const index = process.argv.indexOf(name);
  return index === -1 ? null : (process.argv[index + 1] || null);
}

function luminance(hex) {
  const clean = hex.replace("#", "").trim();
  const channels = [0, 2, 4].map((offset) => parseInt(clean.slice(offset, offset + 2), 16) / 255);
  const linear = channels.map((value) => (value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function ratio(foreground, background) {
  const [high, low] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return Math.round(((high + 0.05) / (low + 0.05)) * 100) / 100;
}

function variables(block) {
  const found = {};
  for (const match of block.matchAll(/(--[a-z-]+)\s*:\s*(#[0-9a-fA-F]{6})/g)) found[match[1]] = match[2];
  return found;
}

function palettes(css) {
  const marker = css.indexOf("@media (prefers-color-scheme: dark)");
  if (marker === -1) return { light: variables(css), dark: {} };
  const light = variables(css.slice(0, marker));
  const after = css.slice(marker + 1);
  const nextMedia = after.indexOf("\n@media");
  const dark = { ...light, ...variables(nextMedia === -1 ? after : after.slice(0, nextMedia)) };
  return { light, dark };
}

function pairs() {
  return [
    { id: "ink-sur-surface", texte: "--ink", fond: "--surface", role: "corps" },
    { id: "ink-sur-canvas", texte: "--ink", fond: "--bg-canvas", role: "corps" },
    { id: "muted-sur-surface", texte: "--muted", fond: "--surface", role: "secondaire" },
    { id: "muted-sur-canvas", texte: "--muted", fond: "--bg-canvas", role: "secondaire" },
    { id: "blue-sur-surface", texte: "--blue", fond: "--surface", role: "lien" },
    { id: "gold-dark-sur-surface", texte: "--gold-dark", fond: "--surface", role: "accent" }
  ];
}

function measure() {
  const css = fs.readFileSync(path.join(root, "assets/styles.css"), "utf8");
  const { light, dark } = palettes(css);
  const result = [];
  for (const [mode, palette] of [["clair", light], ["sombre", dark]]) {
    for (const pair of pairs()) {
      const foreground = palette[pair.texte];
      const background = palette[pair.fond];
      if (!foreground || !background) {
        result.push({ mode, id: pair.id, role: pair.role, ratio: null, verdict: "variable-absente" });
        continue;
      }
      const value = ratio(foreground, background);
      const floor = pair.role === "corps" && BODY_PAIRS.has(pair.id) ? BODY_FLOOR : FLOOR;
      result.push({
        mode,
        id: pair.id,
        role: pair.role,
        ratio: value,
        floor,
        verdict: value >= BODY_FLOOR ? "AAA" : value >= FLOOR ? "AA" : "echec"
      });
    }
  }
  return result;
}

const result = measure();
const failing = result.filter((item) => item.ratio === null || item.ratio < item.floor);
const summary = {
  paires: result.length,
  plancher: FLOOR,
  plancherCorps: BODY_FLOOR,
  echecs: failing.length,
  minimal: Math.min(...result.filter((item) => item.ratio !== null).map((item) => item.ratio)),
  details: result
};
const output = argument("--output");
if (output) fs.writeFileSync(path.resolve(root, output), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
console.log(JSON.stringify(summary, null, 2));
if (failing.length) process.exitCode = 1;
