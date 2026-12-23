import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const cssPath = resolve(process.cwd(), "src/styles/visible-ui.css");
const css = readFileSync(cssPath, "utf8");

// Base UI positioner runtime variables (not design tokens).
const RUNTIME_VARS = new Set([
  "--anchor-width",
  "--available-width",
  "--available-height",
  "--transform-origin",
  "--accordion-panel-height",
]);

describe("VisibleUI stylesheet", () => {
  it("contains no raw color literals", () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(css).not.toMatch(/\brgba?\(/);
    expect(css).not.toMatch(/\bhsla?\(/);
  });

  it("references only --vis-* tokens and Base UI runtime variables", () => {
    const referenced = [...css.matchAll(/var\((--[a-z0-9-]+)/g)].map((match) => match[1]);
    expect(referenced.length).toBeGreaterThan(100);
    for (const name of referenced) {
      if (RUNTIME_VARS.has(name)) continue;
      expect(name.startsWith("--vis-"), `unexpected variable ${name}`).toBe(true);
    }
  });

  it("ships styles for every component and honours reduced motion", () => {
    for (const selector of [
      ".vis-button",
      ".vis-icon-button",
      ".vis-field",
      ".vis-input",
      ".vis-textarea",
      ".vis-select-trigger",
      ".vis-select-popup",
      ".vis-checkbox",
      ".vis-switch",
      ".vis-badge",
      ".vis-alert",
      ".vis-card",
      ".vis-tabs",
      ".vis-dialog__popup",
      ".vis-tooltip__popup",
      ".vis-popover",
      ".vis-menu",
      ".vis-accordion",
      ".vis-table",
    ]) {
      expect(css).toContain(selector);
    }
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(css).toMatch(/:focus-visible/);
  });
});
