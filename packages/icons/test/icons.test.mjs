import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(here, "..");
const mod = await import("../dist/index.js");
const manifest = JSON.parse(readFileSync(join(pkgRoot, "dist/manifest.json"), "utf8"));
const pkg = JSON.parse(readFileSync(join(pkgRoot, "package.json"), "utf8"));

const render = (component, props = {}) => renderToStaticMarkup(createElement(component, props));

test("manifest and package identity match", () => {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.package, "@visible-ui/icons");
  assert.equal(manifest.version, pkg.version);
  assert.deepEqual(manifest.spec, {
    grid: 24,
    liveArea: 20,
    strokeWidth: 1.5,
    linecap: "butt",
    linejoin: "miter",
    miterLimit: 4,
    radius: 0,
    style: "line",
    viewBox: "0 0 24 24",
  });
  assert.equal(manifest.icons.length, 72);
  assert.equal(mod.iconNames.length, 72);
  assert.deepEqual([...mod.iconNames], manifest.icons.map((icon) => icon.name));
  assert.deepEqual([...mod.iconNames], [...mod.iconNames].sort());
});

test("all 72 canonical icons, 2 aliases and VisibleMark are exported", () => {
  for (const icon of manifest.icons) {
    assert.equal(typeof mod[icon.export], "object", `${icon.export} missing`);
    assert.equal(mod[icon.export].displayName, icon.export);
    assert.equal(mod[icon.export].render?.displayName ?? mod[icon.export].displayName, icon.export);
  }
  const aliasNames = manifest.icons.flatMap((icon) => icon.aliases);
  assert.deepEqual(aliasNames.sort(), ["MousePointer2", "Trash2"]);
  assert.equal(mod.Trash2, mod.Trash);
  assert.equal(mod.MousePointer2, mod.MousePointer);
  assert.equal(typeof mod.VisibleMark, "object");
  assert.equal(mod.VisibleMark.displayName, "VisibleMark");
});

test("default icon renders the visible icons geometry contract", () => {
  const html = render(mod.Search);
  assert.match(html, /^<svg /);
  assert.match(html, /viewBox="0 0 24 24"/);
  assert.match(html, /width="24"/);
  assert.match(html, /height="24"/);
  assert.match(html, /fill="none"/);
  assert.match(html, /stroke="currentColor"/);
  assert.match(html, /stroke-width="1.5"/);
  assert.match(html, /stroke-linecap="butt"/);
  assert.match(html, /stroke-linejoin="miter"/);
  assert.match(html, /stroke-miterlimit="4"/);
  assert.match(html, /aria-hidden="true"/);
  assert.doesNotMatch(html, /role="img"/);
  assert.match(html, /<circle cx="10.75" cy="10.75" r="6.25"><\/circle>/);
});

test("size, width and height resize icons; width/height win over size", () => {
  const small = render(mod.Check, { size: 16 });
  assert.match(small, /width="16"/);
  assert.match(small, /height="16"/);
  const wide = render(mod.Check, { size: 16, width: 32, height: 20 });
  assert.match(wide, /width="32"/);
  assert.match(wide, /height="20"/);
  const stringSize = render(mod.Check, { size: "1.5rem" });
  assert.match(stringSize, /width="1.5rem"/);
  assert.match(stringSize, /height="1.5rem"/);
});

test("accessible names switch to role=img and drop aria-hidden", () => {
  const labeled = render(mod.Search, { "aria-label": "Search" });
  assert.match(labeled, /role="img"/);
  assert.match(labeled, /aria-label="Search"/);
  assert.doesNotMatch(labeled, /aria-hidden="true"/);
  const labelledBy = render(mod.Search, { "aria-labelledby": "search-label" });
  assert.match(labelledBy, /role="img"/);
  assert.match(labelledBy, /aria-labelledby="search-label"/);
  assert.doesNotMatch(labelledBy, /aria-hidden="true"/);
});

test("caller props override defaults while decorative default stays intact", () => {
  const html = render(mod.Check, { strokeWidth: 2, className: "custom", "data-testid": "tick" });
  assert.match(html, /stroke-width="2"/);
  assert.match(html, /class="custom"/);
  assert.match(html, /data-testid="tick"/);
  assert.match(html, /aria-hidden="true"/);
});

test("every manifest icon renders the canonical SVG surface", () => {
  for (const icon of manifest.icons) {
    const html = render(mod[icon.export]);
    assert.match(html, /viewBox="0 0 24 24"/, icon.name);
    assert.match(html, /stroke="currentColor"/, icon.name);
    assert.match(html, /stroke-width="1.5"/, icon.name);
    assert.match(html, /aria-hidden="true"/, icon.name);
    assert.match(html, /<svg /, icon.name);
  }
});

