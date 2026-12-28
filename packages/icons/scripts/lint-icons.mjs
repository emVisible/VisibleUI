#!/usr/bin/env node
/**
 * Visible Icons source validator.
 * Checks the strict SVG subset, geometry bounds/grid, metadata schema rules,
 * naming/alias uniqueness and geometry duplication. No third-party parser.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
export const ICONS_DIR = resolve(here, "../icons");

export const SPEC = {
  viewBox: "0 0 24 24",
  width: 24,
  height: 24,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  linecap: "butt",
  linejoin: "miter",
  miterlimit: 4,
  grid: 0.25,
  minCenterline: 2.5,
  maxCenterline: 21.5,
};

const ROOT_ATTRS = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: SPEC.viewBox,
  width: "24",
  height: "24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  "stroke-linecap": "butt",
  "stroke-linejoin": "miter",
  "stroke-miterlimit": "4",
};

const ELEMENT_ATTRS = {
  circle: ["cx", "cy", "r"],
  line: ["x1", "y1", "x2", "y2"],
  rect: ["x", "y", "width", "height"],
  path: ["d"],
  polyline: ["points"],
  polygon: ["points"],
};
const SHAPES = new Set(Object.keys(ELEMENT_ATTRS));

const CATEGORIES = new Set([
  "navigation",
  "action",
  "status",
  "object",
  "file",
  "people",
  "time",
  "device",
  "appearance",
]);
const META_KEYS = new Set([
  "name",
  "export",
  "title",
  "description",
  "category",
  "tags",
  "aliases",
  "direction",
  "origin",
  "introducedIn",
  "updatedIn",
  "author",
  "created",
  "updated",
]);
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PASCAL = /^[A-Z][A-Za-z0-9]*$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const CJK = /[\u3400-\u9fff]/;

const pascal = (name) => name.replace(/(^|-)([a-z0-9])/g, (_, __, ch) => ch.toUpperCase());
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const onGrid = (v) => Math.abs(v * 4 - Math.round(v * 4)) < 1e-9;
const fmtNum = (v) => String(Number(v.toFixed(2)));

function parseAttrs(text) {
  const attrs = {};
  const re = /([a-zA-Z-]+)="([^"]*)"/g;
  let m;
  while ((m = re.exec(text))) {
    if (m[1] in attrs) return { error: `duplicate attribute ${m[1]}` };
    attrs[m[1]] = m[2];
  }
  return { attrs };
}

function sanitizePath(d) {
  if (typeof d !== "string" || !d.length) return { error: "empty path d" };
  if (!/^[MLHVACZ0-9.,\-\s]*$/.test(d)) return { error: `invalid characters in path: ${d}` };
  const tokens = [];
  const re = /([A-Za-z])|(-?\d*\.?\d+)/g;
  let m;
  let consumed = 0;
  while ((m = re.exec(d))) {
    const gap = d.slice(consumed, m.index);
    if (/[^ ,]/.test(gap)) return { error: `unexpected path text "${gap.trim()}"` };
    consumed = m.index + m[0].length;
    tokens.push(m[1] ? { cmd: m[1] } : { num: Number(m[2]) });
  }
  if (/[^ ,]/.test(d.slice(consumed))) return { error: `unexpected trailing path text` };
  return { tokens };
}

function angle(ux, uy, vx, vy) {
  const dot = ux * vx + uy * vy;
  const len = Math.hypot(ux, uy) * Math.hypot(vx, vy);
  if (len === 0) return 0;
  let value = Math.acos(Math.max(-1, Math.min(1, dot / len)));
  if (ux * vy - uy * vx < 0) value = -value;
  return value;
}

function sampleArc(x1, y1, rx, ry, phiDeg, fA, fS, x2, y2, out) {
  if (rx <= 0 || ry <= 0) throw new Error("arc radius must be positive");
  if (rx !== ry || phiDeg !== 0) throw new Error("only circular arcs (rx = ry, rotation 0) are allowed");
  const r = rx;
  const dx = (x1 - x2) / 2;
  const dy = (y1 - y2) / 2;
  const lambda = dx * dx + dy * dy;
  if (lambda > r * r + 1e-9) throw new Error("arc radius is too small for its endpoints");
  const h = Math.sqrt(Math.max(0, (r * r - lambda) / lambda));
  const sign = fA !== fS ? 1 : -1;
  const cxp = sign * h * dy;
  const cyp = sign * h * -dx;
  const cx = cxp + (x1 + x2) / 2;
  const cy = cyp + (y1 + y2) / 2;
  const theta1 = angle(1, 0, (x1 - cx) / r, (y1 - cy) / r);
  let dtheta = angle((x1 - cx) / r, (y1 - cy) / r, (x2 - cx) / r, (y2 - cy) / r);
  if (fS === 0 && dtheta > 0) dtheta -= 2 * Math.PI;
  if (fS === 1 && dtheta < 0) dtheta += 2 * Math.PI;
  const steps = 48;
  for (let i = 1; i <= steps; i += 1) {
    const t = theta1 + (dtheta * i) / steps;
    out.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
  }
  return [x2, y2];
}

function parsePath(d, label) {
  const { tokens, error } = sanitizePath(d);
  if (error) throw new Error(`${label}: ${error}`);
  const points = [];
  let i = 0;
  let cmd = null;
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  let closed = false;
  const nextNumber = (what) => {
    const token = tokens[i];
    if (!token || token.num === undefined) throw new Error(`${label}: expected number for ${what}`);
    i += 1;
    return token.num;
  };
  const checkGrid = (n, what) => {
    if (!isNum(n) || !onGrid(n)) throw new Error(`${label}: ${what} ${n} is off the 0.25 grid`);
    return n;
  };
  while (i < tokens.length) {
    const token = tokens[i];
    if (token.cmd) {
      if (!"MLHVA CZ".replaceAll(" ", "").includes(token.cmd)) {
        throw new Error(`${label}: unsupported path command ${token.cmd}`);
      }
      cmd = token.cmd;
      i += 1;
      if (cmd === "Z") {
        x = startX;
        y = startY;
        closed = true;
        points.push([x, y]);
        cmd = null;
        continue;
      }
    } else if (!cmd) {
      throw new Error(`${label}: number without a command`);
    }
    const repeated = token.num !== undefined;
    if (cmd === "M" || cmd === "L") {
      if (repeated && cmd === "M") cmd = "L";
      const nx = checkGrid(nextNumber("x"), "x");
      const ny = checkGrid(nextNumber("y"), "y");
      if (cmd === "M") {
        x = nx;
        y = ny;
        startX = x;
        startY = y;
        cmd = "L";
      } else {
        x = nx;
        y = ny;
      }
      points.push([x, y]);
    } else if (cmd === "H") {
      x = checkGrid(nextNumber("x"), "x");
      points.push([x, y]);
    } else if (cmd === "V") {
      y = checkGrid(nextNumber("y"), "y");
      points.push([x, y]);
    } else if (cmd === "A") {
      const rx = checkGrid(nextNumber("rx"), "rx");
      const ry = checkGrid(nextNumber("ry"), "ry");
      const rot = checkGrid(nextNumber("rotation"), "rotation");
      const fA = nextNumber("large-arc-flag");
      const fS = nextNumber("sweep-flag");
      if (![0, 1].includes(fA) || ![0, 1].includes(fS)) {
        throw new Error(`${label}: arc flags must be 0 or 1`);
      }
      const nx = checkGrid(nextNumber("x"), "x");
      const ny = checkGrid(nextNumber("y"), "y");
      const end = sampleArc(x, y, rx, ry, rot, fA, fS, nx, ny, points);
      x = end[0];
      y = end[1];
    } else if (cmd === "C") {
      const x1 = checkGrid(nextNumber("x1"), "x1");
      const y1 = checkGrid(nextNumber("y1"), "y1");
      const x2 = checkGrid(nextNumber("x2"), "x2");
      const y2 = checkGrid(nextNumber("y2"), "y2");
      const nx = checkGrid(nextNumber("x"), "x");
      const ny = checkGrid(nextNumber("y"), "y");
      const steps = 32;
      const sx = x;
      const sy = y;
      for (let s = 1; s <= steps; s += 1) {
        const t = s / steps;
        const u = 1 - t;
        points.push([
          u * u * u * sx + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * nx,
          u * u * u * sy + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * ny,
        ]);
      }
      x = nx;
      y = ny;
    }
  }
  return { points, closed };
}

function parseSvg(text, name) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");
  if (lines.length < 3) throw new Error(`${name}: SVG must have a root, children and a closing tag`);
  const open = lines[0].match(/^<svg\s+(.+?)>$/);
  if (!open) throw new Error(`${name}: first line must be the <svg> root`);
  const root = parseAttrs(open[1]);
  if (root.error) throw new Error(`${name}: ${root.error}`);
  for (const key of Object.keys(ROOT_ATTRS)) {
    if (root.attrs[key] !== ROOT_ATTRS[key]) {
      throw new Error(`${name}: root ${key} must be "${ROOT_ATTRS[key]}" (got ${root.attrs[key] ?? "missing"})`);
    }
  }
  for (const key of Object.keys(root.attrs)) {
    if (!(key in ROOT_ATTRS)) throw new Error(`${name}: unexpected root attribute ${key}`);
  }
  if (lines[lines.length - 1].trim() !== "</svg>") throw new Error(`${name}: missing </svg>`);
  const elements = [];
  for (const raw of lines.slice(1, -1)) {
    const line = raw.trim();
    const match = line.match(/^<([a-z]+)\s+(.+?)\/>$/);
    if (!match) throw new Error(`${name}: unsupported SVG line: ${line}`);
    const tag = match[1];
    if (!SHAPES.has(tag)) throw new Error(`${name}: <${tag}> is outside the allowed subset`);
    const parsed = parseAttrs(match[2]);
    if (parsed.error) throw new Error(`${name}: ${parsed.error}`);
    const attrs = parsed.attrs;
    for (const key of Object.keys(attrs)) {
      if (!ELEMENT_ATTRS[tag].includes(key)) throw new Error(`${name}: <${tag}> attribute ${key} is not allowed`);
    }
    for (const key of ELEMENT_ATTRS[tag]) {
      if (!(key in attrs)) throw new Error(`${name}: <${tag}> is missing ${key}`);
    }
    const converted = {};
    for (const [key, value] of Object.entries(attrs)) {
      if (key === "d" || key === "points") {
        converted[key] = value;
      } else {
        if (!/^-?\d+(?:\.\d+)?$/.test(value)) throw new Error(`${name}: <${tag}>.${key} is not a number: ${value}`);
        const num = Number(value);
        if (!onGrid(num)) throw new Error(`${name}: <${tag}>.${key}=${value} is off the 0.25 grid`);
        converted[key] = num;
      }
    }
    elements.push({ tag, attrs: converted });
  }
  if (elements.length === 0) throw new Error(`${name}: icon has no shapes`);
  if (elements.length > 18) throw new Error(`${name}: too many shapes (${elements.length} > 18)`);
  return elements;
}

function geometryPoints(elements, name) {
  const points = [];
  elements.forEach((el, index) => {
    const a = el.attrs;
    const label = `${name}[${index}]`;
    if (el.tag === "circle") {
      if (a.r <= 0) throw new Error(`${label}: circle radius must be positive`);
      points.push([a.cx - a.r, a.cy], [a.cx + a.r, a.cy], [a.cx, a.cy - a.r], [a.cx, a.cy + a.r]);
    } else if (el.tag === "rect") {
      if (a.width <= 0 || a.height <= 0) throw new Error(`${label}: rect size must be positive`);
      points.push([a.x, a.y], [a.x + a.width, a.y + a.height]);
    } else if (el.tag === "line") {
      points.push([a.x1, a.y1], [a.x2, a.y2]);
    } else if (el.tag === "path") {
      const parsed = parsePath(a.d, label);
      points.push(...parsed.points);
    } else if (el.tag === "polyline" || el.tag === "polygon") {
      const nums = a.points.trim().split(/[\s,]+/).map(Number);
      if (nums.length < 4 || nums.length % 2 !== 0 || nums.some((n) => !isNum(n) || !onGrid(n))) {
        throw new Error(`${label}: invalid points`);
      }
      for (let k = 0; k < nums.length; k += 2) points.push([nums[k], nums[k + 1]]);
    }
  });
  return points;
}

function validateMeta(meta, file, errors) {
  const fail = (msg) => errors.push(`${file}: ${msg}`);
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    fail("metadata must be a JSON object");
    return;
  }
  for (const key of Object.keys(meta)) if (!META_KEYS.has(key)) fail(`unexpected field ${key}`);
  for (const key of META_KEYS) if (!(key in meta)) fail(`missing field ${key}`);
  if (typeof meta.name !== "string" || !KEBAB.test(meta.name)) fail("name must be kebab-case");
  if (typeof meta.export !== "string" || !PASCAL.test(meta.export)) fail("export must be PascalCase");
  if (typeof meta.name === "string" && meta.name !== file) fail(`name "${meta.name}" must match file "${file}"`);
  if (meta.name && meta.export && pascal(meta.name) !== meta.export) {
    fail(`export "${meta.export}" must match "${pascal(meta.name)}"`);
  }
  for (const field of ["title", "description"]) {
    const value = meta[field];
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      fail(`${field} must be an object with en and zh-CN`);
      continue;
    }
    for (const key of Object.keys(value)) if (!["en", "zh-CN"].includes(key)) fail(`${field}.${key} is not allowed`);
    for (const key of ["en", "zh-CN"]) {
      if (typeof value?.[key] !== "string" || value[key].trim() === "") fail(`${field}.${key} must be a non-empty string`);
    }
    if (typeof value?.en === "string" && CJK.test(value.en)) fail(`${field}.en must not contain CJK`);
    if (typeof value?.["zh-CN"] === "string" && !CJK.test(value["zh-CN"])) fail(`${field}.zh-CN must contain Chinese`);
  }
  if (!CATEGORIES.has(meta.category)) fail(`category "${meta.category}" is not allowed`);
  if (!Array.isArray(meta.tags) || meta.tags.length < 2) fail("tags must contain at least 2 entries");
  else {
    if (new Set(meta.tags).size !== meta.tags.length) fail("tags must be unique");
    for (const tag of meta.tags) if (typeof tag !== "string" || !tag.trim()) fail("tags must be non-empty strings");
  }
  if (!Array.isArray(meta.aliases)) fail("aliases must be an array");
  else {
    if (new Set(meta.aliases).size !== meta.aliases.length) fail("aliases must be unique");
    for (const alias of meta.aliases) if (typeof alias !== "string" || !PASCAL.test(alias)) fail(`alias "${alias}" must be PascalCase`);
  }
  if (!["neutral", "mirror"].includes(meta.direction)) fail("direction must be neutral or mirror");
  if (meta.origin !== "original") fail('origin must be "original"');
  if (typeof meta.introducedIn !== "string" || !SEMVER.test(meta.introducedIn)) fail("introducedIn must be semver");
  if (typeof meta.updatedIn !== "string" || !SEMVER.test(meta.updatedIn)) fail("updatedIn must be semver");
  if (typeof meta.author !== "string" || meta.author.trim() === "") fail("author is required");
  for (const field of ["created", "updated"]) {
    if (typeof meta[field] !== "string" || !DATE.test(meta[field]) || Number.isNaN(Date.parse(meta[field]))) {
      fail(`${field} must be YYYY-MM-DD`);
    }
  }
}

export function loadIcons({ dir = ICONS_DIR } = {}) {
  const errors = [];
  const warnings = [];
  const files = readdirSync(dir).sort();
  const svgNames = files.filter((f) => f.endsWith(".svg")).map((f) => f.slice(0, -4));
  const jsonNames = files.filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
  for (const name of svgNames) if (!jsonNames.includes(name)) errors.push(`${name}.svg: missing ${name}.json`);
  for (const name of jsonNames) if (!svgNames.includes(name)) errors.push(`${name}.json: missing ${name}.svg`);
  if (svgNames.length === 0) errors.push("no icon sources found");

  const records = [];
  const exportOwner = new Map();
  const hashOwner = new Map();
  for (const name of svgNames) {
    const jsonPath = join(dir, `${name}.json`);
    const svgPath = join(dir, `${name}.svg`);
    if (!existsSync(jsonPath) || !existsSync(svgPath)) continue;
    let meta;
    try {
      meta = JSON.parse(readFileSync(jsonPath, "utf8"));
    } catch (error) {
      errors.push(`${name}.json: invalid JSON (${error.message})`);
      continue;
    }
    const before = errors.length;
    validateMeta(meta, name, errors);
    let elements = [];
    let points = [];
    try {
      elements = parseSvg(readFileSync(svgPath, "utf8"), `${name}.svg`);
      points = geometryPoints(elements, name);
    } catch (error) {
      errors.push(error.message);
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const [px, py] of points) {
      if (!isNum(px) || !isNum(py)) errors.push(`${name}.svg: non-finite geometry point`);
      minX = Math.min(minX, px);
      minY = Math.min(minY, py);
      maxX = Math.max(maxX, px);
      maxY = Math.max(maxY, py);
    }
    if (points.length && (minX < SPEC.minCenterline - 1e-6 || minY < SPEC.minCenterline - 1e-6 || maxX > SPEC.maxCenterline + 1e-6 || maxY > SPEC.maxCenterline + 1e-6)) {
      errors.push(
        `${name}.svg: centerline bounds [${fmtNum(minX)}, ${fmtNum(minY)}] – [${fmtNum(maxX)}, ${fmtNum(maxY)}] exceed [${SPEC.minCenterline}, ${SPEC.maxCenterline}]`
      );
    }
    const canonical = elements
      .map((el) => `${el.tag}:${JSON.stringify(Object.keys(el.attrs).sort().map((k) => [k, el.attrs[k]]))}`)
      .join("|");
    const pathHash = createHash("sha256").update(canonical).digest("hex").slice(0, 16);
    const svgText = readFileSync(svgPath, "utf8");
    if (errors.length === before && meta && typeof meta === "object") {
      for (const exportName of [meta.export, ...(Array.isArray(meta.aliases) ? meta.aliases : [])]) {
        if (exportOwner.has(exportName)) {
          errors.push(`${name}.json: export/alias "${exportName}" collides with ${exportOwner.get(exportName)}`);
        } else {
          exportOwner.set(exportName, name);
        }
      }
      if (hashOwner.has(pathHash)) errors.push(`${name}.svg: geometry duplicates ${hashOwner.get(pathHash)}`);
      else hashOwner.set(pathHash, name);
    }
    records.push({ name, meta, elements, points, pathHash, svgText, bounds: { minX, minY, maxX, maxY } });
  }
  return { records, errors, warnings };
}

function main() {
  const { records, errors, warnings } = loadIcons();
  if (warnings.length) for (const warning of warnings) console.warn(`warn: ${warning}`);
  if (errors.length) {
    console.error(`icons:lint FAILED (${errors.length})`);
    for (const error of errors) console.error(` - ${error}`);
    process.exit(1);
  }
  const categories = {};
  for (const record of records) categories[record.meta.category] = (categories[record.meta.category] ?? 0) + 1;
  console.log(
    `icons:lint PASS — ${records.length} icons · ${Object.entries(categories)
      .map(([k, v]) => `${k} ${v}`)
      .join(", ")}`
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
