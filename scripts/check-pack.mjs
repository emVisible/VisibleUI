#!/usr/bin/env node
/**
 * Release packaging gate: every publishable package must ship its exported
 * entry points, types, CSS, README and LICENSE, without leaking source/tests.
 * Runs `npm pack --dry-run --json` per package (no tarball written).
 */
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PACKAGES = ["tokens", "icons", "react", "charts", "native"];
const EXPECTED_VERSION = "0.7.0-beta.1";
const failures = [];

function collectExportFiles(value, out = [], wildcards = []) {
  if (typeof value === "string") {
    if (value.startsWith("./")) {
      const target = value.slice(2);
      if (target.includes("*")) wildcards.push(target);
      else out.push(target);
    }
  } else if (value && typeof value === "object") {
    for (const child of Object.values(value)) collectExportFiles(child, out, wildcards);
  }
  return out;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

for (const name of PACKAGES) {
  const dir = join(root, "packages", name);
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  if (pkg.license !== "MIT") failures.push(`${pkg.name}: license is ${pkg.license ?? "missing"} (expected MIT)`);
  if (pkg.version !== EXPECTED_VERSION) failures.push(`${pkg.name}: version ${pkg.version} (expected ${EXPECTED_VERSION})`);

  let report;
  try {
    const stdout = execFileSync("npm", ["pack", "--dry-run", "--json"], {
      cwd: dir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    report = JSON.parse(stdout)[0];
  } catch (error) {
    failures.push(`${pkg.name}: npm pack --dry-run failed (${error.message})`);
    continue;
  }
  const files = new Set(report.files.map((file) => file.path.replace(/^\.\//, "")));
  const wildcards = [];
  const exports = collectExportFiles(pkg.exports, [], wildcards);
  const required = ["package.json", "README.md", "LICENSE", ...exports];
  for (const file of required) {
    if (!existsSync(join(dir, file))) failures.push(`${pkg.name}: exported/missing file ${file} is not on disk`);
    else if (!files.has(file)) failures.push(`${pkg.name}: ${file} missing from packed tarball`);
  }
  for (const pattern of wildcards) {
    const regex = new RegExp(`^${pattern.split("*").map(escapeRegExp).join("[^/]+")}$`);
    const matched = [...files].filter((file) => regex.test(file));
    if (matched.length === 0) failures.push(`${pkg.name}: wildcard export ${pattern} matches no packed files`);
    console.log(`${pkg.name}: wildcard ${pattern} → ${matched.length} packed files`);
  }
  for (const file of files) {
    if (/^(src|__tests__|test|tests|node_modules)\//.test(file) || /\.(test|spec)\.[cm]?[jt]sx?$/.test(file) || /^tsconfig.*\.json$/.test(file)) {
      failures.push(`${pkg.name}: unexpected file in pack: ${file}`);
    }
  }
  if (name === "icons") {
    for (const file of files) {
      if (/^(icons|scripts|schema)\//.test(file)) failures.push(`${pkg.name}: unexpected source file in pack: ${file}`);
    }
    const iconPkgText = JSON.stringify(pkg);
    if (/lucide/i.test(iconPkgText)) failures.push(`${pkg.name}: package.json still references lucide`);
    const svgFiles = [...files].filter((file) => /^dist\/svg\/[a-z0-9-]+\.svg$/.test(file));
    if (svgFiles.length !== 72) failures.push(`${pkg.name}: expected 72 raw svg files in tarball, found ${svgFiles.length}`);
    for (const file of files) {
      if (!/^dist\/.*\.(js|json|d\.ts|svg)$/.test(file)) continue;
      const text = readFileSync(join(dir, file), "utf8");
      if (/lucide/i.test(text)) failures.push(`${pkg.name}: third-party reference (lucide) in packed ${file}`);
    }
  }
  console.log(`${pkg.name}@${pkg.version}: ${files.size} files, ${required.length} required entries verified`);
}

if (failures.length) {
  console.error(`\ncheck:pack FAILED (${failures.length})`);
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}
console.log("check:pack PASS");