test("raw SVG export matches each source byte-for-byte", () => {
  const distSvg = readdirSync(join(pkgRoot, "dist/svg")).filter((file) => file.endsWith(".svg")).sort();
  const sourceSvg = readdirSync(join(pkgRoot, "icons")).filter((file) => file.endsWith(".svg")).sort();
  assert.deepEqual(distSvg, sourceSvg);
  assert.equal(distSvg.length, 72);
  for (const icon of manifest.icons) {
    assert.equal(icon.file, `svg/${icon.name}.svg`);
    assert.equal(icon.viewBox, "0 0 24 24");
    assert.equal(icon.origin, "original");
    assert.match(icon.pathHash, /^[a-f0-9]{16}$/);
    const dist = readFileSync(join(pkgRoot, "dist/svg", `${icon.name}.svg`), "utf8");
    const source = readFileSync(join(pkgRoot, "icons", `${icon.name}.svg`), "utf8");
    assert.equal(dist, source, `${icon.name}.svg must be copied byte-for-byte`);
  }
  assert.ok(existsSync(join(pkgRoot, "dist/manifest.json")));
});

test("metadata coverage: 9 categories, bilingual titles, original provenance", () => {
  const categories = new Set(manifest.icons.map((icon) => icon.category));
  assert.deepEqual(
    [...categories].sort(),
    ["action", "appearance", "device", "file", "navigation", "object", "people", "status", "time"]
  );
  for (const icon of manifest.icons) {
    assert.ok(icon.title.en && icon.title["zh-CN"], `${icon.name} title`);
    assert.ok(icon.description.en && icon.description["zh-CN"], `${icon.name} description`);
    assert.ok(icon.tags.length >= 2, `${icon.name} tags`);
    assert.ok(["neutral", "mirror"].includes(icon.direction), `${icon.name} direction`);
    assert.equal(icon.origin, "original", `${icon.name} origin`);
    assert.equal(icon.introducedIn, pkg.version);
  }
});

test("VisibleMark keeps the layered V glyph with 2:1 proportions and accessibility defaults", () => {
  const hidden = render(mod.VisibleMark);
  assert.match(hidden, /viewBox="0 0 48 24"/);
  assert.match(hidden, /aria-hidden="true"/);
  assert.match(hidden, /fill="currentColor"/);
  assert.match(hidden, /width="48"/);
  assert.match(hidden, /height="24"/);
  const d = hidden.match(/<path d="([^"]+)"><\/path>/)?.[1] ?? "";
  // Four stacked chevron bands → four subpaths.
  assert.equal((d.match(/M/g) ?? []).length, 4);
  assert.match(d, /^M0 0\.02L11\.92 0\.02/);
  assert.doesNotMatch(hidden, /<rect/);
  assert.doesNotMatch(hidden, /<circle/);

  const sized = render(mod.VisibleMark, { size: 20 });
  assert.match(sized, /width="40"/);
  assert.match(sized, /height="20"/);

  const explicit = render(mod.VisibleMark, { width: 96, height: 48 });
  assert.match(explicit, /width="96"/);
  assert.match(explicit, /height="48"/);

  const labeled = render(mod.VisibleMark, { "aria-label": "VisibleUI", size: 20 });
  assert.match(labeled, /aria-label="VisibleUI"/);
  assert.match(labeled, /role="img"/);
  assert.doesNotMatch(labeled, /aria-hidden="true"/);
});

test("package has no third-party icon library residue and ships the MIT license", () => {
  assert.equal(pkg.license, "MIT");
  assert.equal(pkg.devDependencies?.["lucide-react"], undefined);
  assert.doesNotMatch(pkg.keywords.join(" "), /lucide/i);
  const license = readFileSync(join(pkgRoot, "LICENSE"), "utf8");
  assert.match(license, /MIT License/);
  assert.doesNotMatch(license, /lucide|feather/i);
  for (const file of ["package.json", "dist/index.js", "dist/index.d.ts", "dist/manifest.json"]) {
    const text = readFileSync(join(pkgRoot, file), "utf8");
    assert.doesNotMatch(text, /lucide/i, `${file} must not mention lucide`);
  }
  for (const file of readdirSync(join(pkgRoot, "dist/svg"))) {
    assert.doesNotMatch(readFileSync(join(pkgRoot, "dist/svg", file), "utf8"), /lucide/i);
  }
});
