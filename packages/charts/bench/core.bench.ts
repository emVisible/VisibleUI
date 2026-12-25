import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  buildBarMarkScene,
  buildCartesianModel,
  buildCartesianSummary,
  buildDonutCenterScene,
  buildDonutMarkScene,
  buildGridScene,
  buildLineMarkScene,
  buildRadialModel,
  buildRadialSummary,
  buildSceneStats,
  buildXAxisScene,
  buildYAxisScene,
} from "../src/core";
import { defaultsForBench, type BenchPalette } from "./fixtures";
import { chooseRenderer } from "../src/web/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const palette: BenchPalette = defaultsForBench;
const LABEL = "Chart";

function lineData(points: number) {
  return Array.from({ length: points }, (_, i) => ({
    x: i,
    signal: Math.round(Math.sin(i / 18) * 36 + Math.sin(i / 7) * 14 + Math.cos(i / 43) * 10 + 50),
  }));
}

function barData(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    category: `C${i + 1}`,
    desktop: 20 + ((i * 17) % 60),
    mobile: 12 + ((i * 11) % 40),
  }));
}

function measure(fn: () => void, iterations: number) {
  for (let i = 0; i < Math.min(5, iterations); i += 1) fn();
  const start = performance.now();
  for (let i = 0; i < iterations; i += 1) fn();
  const elapsed = performance.now() - start;
  return { iterations, totalMs: Number(elapsed.toFixed(2)), avgMs: Number((elapsed / iterations).toFixed(4)) };
}

interface ResultRow {
  case: string;
  iterations: number;
  avgMs: number;
  totalMs: number;
  meta?: Record<string, number | string>;
}

const results: ResultRow[] = [];

function lineScene(points: number, downsampling: boolean) {
  const data = lineData(points);
  const model = buildCartesianModel({
    data,
    xKey: "x",
    series: [{ key: "signal", label: "Signal" }],
    width: 640,
    height: 320,
    palette,
    xType: "number",
    includeZero: false,
  });
  const grid = buildGridScene(model, palette, { value: true });
  const axes = [
    ...buildXAxisScene(model, palette),
    ...buildYAxisScene(model, palette),
  ];
  const line = buildLineMarkScene(model, palette, {
    seriesKey: "signal",
    downsampling,
    showPoints: false,
  });
  const summary = buildCartesianSummary(model, { kind: LABEL });
  const scene = [...grid, ...axes, ...line];
  return { scene, summary, stats: buildSceneStats(scene) };
}

