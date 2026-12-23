import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const read = (p) => readFileSync(resolve(root, p), "utf8");

test("DTCG source declares schema and builds all modes", () => {
  const source = JSON.parse(read("tokens/visible.tokens.json"));
  assert.equal(source.$schema, "https://www.designtokens.org/schemas/2025.10/format.json");
  const manifest = JSON.parse(read("generated/manifest.json"));
  assert.ok(manifest.some((t) => t.mode === "light" && t.path.endsWith("bg.canvas")));
  assert.ok(manifest.some((t) => t.mode === "dark" && t.path.endsWith("bg.canvas")));
  assert.ok(manifest.filter((t) => t.mode === "light").length > 30);
  assert.ok(manifest.some((t) => t.cssVar === "--vis-color-bg-canvas"));
  assert.ok(manifest.some((t) => t.cssVar === "--vis-font-family-serif"));
  assert.ok(manifest.some((t) => t.cssVar === "--vis-font-size-5xl" && t.value === "40px"));
  assert.ok(manifest.some((t) => t.cssVar === "--vis-font-size-6xl" && t.value === "48px"));
  assert.ok(manifest.some((t) => t.cssVar === "--vis-focus-width" && t.value === "2px"));
  assert.ok(manifest.some((t) => t.cssVar === "--vis-focus-offset" && t.value === "2px"));
  assert.ok(manifest.some((t) => t.cssVar === "--vis-layer-tooltip" && t.value === "1200"));
  assert.ok(manifest.some((t) => t.cssVar === "--vis-motion-duration-base"));
});

test("no unresolved aliases and no raw hex leaks in ungenerated CSS", () => {
  const manifest = JSON.parse(read("generated/manifest.json"));
  for (const t of manifest) {
    assert.ok(!String(t.value).includes("{"), `unresolved alias: ${t.path}`);
    assert.ok(t.cssVar.startsWith("--vis-"), `bad css var: ${t.cssVar}`);
  }
  const css = read("generated/tokens.css");
  assert.match(css, /:root, \[data-mode="light"\]/);
  assert.match(css, /\[data-mode="dark"\]/);
  assert.match(css, /--vis-color-bg-canvas:\s*#F7F6F4/);
});

test("unified theme has warm neutral + muted slate-violet accent in both modes", () => {
  const manifest = JSON.parse(read("generated/manifest.json"));
  const get = (mode, rel) =>
    manifest.find((t) => t.mode === mode && t.path === `color.semantic.${mode}.${rel}`)?.value;
  assert.equal(get("light", "bg.canvas"), "#F7F6F4");
  assert.equal(get("light", "accent.default"), "#696179");
  assert.equal(get("dark", "bg.canvas"), "#0E0E0D");
  assert.equal(get("dark", "accent.default"), "#A99FC0");
  assert.notEqual(get("light", "accent.default"), get("dark", "accent.default"));
  assert.equal(get("light", "focus.ring"), "#6E6680");
  assert.equal(get("dark", "focus.ring"), "#B0A8C4");
});

test("contrast gate passes all pairs", () => {
  const out = execFileSync(process.execPath, [resolve(root, "scripts/check-contrast.mjs")], {
    encoding: "utf8",
  });
  assert.match(out, /Contrast gate passed: \d+ pairs/);
  assert.doesNotMatch(out, /✗/);
});

test("sharp editorial geometry: zero radii, no shadows, flat raised surface", () => {
  const manifest = JSON.parse(read("generated/manifest.json"));
  const radius = Object.fromEntries(
    manifest.filter((t) => t.group === "radius").map((t) => [t.path, t.value])
  );
  for (const key of ["none", "xs", "sm", "md", "lg", "xl"]) {
    assert.equal(radius[`radius.${key}`], "0px", `radius.${key} must be square`);
  }
  assert.equal(radius["radius.full"], "9999px");
  const shadow = manifest.filter((t) => t.group === "shadow");
  assert.deepEqual(shadow.map((t) => t.path), ["shadow.none"]);
  assert.match(shadow[0].value, /0px 0px 0px 0px #00000000/);
  const color = (mode, rel) =>
    manifest.find((t) => t.mode === mode && t.path === `color.semantic.${mode}.${rel}`)?.value;
  assert.equal(color("light", "bg.raised"), "#FFFFFF");
  assert.equal(color("dark", "bg.raised"), "#1E1E1C");
});

test("RN theme is generated from same semantic values", () => {
  const manifest = JSON.parse(read("generated/manifest.json"));
  const native = JSON.parse(read("generated/native.json"));
  const get = (mode, rel) =>
    manifest.find((t) => t.mode === mode && t.path === `color.semantic.${mode}.${rel}`)?.value;
  for (const mode of ["light", "dark"]) {
    assert.equal(native[mode].colors.bgCanvas, get(mode, "bg.canvas"));
    assert.equal(native[mode].colors.fgPrimary, get(mode, "fg.primary"));
    assert.equal(native[mode].colors.accentDefault, get(mode, "accent.default"));
    assert.equal(native[mode].colors.focusRing, get(mode, "focus.ring"));
    assert.equal(native[mode].spacing[4], 16);
    assert.equal(native[mode].radius.md, 0);
    assert.equal(native[mode].typography.size.base, 14);
  }
  assert.notEqual(native.light.colors.bgCanvas, native.dark.colors.bgCanvas);
  const nativeTs = read("generated/native.ts");
  assert.match(nativeTs, /export const nativeTheme/);
});
