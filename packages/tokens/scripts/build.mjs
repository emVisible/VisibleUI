#!/usr/bin/env node
/**
 * VisibleUI token build — DTCG-compatible JSON → CSS variables / TS / RN theme / manifest.
 * Zero runtime dependencies; aliases ({color.neutral.50}) are resolved before output.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = resolve(here, "..");
const sourcePath = resolve(pkg, "tokens/visible.tokens.json");
const outDir = resolve(pkg, "generated");

const CSS_FAMILY_GENERIC = new Set([
  "ui-sans-serif", "ui-monospace", "ui-serif", "system-ui", "sans-serif", "serif", "monospace",
]);

function kebab(s) {
  return s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[_\s]+/g, "-")
    .toLowerCase();
}

function cssVarFor(path) {
  if (path[0] === "color") {
    if (path[1] === "semantic") {
      // color.semantic.light.bg.canvas -> --vis-color-bg-canvas
      return "--vis-color-" + path.slice(3).map(kebab).join("-");
    }
    // color.neutral.50 -> --vis-color-neutral-50
    return "--vis-color-" + path.slice(1).map(kebab).join("-");
  }
  return "--vis-" + path.map(kebab).join("-");
}

function walk(node, path, inheritedType, out) {
  if (node && typeof node === "object" && !Array.isArray(node)) {
    const type = node.$type || inheritedType;
    if (Object.prototype.hasOwnProperty.call(node, "$value")) {
      out.push({ path, type, raw: node.$value, description: node.$description || "" });
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith("$")) continue;
      walk(v, [...path, k], type, out);
    }
  }
}

function resolveLeaves(source) {
  const leaves = [];
  walk(source, [], undefined, leaves);
  const byPath = new Map(leaves.map((l) => [l.path.join("."), l]));

  function resolveLeaf(leaf, stack = []) {
    let value = leaf.raw;
    if (typeof value === "string") {
      const match = value.match(/^\{([^}]+)\}$/);
      if (match) {
        const key = match[1];
        if (stack.includes(key)) throw new Error(`Circular token alias: ${stack.concat(key).join(" -> ")}`);
        const target = byPath.get(key);
        if (!target) throw new Error(`Unknown token alias: ${key}`);
        return resolveLeaf(target, [...stack, key]);
      }
    }
    return formatValue(value, leaf);
  }

  return leaves.map((leaf) => {
    const resolved = resolveLeaf(leaf);
    const varName = cssVarFor(leaf.path);
    const group = leaf.path[0];
    const mode =
      group === "color" && leaf.path[1] === "semantic" ? leaf.path[2] : undefined;
    return { ...leaf, resolved, cssVar: varName, group, mode };
  });
}

function formatValue(value, leaf) {
  const type = leaf.type;
  if (Array.isArray(value)) {
    if (type === "fontFamily") {
      return value
        .map((f) => (CSS_FAMILY_GENERIC.has(f) ? f : `"${f}"`))
        .join(", ");
    }
    if (type === "cubicBezier") return `cubic-bezier(${value.join(", ")})`;
    return value.join(" ");
  }
  if (value && typeof value === "object") {
    if (type === "dimension" || type === "duration") {
      return `${value.value}${value.unit}`;
    }
    if (type === "shadow") {
      const d = (x) => (typeof x === "object" ? `${x.value}${x.unit}` : String(x ?? 0));
      return `${d(value.offsetX)} ${d(value.offsetY)} ${d(value.blur)} ${d(value.spread)} ${value.color}`;
    }
  }
  if (leaf.path.join(".").startsWith("font.tracking")) {
    return `${value}em`;
  }
  return String(value);
}

function nestedFromLeaves(leaves, filter = () => true, mapValue = (l) => l.resolved) {
  const out = {};
  for (const leaf of leaves) {
    if (!filter(leaf)) continue;
    let cursor = out;
    const keys = leaf.path;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (i === keys.length - 1) cursor[k] = mapValue(leaf);
      else cursor = (cursor[k] ??= {});
    }
  }
  return out;
}

function build() {
  const source = JSON.parse(readFileSync(sourcePath, "utf8"));
  const leaves = resolveLeaves(source);

  // Semantic paths in tokens.ts/native.ts drop the `color.semantic.<mode>` prefix.
  const semanticLeaves = leaves.filter((l) => l.mode);
  const primitiveColorLeaves = leaves.filter(
    (l) => l.group === "color" && !l.mode
  );
  const otherLeaves = leaves.filter((l) => l.group !== "color");

  const semanticColors = {
    light: nestedFromLeaves(semanticLeaves, (l) => l.mode === "light", (l) => l.resolved),
    dark: nestedFromLeaves(semanticLeaves, (l) => l.mode === "dark", (l) => l.resolved),
  };
  // Strip the color.semantic.<mode> prefix from nested paths.
  for (const mode of ["light", "dark"]) {
    let node = semanticColors[mode];
    node = node.color.semantic[mode];
    semanticColors[mode] = node;
  }

  const primitiveColors = nestedFromLeaves(primitiveColorLeaves, () => true, (l) => l.resolved);
  // remove top-level `color`
  const primitives = { color: primitiveColors.color };

  const scales = {
    font: nestedFromLeaves(otherLeaves.filter((l) => l.group === "font")),
    space: nestedFromLeaves(otherLeaves.filter((l) => l.group === "space")),
    radius: nestedFromLeaves(otherLeaves.filter((l) => l.group === "radius")),
    shadow: nestedFromLeaves(otherLeaves.filter((l) => l.group === "shadow")),
    motion: nestedFromLeaves(otherLeaves.filter((l) => l.group === "motion")),
    focus: nestedFromLeaves(otherLeaves.filter((l) => l.group === "focus")),
    layer: nestedFromLeaves(otherLeaves.filter((l) => l.group === "layer")),
    layout: nestedFromLeaves(otherLeaves.filter((l) => l.group === "layout")),
  };
  // collapse single-key roots
  scales.font = scales.font.font;
  scales.space = scales.space.space;
  scales.radius = scales.radius.radius;
  scales.shadow = scales.shadow.shadow;
  scales.motion = scales.motion.motion;
  scales.focus = scales.focus.focus;
  scales.layer = scales.layer.layer;
  scales.layout = scales.layout.layout;

  // ---- CSS ----
  const lines = [
    "/* Generated by packages/tokens/scripts/build.mjs — do not edit by hand. */",
    "/* VisibleUI unified theme: Visible (Light / Dark) */",
    ":root {",
  ];
  for (const leaf of [...primitiveColorLeaves, ...otherLeaves]) {
    lines.push(`  ${leaf.cssVar}: ${leaf.resolved};`);
  }
  lines.push("}", "");
  lines.push(":root, [data-mode=\"light\"] {", "  color-scheme: light;");
  for (const leaf of semanticLeaves.filter((l) => l.mode === "light")) {
    lines.push(`  ${leaf.cssVar}: ${leaf.resolved};`);
  }
  lines.push("}", "");
  lines.push("[data-mode=\"dark\"] {", "  color-scheme: dark;");
  for (const leaf of semanticLeaves.filter((l) => l.mode === "dark")) {
    lines.push(`  ${leaf.cssVar}: ${leaf.resolved};`);
  }
  lines.push("}", "");
  writeFileSync(resolve(outDir, "tokens.css"), lines.join("\n"));

  // ---- TS ----
  const manifest = leaves.map((l) => ({
    path: l.path.join("."),
    cssVar: l.cssVar,
    type: l.type || "string",
    value: l.resolved,
    description: l.description,
    group: l.group,
    mode: l.mode || null,
  }));
  const ts = `/* Generated by packages/tokens/scripts/build.mjs — do not edit by hand. */
export type TokenMode = "light" | "dark";
export type TokenManifestEntry = {
  path: string;
  cssVar: string;
  type: string;
  value: string;
  description: string;
  group: string;
  mode: TokenMode | null;
};
export const primitives = ${JSON.stringify(primitives, null, 2)} as const;
export const semanticColors = ${JSON.stringify(semanticColors, null, 2)} as const;
export const scales = ${JSON.stringify(scales, null, 2)} as const;
export const tokenManifest: TokenManifestEntry[] = ${JSON.stringify(manifest, null, 2)};
`;
  writeFileSync(resolve(outDir, "tokens.ts"), ts);
  writeFileSync(resolve(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));

  // ---- RN theme ----
  function camel(s) {
    return s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
  }
  function flattenColors(obj, prefix = []) {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === "string") out[camel([...prefix, k].join("-"))] = v;
      else Object.assign(out, flattenColors(v, [...prefix, k]));
    }
    return out;
  }
  const toNumber = (v) => parseFloat(v);
  const byPath = new Map(leaves.map((l) => [l.path.join("."), l]));
  const rawOf = (p) => byPath.get(p).raw;
  const numMap = (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, toNumber(v)]));
  // Native values are shaped for direct use in React Native style objects:
  // colors stay hex strings, sizes/spacing/radius/weights are numbers,
  // durations are milliseconds, easings are cubic-bezier tuples.
  const nativeTypography = {
    family: {
      sans: rawOf("font.family.sans"),
      serif: rawOf("font.family.serif"),
      mono: rawOf("font.family.mono"),
    },
    size: numMap(scales.font.size),
    leading: numMap(scales.font.leading),
    weight: numMap(scales.font.weight),
    tracking: numMap(scales.font.tracking),
  };
  const nativeMotion = {
    duration: numMap(scales.motion.duration),
    ease: {
      out: rawOf("motion.ease.out"),
      inOut: rawOf("motion.ease.inOut"),
      standard: rawOf("motion.ease.standard"),
    },
  };
  const nativeTheme = {
    light: {
      colors: flattenColors(semanticColors.light),
      spacing: numMap(scales.space),
      radius: numMap(scales.radius),
      typography: nativeTypography,
      motion: nativeMotion,
    },
    dark: null,
  };
  nativeTheme.dark = { ...nativeTheme.light, colors: flattenColors(semanticColors.dark) };
  const nativeTs = `/* Generated by packages/tokens/scripts/build.mjs — do not edit by hand. */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer U)[]
      ? readonly Widen<U>[]
      : { readonly [K in keyof T]: Widen<T[K]> };
export type NativeTheme = Widen<typeof nativeTheme.light>;
export const nativeTheme = ${JSON.stringify(nativeTheme, null, 2)} as const;
`;
  writeFileSync(resolve(outDir, "native.ts"), nativeTs);
  writeFileSync(resolve(outDir, "native.json"), JSON.stringify(nativeTheme, null, 2));

  console.log(
    `[tokens] ${leaves.length} leaves → ${outDir}/tokens.css, tokens.ts, native.ts, manifest.json`
  );
}

build();
