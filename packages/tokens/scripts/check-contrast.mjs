#!/usr/bin/env node
/**
 * VisibleUI contrast gate — WCAG 2.2 ratios (normative) with alpha compositing.
 * Text: >= 4.5:1 (normal), Non-text (controls / focus ring): >= 3:1.
 * APCA is intentionally not used as a gate (not a W3C spec); see research EVIDENCE B7.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(
  readFileSync(resolve(here, "../generated/manifest.json"), "utf8")
);

function parseColor(input) {
  const s = input.trim();
  if (s.startsWith("#")) {
    const hex = s.slice(1);
    if (hex.length === 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
        1,
      ];
    }
    if (hex.length === 8) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
        parseInt(hex.slice(6, 8), 16) / 255,
      ];
    }
  }
  const m = s.match(/^rgba?\(([^)]+)\)$/i);
  if (m) {
    const parts = m[1].split(",").map((x) => parseFloat(x.trim()));
    return [parts[0], parts[1], parts[2], parts[3] ?? 1];
  }
  throw new Error(`Unsupported color: ${input}`);
}

function composite(fg, bg) {
  const a = fg[3];
  const b = bg[3] ?? 1;
  const outA = a + b * (1 - a);
  if (outA === 0) return [0, 0, 0, 0];
  return [
    (fg[0] * a + bg[0] * b * (1 - a)) / outA,
    (fg[1] * a + bg[1] * b * (1 - a)) / outA,
    (fg[2] * a + bg[2] * b * (1 - a)) / outA,
    outA,
  ];
}

function luminance([r, g, b]) {
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratio(fgStr, bgStr) {
  const fg = composite(parseColor(fgStr), parseColor(bgStr));
  const L1 = luminance(fg);
  const L2 = luminance(parseColor(bgStr));
  const [hi, lo] = L1 >= L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
}

function sem(mode, path) {
  const leaf = manifest.find(
    (t) => t.mode === mode && t.path === `color.semantic.${mode}.${path}`
  );
  if (!leaf) throw new Error(`Missing semantic color: ${mode}.${path}`);
  return leaf.value;
}

const TEXT_PAIRS = [
  ["fg.primary", ["bg.canvas", "bg.surface", "bg.subtle", "bg.selected"]],
  ["fg.secondary", ["bg.canvas", "bg.surface", "bg.subtle", "bg.selected"]],
  ["fg.tertiary", ["bg.canvas", "bg.surface", "bg.subtle"]],
  ["accent.fg", ["bg.canvas", "bg.surface", "bg.subtle", "accent.soft", "bg.selected"]],
  ["status.successFg", ["bg.canvas", "bg.surface", "status.successSoft"]],
  ["status.warningFg", ["bg.canvas", "bg.surface", "status.warningSoft"]],
  ["status.dangerFg", ["bg.canvas", "bg.surface", "status.dangerSoft"]],
  ["status.infoFg", ["bg.canvas", "bg.surface", "status.infoSoft"]],
];

const INVERSE_PAIRS = [
  ["fg.inverse", ["accent.default", "accent.hover", "accent.active"]],
  ["accent.on", ["accent.default", "accent.hover", "accent.active"]],
];

const NON_TEXT_PAIRS = [
  ["focus.ring", ["bg.canvas", "bg.surface", "bg.subtle"]],
  ["accent.default", ["bg.canvas", "bg.surface"]],
  ["border.control", ["bg.canvas", "bg.surface"]],
  ["status.dangerFg", ["bg.surface"]],
];

// Pairings actually used by component CSS: alert body on tinted soft surfaces,
// danger solid button, tooltip inverse surface, hover/selected surfaces.
const COMPONENT_PAIRS = [
  [
    "fg.primary",
    ["status.successSoft", "status.warningSoft", "status.dangerSoft", "status.infoSoft", "accent.soft", "bg.hover"],
  ],
  ["bg.surface", ["fg.primary"]],
  ["status.dangerSoft", ["status.dangerFg"]],
  ["fg.secondary", ["bg.hover"]],
  ["accent.fg", ["bg.hover"]],
];

let failures = 0;
let checks = 0;
for (const mode of ["light", "dark"]) {
  console.log(`\nVisibleUI contrast gate · ${mode}`);
  const run = (label, pairs, threshold) => {
    for (const [fgPath, bgPaths] of pairs) {
      for (const bgPath of bgPaths) {
        checks++;
        const r = ratio(sem(mode, fgPath), sem(mode, bgPath));
        const ok = r >= threshold;
        if (!ok) failures++;
        console.log(
          `${ok ? "  ✓" : "  ✗"} ${label} ${fgPath} on ${bgPath}: ${r.toFixed(2)}:1 (≥${threshold})`
        );
      }
    }
  };
  run("text", TEXT_PAIRS, 4.5);
  run("inverse", INVERSE_PAIRS, 4.5);
  run("non-text", NON_TEXT_PAIRS, 3);
  run("component", COMPONENT_PAIRS, 4.5);
}

if (failures > 0) {
  console.error(`\nContrast gate failed: ${failures}/${checks} pairs below threshold.`);
  process.exit(1);
}
console.log(`\nContrast gate passed: ${checks} pairs.`);
