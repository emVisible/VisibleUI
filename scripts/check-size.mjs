import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve(import.meta.dirname, "..");
const reactDist = join(root, "packages/react/dist");
const consumerDist = join(root, "apps/consumer-smoke/dist");
const rscBuild = join(root, "apps/rsc-smoke/.next/BUILD_ID");
const rscHtml = join(root, "apps/rsc-smoke/.next/server/app/index.html");

const KB = 1000;
let failed = false;
const budgets = {
  jsRaw: 110 * KB,
  jsGzip: 25.5 * KB,
  cssRaw: 90 * KB,
  cssGzip: 11.5 * KB,
};

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const iconsDist = join(root, "packages/icons/dist");
if (!existsSync(join(iconsDist, "index.js")) || !existsSync(join(iconsDist, "manifest.json"))) {
  console.error("FAIL: packages/icons/dist missing — run pnpm --filter @visible-ui/icons build first");
  process.exit(1);
}
{
  const iconJs = readFileSync(join(iconsDist, "index.js"));
  const iconManifest = readFileSync(join(iconsDist, "manifest.json"));
  const iconGzip = gzipSync(iconJs, { level: 9 }).length;
  const budgets = [
    ["index.js raw", iconJs.length, 25 * KB],
    ["index.js gzip", iconGzip, 6 * KB],
    ["manifest.json raw", iconManifest.length, 50 * KB],
  ];
  const parts = [];
  for (const [label, value, max] of budgets) {
    const ok = value <= max;
    if (!ok) failed = true;
    parts.push(`${label}=${(value / KB).toFixed(2)}kB/${(max / KB).toFixed(2)}kB${ok ? "" : " FAIL"}`);
  }
  console.log(`Icons package: ${parts.join(" · ")}`);
}

if (!existsSync(reactDist)) {
  console.error("FAIL: packages/react/dist missing — run pnpm --filter @visible-ui/react build first");
  process.exit(1);
}

const files = walk(reactDist).filter((file) => !file.endsWith(".map"));
const componentOutputs = files
  .filter((file) => file.includes("/components/") && file.endsWith(".js"))
  .sort();
const missingDirective = componentOutputs.filter(
  (file) => !readFileSync(file, "utf8").startsWith('"use client";'),
);
if (missingDirective.length > 0) {
  console.error(
    `FAIL: missing "use client" module boundary: ${missingDirective.map((file) => relative(root, file)).join(", ")}`,
  );
  failed = true;
}
if (componentOutputs.length < 30) {
  console.error(`FAIL: expected at least 30 component outputs, found ${componentOutputs.length}`);
  failed = true;
}
console.log(`RSC boundaries: ${componentOutputs.length} component modules keep "use client"`);
const js = Buffer.concat(
  files.filter((file) => /\.(m?js)$/.test(file)).sort().map((file) => readFileSync(file)),
);
const css = Buffer.concat(
  files.filter((file) => file.endsWith(".css")).sort().map((file) => readFileSync(file)),
);

const metrics = {
  jsRaw: js.length,
  jsGzip: gzipSync(js, { level: 9 }).length,
  cssRaw: css.length,
  cssGzip: gzipSync(css, { level: 9 }).length,
};

const line = [];
for (const [key, max] of Object.entries(budgets)) {
  const value = metrics[key];
  const ok = value <= max;
  if (!ok) failed = true;
  line.push(`${key}=${(value / KB).toFixed(2)}kB/${(max / KB).toFixed(2)}kB${ok ? "" : " FAIL"}`);
}
console.log(`React package totals: ${line.join(" · ")}`);

const consumerJs = join(consumerDist, "assets/app.js");
const consumerCss = join(consumerDist, "assets/index.css");
const buttonOnlyJs = join(consumerDist, "button-only/assets/app.js");
const buttonOnlyCss = join(consumerDist, "button-only/assets/button-only.css");
if (!existsSync(consumerJs) || !existsSync(consumerCss)) {
  console.error("FAIL: consumer smoke output missing — run pnpm --filter @visible-ui/consumer-smoke build");
  process.exit(1);
}
const consumerSource = readFileSync(consumerJs, "utf8");
const requiredConsumerMarkers = [
  "vis-field__control",
  "vis-field__error",
  "Enter a valid email address.",
  "vis-combobox__control",
  "vis-number-field__group",
  "vis-toast__viewport",
  "vis-drawer__panel",
  "vis-data-table",
  "vis-nav-list__link",
  "vis-scroll-area",
  "vis-code-block",
  "关闭",
];
const missingConsumerMarkers = requiredConsumerMarkers.filter(
  (marker) => !consumerSource.includes(marker),
);
if (missingConsumerMarkers.length > 0) {
  console.error(
    `FAIL: consumer smoke missing Field/error/provider markers: ${missingConsumerMarkers.join(", ")}`,
  );
  failed = true;
}
console.log(
  `Consumer smoke (Field form + error + provider messages): JS ${(statSync(consumerJs).size / KB).toFixed(2)} kB, CSS ${(statSync(consumerCss).size / KB).toFixed(2)} kB`,
);

