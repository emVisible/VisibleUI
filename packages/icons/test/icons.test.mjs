import test from "node:test";
import assert from "node:assert/strict";
import { createElement, forwardRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const mod = await import("../dist/index.js");

test("curated icon set is exported", () => {
  const expected = [
    "Search", "Sun", "Moon", "Check", "X", "ChevronDown", "Info",
    "CircleAlert", "CircleCheck", "CircleX", "Palette", "Type", "Sparkles",
    "Layers", "Box", "Component", "Code", "BookOpen", "ArrowRight", "Eye",
    "Copy", "Menu", "VisibleMark",
  ];
  for (const name of expected) {
    assert.ok(mod[name], `${name} missing`);
  }
});

test("Lucide icon renders 24px grid, currentColor, decorative by default", () => {
  const html = renderToStaticMarkup(createElement(mod.Search, {}));
  assert.match(html, /<svg/);
  assert.match(html, /width="24"/);
  assert.match(html, /height="24"/);
  assert.match(html, /stroke="currentColor"/);
  assert.match(html, /aria-hidden="true"/);
});

test("size prop resizes icon", () => {
  const html = renderToStaticMarkup(createElement(mod.Check, { size: 16 }));
  assert.match(html, /width="16"/);
  assert.match(html, /height="16"/);
});

test("aria-label makes an icon accessible (not hidden)", () => {
  const html = renderToStaticMarkup(createElement(mod.Search, { "aria-label": "Search" }));
  assert.doesNotMatch(html, /aria-hidden="true"/);
  assert.match(html, /aria-label="Search"/);
});

test("VisibleMark renders brand geometry and inherits accessibility defaults", () => {
  const hidden = renderToStaticMarkup(createElement(mod.VisibleMark, {}));
  assert.match(hidden, /viewBox="0 0 24 24"/);
  assert.match(hidden, /aria-hidden="true"/);
  assert.match(hidden, /stroke="currentColor"/);
  const labeled = renderToStaticMarkup(createElement(mod.VisibleMark, { "aria-label": "VisibleUI", size: 20 }));
  assert.match(labeled, /width="20"/);
  assert.match(labeled, /aria-label="VisibleUI"/);
  assert.doesNotMatch(labeled, /aria-hidden="true"/);
  assert.equal(typeof mod.VisibleMark, "object");
});
