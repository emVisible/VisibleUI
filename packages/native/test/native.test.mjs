import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = resolve(here, "..");
const generated = JSON.parse(readFileSync(resolve(pkg, "../tokens/generated/native.json"), "utf8"));
const manifest = JSON.parse(readFileSync(resolve(pkg, "../tokens/generated/manifest.json"), "utf8"));
const mod = await import("../dist/index.js");

const sem = (mode, rel) =>
  manifest.find((t) => t.mode === mode && t.path === `color.semantic.${mode}.${rel}`)?.value;

test("native theme exposes light and dark from one source", () => {
  assert.deepEqual(Object.keys(mod.themes).sort(), ["dark", "light"]);
  assert.equal(mod.getNativeTheme().colors.bgCanvas, sem("light", "bg.canvas"));
  assert.equal(mod.getNativeTheme("dark").colors.bgCanvas, sem("dark", "bg.canvas"));
  assert.equal(mod.nativeTheme, mod.themes);
});

test("every semantic color matches the generated token manifest", () => {
  for (const mode of ["light", "dark"]) {
    const theme = mod.themes[mode];
    for (const [key, value] of Object.entries(theme.colors)) {
      assert.equal(typeof value, "string", `${mode}.${key} should be a color string`);
      assert.match(value, /^#[0-9A-F]{6}([0-9A-F]{2})?$/i, `${mode}.${key} should be a hex color`);
    }
    assert.equal(theme.colors.bgCanvas, sem(mode, "bg.canvas"));
    assert.equal(theme.colors.fgPrimary, sem(mode, "fg.primary"));
    assert.equal(theme.colors.fgSecondary, sem(mode, "fg.secondary"));
    assert.equal(theme.colors.accentDefault, sem(mode, "accent.default"));
    assert.equal(theme.colors.accentOn, sem(mode, "accent.on"));
    assert.equal(theme.colors.focusRing, sem(mode, "focus.ring"));
    assert.equal(theme.colors.statusDangerFg, sem(mode, "status.dangerFg"));
    assert.equal(theme.colors.bgOverlay, sem(mode, "bg.overlay"));
  }
  assert.notEqual(mod.themes.light.colors.bgCanvas, mod.themes.dark.colors.bgCanvas);
  assert.notEqual(mod.themes.light.colors.accentDefault, mod.themes.dark.colors.accentDefault);
});

test("scales are numeric where React Native expects numbers", () => {
  const { light } = mod.themes;
  assert.equal(light.spacing[4], 16);
  assert.equal(light.spacing[8], 32);
  assert.equal(light.radius.md, 0);
  assert.equal(light.radius.xl, 0);
  assert.equal(light.radius.full, 9999);
  assert.equal(light.typography.size.base, 14);
  assert.equal(light.typography.size["4xl"], 32);
  assert.equal(light.typography.family.sans[0], "Source Sans 3");
  assert.equal(light.typography.family.serif[0], "Noto Serif SC");
  assert.equal(light.typography.family.mono[0], "JetBrains Mono");
  assert.equal(light.typography.leading.relaxed, 1.55);
  assert.equal(light.typography.weight.semibold, 600);
  assert.equal(light.typography.weight.regular, 400);
  assert.equal(light.typography.tracking.tight, -0.02);
  assert.deepEqual(light.motion.duration, { instant: 0, fast: 140, base: 220, slow: 320 });
  assert.deepEqual(light.motion.ease.out, [0.16, 1, 0.3, 1]);
  assert.deepEqual(light.motion.ease.standard, [0.2, 0.7, 0.2, 1]);
  assert.equal(light.colors.bgRaised, "#FFFFFF");
});

test("built theme is inlined and matches generated output", () => {
  assert.deepEqual(mod.themes, generated);
  const dist = readFileSync(resolve(pkg, "dist/index.js"), "utf8");
  assert.doesNotMatch(dist, /@visible-ui\/tokens/);
});