describe("VisibleUI charts benchmark", () => {
  it("measures core model / scene / downsampling costs and records a baseline", () => {
    const lineIterations: Record<number, number> = { 100: 400, 1000: 80, 10000: 18 };

    for (const points of [100, 1000, 10000]) {
      const iterations = lineIterations[points];
      const row = measure(() => {
        lineScene(points, true);
      }, iterations);
      const stats = lineScene(points, true).stats;
      results.push({
        case: `line-${points}-points-downsampled`,
        ...row,
        meta: { sceneNodes: stats.nodes, scenePoints: stats.points },
      });
    }

    // Raw (no downsampling) comparison on the dense dataset shows the benefit.
    const rawIterations = 6;
    const raw = measure(() => {
      lineScene(10000, false);
    }, rawIterations);
    const rawStats = lineScene(10000, false).stats;
    const sampledStats = lineScene(10000, true).stats;
    results.push({
      case: "line-10000-points-raw",
      ...raw,
      meta: { sceneNodes: rawStats.nodes, scenePoints: rawStats.points },
    });
    const sampled = results.find((row) => row.case === "line-10000-points-downsampled");
    if (sampled) {
      results.push({
        case: "downsampling-vs-raw-core-time-ratio-10000",
        iterations: 1,
        totalMs: Number((raw.avgMs / sampled.avgMs).toFixed(2)),
        avgMs: Number((raw.avgMs / sampled.avgMs).toFixed(2)),
        meta: {
          rawPoints: rawStats.points,
          sampledPoints: sampledStats.points,
          pointsReduction: `${Math.round((1 - sampledStats.points / rawStats.points) * 100)}%`,
        },
      });
    }

    for (const bars of [20, 100]) {
      const data = barData(bars);
      const row = measure(() => {
        const model = buildCartesianModel({
          data,
          xKey: "category",
          series: [{ key: "desktop" }, { key: "mobile" }],
          width: 640,
          height: 320,
          palette,
          includeZero: true,
          band: true,
        });
        const scene = [
          ...buildGridScene(model, palette),
          ...buildXAxisScene(model, palette),
          ...buildYAxisScene(model, palette),
          ...buildBarMarkScene(model, palette),
        ];
        buildCartesianSummary(model, { kind: LABEL });
        buildSceneStats(scene);
      }, bars === 20 ? 600 : 160);
      results.push({ case: `bar-${bars}-categories-two-series`, ...row });
    }

    const donutRow = measure(() => {
      const model = buildRadialModel({
        data: [
          { name: "Desktop", value: 52 },
          { name: "Mobile", value: 36 },
          { name: "Tablet", value: 12 },
        ],
        labelKey: "name",
        valueKey: "value",
        width: 320,
        height: 320,
        palette,
      });
      buildDonutMarkScene(model);
      buildDonutCenterScene(model, palette);
      buildRadialSummary(model);
    }, 1000);
    results.push({ case: "donut-3-slices", ...donutRow });

    // Renderer threshold evidence: Scene primitive count feeds chooseRenderer.
    const rendererEvidence: Record<string, unknown> = {};
    for (const points of [100, 1000, 10000]) {
      const scene = lineScene(points, true).scene;
      const stats = buildSceneStats(scene);
      const choice = chooseRenderer(scene);
      rendererEvidence[`line-${points}`] = {
        nodes: stats.nodes,
        points: stats.points,
        total: stats.nodes + stats.points,
        renderer: choice,
      };
    }
    const dense = lineScene(10000, false).scene;
    rendererEvidence["line-10000-raw-total"] = {
      ...buildSceneStats(dense),
      renderer: chooseRenderer(dense),
    };

    const payload = {
      generatedAt: new Date().toISOString(),
      environment: {
        node: process.version,
        platform: `${os.platform()} ${os.arch()}`,
        cpu: os.cpus()[0]?.model ?? "unknown",
        cores: os.cpus().length,
      },
      rendererBudget: 600,
      rendererEvidence,
      results,
      native: {
        status: "not-measured",
        note: "Core timings apply to both renderers; native first-paint / frame / memory numbers need a Development Build on a simulator or device and are tracked as unverified.",
      },
    };

    const outDir = path.join(root, "bench");
    mkdirSync(outDir, { recursive: true });
    writeFileSync(path.join(outDir, "latest.json"), `${JSON.stringify(payload, null, 2)}\n`);

    // Trend check against the committed baseline (2.5x tolerance for CI noise).
    const baselinePath = path.join(outDir, "baseline.json");
    let baseline: typeof payload | null = null;
    try {
      baseline = JSON.parse(readFileSync(baselinePath, "utf8"));
    } catch {
      baseline = null;
    }
    if (baseline && process.env.UPDATE_BENCH_BASELINE !== "1") {
      for (const row of baseline.results) {
        const current = results.find((item) => item.case === row.case && !item.case.startsWith("downsampling-vs-raw"));
        if (!current) continue;
        const ratio = current.avgMs / Math.max(0.0001, row.avgMs);
        expect(ratio, `${row.case} regressed ${ratio.toFixed(2)}x vs baseline`).toBeLessThan(2.5);
      }
    }
    if (!baseline && process.env.UPDATE_BENCH_BASELINE !== "1") {
      // First run creates the baseline file for the repository.
      writeFileSync(baselinePath, `${JSON.stringify(payload, null, 2)}\n`);
    }
    if (process.env.UPDATE_BENCH_BASELINE === "1") {
      writeFileSync(baselinePath, `${JSON.stringify(payload, null, 2)}\n`);
    }
    // Print a compact table for the verification log.
    console.log(
      ["case", "avgMs", "iterations", "meta"]
        .concat(
          results.map((row) =>
            [
              row.case,
              row.avgMs,
              row.iterations,
              row.meta ? JSON.stringify(row.meta) : "",
            ].join("\t")
          )
        )
        .join("\n")
    );
    console.log("rendererEvidence", JSON.stringify(rendererEvidence));
    expect(results.length).toBeGreaterThan(5);
  });
});
