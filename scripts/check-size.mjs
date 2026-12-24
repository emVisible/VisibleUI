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
  jsRaw: 88 * KB,
  jsGzip: 20 * KB,
  cssRaw: 75 * KB,
  cssGzip: 10 * KB,
};

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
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

if (failed) process.exit(1);
console.log("PASS: size budgets and consumer tree-shaking checks");