if (!existsSync(buttonOnlyJs) || !existsSync(buttonOnlyCss)) {
  console.error("FAIL: Button-only consumer output missing — run pnpm --filter @visible-ui/consumer-smoke build");
  process.exit(1);
}
const buttonOnlySource = readFileSync(buttonOnlyJs, "utf8");
const forbidden = [
  "vis-field",
  "vis-combobox__control",
  "vis-number-field__group",
  "vis-toast__viewport",
  "vis-drawer__panel",
  "vis-data-table",
  "vis-dialog__popup",
  "vis-accordion__trigger",
  "vis-table__caption",
  "vis-menu__item",
  "vis-popover__description",
  "vis-select-trigger",
  "vis-nav-list",
  "vis-scroll-area",
  "vis-code-block",
];
const leaked = forbidden.filter((marker) => buttonOnlySource.includes(marker));
if (leaked.length > 0) {
  console.error(`FAIL: unused component code leaked into Button-only consumer: ${leaked.join(", ")}`);
  failed = true;
}
if (!buttonOnlySource.includes("vis-button")) {
  console.error("FAIL: Button code missing from Button-only consumer bundle");
  failed = true;
}
console.log(
  `Consumer smoke (Button subpath only): JS ${(statSync(buttonOnlyJs).size / KB).toFixed(2)} kB, CSS ${(statSync(buttonOnlyCss).size / KB).toFixed(2)} kB, unused markers=${leaked.length}`,
);

if (!existsSync(rscBuild)) {
  console.error("FAIL: Next RSC smoke build missing — run pnpm --filter @visible-ui/rsc-smoke build");
  failed = true;
} else if (!existsSync(rscHtml)) {
  console.error(`FAIL: Next RSC smoke prerendered page missing: ${relative(root, rscHtml)}`);
  failed = true;
} else {
  const rscSource = readFileSync(rscHtml, "utf8");
  const rscMarkers = [
    "vis-field__control",
    "vis-number-field__group",
    "vis-scroll-area",
    "Server-rendered fieldset",
    "关闭",
  ];
  const missingRscMarkers = rscMarkers.filter((marker) => !rscSource.includes(marker));
  if (missingRscMarkers.length > 0) {
    console.error(`FAIL: RSC smoke HTML missing markers: ${missingRscMarkers.join(", ")}`);
    failed = true;
  } else {
    console.log(
      `Next RSC smoke build present: ${relative(root, rscBuild)} (Server Component Field markup + provider messages prerendered)`,
    );
  }
}


/* -------------------------------------------------------------------------- */
/* Multi-platform packages: charts (/core /web /native) + native components   */
/* -------------------------------------------------------------------------- */

function entryClosure(distDir, entry) {
  const seen = new Set();
  const normalize = (fromRel, spec) => {
    const parts = fromRel.split("/").slice(0, -1);
    for (const piece of spec.split("/")) {
      if (piece === "." || piece === "") continue;
      if (piece === "..") parts.pop();
      else parts.push(piece);
    }
    return parts.join("/");
  };
  const visit = (relPath) => {
    if (seen.has(relPath)) return;
    const full = join(distDir, relPath);
    if (!existsSync(full)) return;
    seen.add(relPath);
    const text = readFileSync(full, "utf8");
    for (const match of text.matchAll(/["'](\.{1,2}\/[^"']+\.js)["']/g)) {
      visit(normalize(relPath, match[1]));
    }
  };
  visit(entry);
  return [...seen].sort();
}

function bundleMetrics(distDir, files) {
  const raw = Buffer.concat(files.map((file) => readFileSync(join(distDir, file))));
  return { raw: raw.length, gzip: gzipSync(raw, { level: 9 }).length, files };
}

function checkMultiBudget(label, metrics, budget) {
  const rawOk = metrics.raw <= budget.raw;
  const gzipOk = metrics.gzip <= budget.gzip;
  if (!rawOk || !gzipOk) {
    console.error(
      `FAIL: ${label} ${(metrics.raw / KB).toFixed(2)}/${(budget.raw / KB).toFixed(1)} kB raw · ${(metrics.gzip / KB).toFixed(2)}/${(budget.gzip / KB).toFixed(1)} kB gzip (${metrics.files.join(", ")})`
    );
    failed = true;
  } else {
    console.log(
      `${label}: ${(metrics.raw / KB).toFixed(2)}/${(budget.raw / KB).toFixed(1)} kB raw · ${(metrics.gzip / KB).toFixed(2)}/${(budget.gzip / KB).toFixed(1)} kB gzip [${metrics.files.length} file(s)]`
    );
  }
}

