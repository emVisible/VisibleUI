import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { navGroups } from "../src/nav.ts";
import { buildStylePromptFacts } from "../src/stylePromptFacts.ts";
import { stylePromptCopy } from "../src/content/start/style-prompt.ts";

const docsRoot = resolve(import.meta.dirname, "..");
const root = resolve(docsRoot, "../..");
const errors = [];
let checkedRefs = 0;

const fail = (message) => errors.push(message);
const read = (relativePath) => readFileSync(join(root, relativePath), "utf8");
const readJson = (relativePath) => JSON.parse(read(relativePath));
const CJK = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

const manifest = readJson("packages/tokens/generated/manifest.json");
const reactPkg = readJson("packages/react/package.json");
const rootPkg = readJson("package.json");
const navItems = navGroups.flatMap((group) => group.items);
const facts = buildStylePromptFacts(manifest, navItems);

// Component inventory must match the real package exports.
const nonComponentExports = new Set([".", "./styles.css", "./provider"]);
const exportComponents = Object.keys(reactPkg.exports ?? {})
  .filter((key) => !nonComponentExports.has(key) && !key.startsWith("./locale/"))
  .map((key) => key.replace(/^\.\//, ""))
  .sort();
const navComponents = facts.components.map((item) => item.subpath).sort();
if (JSON.stringify(exportComponents) !== JSON.stringify(navComponents)) {
  fail(
    `component inventory drift: nav=[${navComponents.join(", ")}] exports=[${exportComponents.join(", ")}]`
  );
}
if (facts.componentCount !== facts.components.length) {
  fail("componentCount does not match component list");
}

// CSS variable definitions the prompts may reference.
const cssDefinitionText =
  read("packages/tokens/generated/tokens.css") +
  "\n" +
  read("packages/react/src/styles/visible-ui.css");
const definedVars = new Set(
  [...cssDefinitionText.matchAll(/(--vis-[a-z0-9-]+)\s*:/g)].map((match) => match[1])
);
const rootScripts = new Set(Object.keys(rootPkg.scripts ?? {}));
const promptMarkersFull = [
  "data-mode",
  "--vis-",
  "@layer vis-components",
  '"use client"',
  "forwardRef",
  "VisibleUIMessages",
  "enUS",
  "zhCN",
  "useLocale()",
  'role="alertdialog"',
  "prefers-reduced-motion",
  "pnpm check",
  "pnpm docs:generate",
  "packages/react/src/components/",
  "apps/docs/src/content/components/",
  "--vis-<component>-*",
  "@base-ui/react",
  "axe",
  "DataTable",
  "Provider",
];
const promptMarkersCompact = [
  "data-mode",
  "--vis-",
  "@base-ui/react",
  "VisibleUIProvider",
  "pnpm check",
  '"use client"',
  "forwardRef",
  "prefers-reduced-motion",
  "focus-visible",
];
const lengthBounds = {
  full: { en: [6000, 16000], "zh-CN": [6000, 16000] },
  compact: { en: [500, 2200], "zh-CN": [500, 2200] },
};

for (const locale of ["en", "zh-CN"]) {
  const copy = stylePromptCopy[locale];
  if (typeof copy?.metaTitle !== "string" || !copy.metaTitle.trim()) {
    fail(`${locale}: missing metaTitle`);
  }
  if (typeof copy?.metaDescription !== "string" || !copy.metaDescription.trim()) {
    fail(`${locale}: missing metaDescription`);
  }
  const full = copy.fullPrompt(facts);
  const compact = copy.compactPrompt();

  if (locale === "en") {
    if (CJK.test(full) || CJK.test(compact)) fail("en: prompt contains CJK characters");
    if (CJK.test(JSON.stringify({ title: copy.title, lead: copy.lead, boundary: copy.boundaryText }))) {
      fail("en: page copy contains CJK characters");
    }
  } else if (!CJK.test(full) || !CJK.test(compact)) {
    fail("zh-CN: prompt is missing Chinese content");
  }

  for (const [kind, text] of [
    ["full", full],
    ["compact", compact],
  ]) {
    const [min, max] = lengthBounds[kind][locale];
    if (text.length < min || text.length > max) {
      fail(`${locale} ${kind}: length ${text.length} outside ${min}-${max}`);
    }
    if (text.includes("#/")) fail(`${locale} ${kind}: contains legacy hash link #/`);
  }

  const headings = [...full.matchAll(/^## ([1-7])\./gm)].map((match) => match[1]);
  if (headings.join(",") !== "1,2,3,4,5,6,7") {
    fail(`${locale} full: expected 7 numbered sections, got [${headings.join(", ")}]`);
  }
  for (const marker of promptMarkersFull) {
    if (!full.includes(marker)) fail(`${locale} full: missing required marker ${marker}`);
  }
  for (const marker of promptMarkersCompact) {
    if (!compact.includes(marker)) fail(`${locale} compact: missing required marker ${marker}`);
  }

  const mentionedComponents = facts.components.filter(
    (component) => full.includes(`${component.name} (${component.subpath})`)
  );
  if (mentionedComponents.length !== facts.components.length) {
    fail(`${locale} full: component inventory is incomplete`);
  }

  for (const [kind, text] of [
    ["full", full],
    ["compact", compact],
  ]) {
    for (const match of text.matchAll(/--vis-[a-z0-9-]+/g)) {
      checkedRefs += 1;
      if (!definedVars.has(match[0])) {
        fail(`${locale} ${kind}: unknown CSS variable ${match[0]}`);
      }
    }
    for (const match of text.matchAll(/(?:packages|apps|docs|scripts)\/[A-Za-z0-9._/-]+/g)) {
      const relativePath = match[0].replace(/[.,;:]+$/, "");
      checkedRefs += 1;
      if (!existsSync(join(root, relativePath))) {
        fail(`${locale} ${kind}: missing repository path ${relativePath}`);
      }
    }
    for (const match of text.matchAll(/@visible-ui\/react\/([a-z0-9-]+(?:\.[a-z]+)?)/g)) {
      checkedRefs += 1;
      const subpath = `./${match[1]}`;
      if (!(subpath in (reactPkg.exports ?? {}))) {
        fail(`${locale} ${kind}: unknown @visible-ui/react export ${match[0]}`);
      }
    }
    for (const match of text.matchAll(/\bpnpm\s+([a-z0-9:-]+)/g)) {
      checkedRefs += 1;
      const command = match[1];
      const allowed =
        rootScripts.has(command) ||
        (command === "changeset" && Boolean(rootPkg.devDependencies?.["@changesets/cli"]));
      if (!allowed) fail(`${locale} ${kind}: unknown command pnpm ${command}`);
    }
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(`FAIL ${error}`);
  console.error(`style prompt check failed with ${errors.length} error(s)`);
  process.exit(1);
}
console.log(
  `PASS style prompt check: en + zh-CN full/compact prompts, ${facts.componentCount} components, ${definedVars.size} CSS variables, ${checkedRefs} references verified`
);