function bareImports(distDir, files) {
  const out = new Set();
  for (const file of files) {
    const text = readFileSync(join(distDir, file), "utf8");
    for (const match of text.matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)) {
      if (!match[1].startsWith(".") && !match[1].startsWith("/")) out.add(match[1]);
    }
  }
  return [...out];
}

const chartsDist = join(root, "packages/charts/dist");
const nativeDist = join(root, "packages/native/dist");

if (existsSync(chartsDist)) {
  const core = bundleMetrics(chartsDist, entryClosure(chartsDist, "core.js"));
  const web = bundleMetrics(chartsDist, entryClosure(chartsDist, "web.js"));
  const nativeCharts = bundleMetrics(chartsDist, entryClosure(chartsDist, "native.js"));
  checkMultiBudget("Charts /core entry", core, { raw: 40 * KB, gzip: 12 * KB });
  checkMultiBudget("Charts /web entry", web, { raw: 90 * KB, gzip: 24 * KB });
  checkMultiBudget("Charts /native entry", nativeCharts, { raw: 85 * KB, gzip: 23 * KB });
  for (const [name, metrics, forbidden] of [
    ["Charts /core", core, [/^react($|\/)/, /^react-native($|\/)/, /^@visible-ui\//]],
    ["Charts /web", web, [/^react-native($|\/)/]],
    ["Charts /native", nativeCharts, [/^react-dom($|\/)/, /^@visible-ui\/react($|\/)/]],
  ]) {
    const leaks = bareImports(chartsDist, metrics.files).filter((id) =>
      forbidden.some((pattern) => pattern.test(id))
    );
    if (leaks.length > 0) {
      console.error(`FAIL: ${name} imports forbidden runtime: ${leaks.join(", ")}`);
      failed = true;
    }
  }
  const cssPath = join(chartsDist, "visible-ui-charts.css");
  if (existsSync(cssPath)) {
    const css = readFileSync(cssPath);
    checkMultiBudget(
      "Charts styles.css",
      { raw: css.length, gzip: gzipSync(css, { level: 9 }).length, files: ["visible-ui-charts.css"] },
      { raw: 4 * KB, gzip: 1.2 * KB }
    );
  } else {
    console.error("FAIL: Charts styles.css missing");
    failed = true;
  }
  console.log("PASS: charts entry closures keep /core React-free, /web RN-free and /native DOM-free");
} else {
  console.error("FAIL: packages/charts/dist missing — run pnpm --filter @visible-ui/charts build first");
  failed = true;
}

if (existsSync(nativeDist)) {
  const nativePkg = JSON.parse(readFileSync(join(root, "packages/native/package.json"), "utf8"));
  const exportEntries = Object.entries(nativePkg.exports ?? {})
    .filter(([key]) => key !== ".")
    .map(([key, value]) => [key, value.import.replace(/^\.\/dist\//, "")]);
  const missing = exportEntries.filter(([, file]) => !existsSync(join(nativeDist, file)));
  if (missing.length > 0) {
    console.error(`FAIL: native subpath outputs missing: ${missing.map(([key]) => key).join(", ")}`);
    failed = true;
  }
  const allFiles = walk(nativeDist).filter((file) => file.endsWith(".js"));
  const forbiddenNative = allFiles.filter((file) => {
    const text = readFileSync(file, "utf8");
    return /from\s*["']react-native-(skia|reanimated|gesture-handler)["']/.test(text);
  });
  if (forbiddenNative.length > 0) {
    console.error(
      `FAIL: native static primitives pull optional animation peers: ${forbiddenNative.map((f) => relative(root, f)).join(", ")}`
    );
    failed = true;
  }
  const rootImports = bareImports(nativeDist, entryClosure(nativeDist, "index.js"));
  if (rootImports.includes("react-native")) {
    console.error("FAIL: native root theme entry imports react-native (should stay pure data)");
    failed = true;
  }
  const totalNative = bundleMetrics(nativeDist, allFiles.map((file) => relative(nativeDist, file)));
  checkMultiBudget("Native package total JS", totalNative, { raw: 60 * KB, gzip: 13 * KB });
  let largest = { key: "", raw: 0, gzip: 0 };
  for (const [key, file] of exportEntries) {
    const metrics = bundleMetrics(nativeDist, entryClosure(nativeDist, file));
    if (metrics.raw > largest.raw) largest = { key, raw: metrics.raw, gzip: metrics.gzip };
  }
  checkMultiBudget(
    `Native largest subpath (${largest.key})`,
    { ...largest, files: [] },
    { raw: 18 * KB, gzip: 5.5 * KB }
  );
  console.log(
    `PASS: native subpath outputs present (${exportEntries.length}), root stays theme-only, no optional animation peers pulled`
  );
} else {
  console.error("FAIL: packages/native/dist missing — run pnpm --filter @visible-ui/native build first");
  failed = true;
}

if (failed) process.exit(1);
console.log("PASS: size budgets and consumer tree-shaking checks");
