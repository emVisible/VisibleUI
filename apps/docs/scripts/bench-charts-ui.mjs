#!/usr/bin/env node
/**
 * Browser interaction benchmark for charts on the docs Chart page.
 * Measures keydown → tooltip DOM update latency (ms) for:
 *   - LineChart (SVG renderer, small data)
 *   - dense LineChart (Canvas 2D renderer, 1,200 points)
 *   - BarChart (SVG)
 * Run against a live docs server (default http://localhost:4173):
 *   pnpm --filter @visible-ui/docs bench:charts-ui
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const base = (process.env.DOCS_URL ?? "http://localhost:4173").replace(/\/+$/, "");
const here = dirname(fileURLToPath(import.meta.url));
const outFile = resolve(here, "../../../docs/internal/research/charts-perf/ui-results.json");
const ITERATIONS = Number(process.env.ITERATIONS ?? 60);

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
const page = await context.newPage();
await page.goto(`${base}/zh/components/chart`, { waitUntil: "networkidle" });
await page.locator(".vis-chart").first().waitFor({ timeout: 15000 });
await page.waitForTimeout(500);

const data = await page.evaluate(async (iterations) => {
  const summarize = (values) => {
    const sorted = [...values].sort((a, b) => a - b);
    const at = (p) => sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * p))];
    return {
      iterations: values.length,
      medianMs: Number(at(0.5).toFixed(2)),
      p95Ms: Number(at(0.95).toFixed(2)),
      minMs: Number(sorted[0].toFixed(2)),
      maxMs: Number(sorted[sorted.length - 1].toFixed(2)),
    };
  };
  const charts = [...document.querySelectorAll(".vis-chart")];
  const measure = async (chart, label) => {
    const plot = chart.querySelector(".vis-chart__plot");
    const surface = chart.querySelector(".vis-chart__surface");
    const tooltip = chart.querySelector(".vis-chart__tooltip");
    const live = chart.querySelector('[aria-live="polite"]');
    plot.focus();
    // Warm up: select the last point, then wait for a painted frame.
    plot.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true, cancelable: true }));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await new Promise((r) => setTimeout(r, 80));

    const times = [];
    for (let i = 0; i < iterations; i += 1) {
      const before = live?.textContent ?? "";
      const start = performance.now();
      // Jump between last and first so the active index always changes.
      const key = i % 2 === 0 ? "Home" : "End";
      plot.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
      // Wait until React flushed the tooltip/live region and overlay, then one frame.
      const changed = await new Promise((resolve) => {
        let frames = 0;
        const tick = () => {
          if ((live?.textContent ?? "") !== before) return resolve(true);
          if (++frames > 20) return resolve(false);
          requestAnimationFrame(tick);
        };
        tick();
      });
      await new Promise((r) => requestAnimationFrame(r));
      times.push(performance.now() - start);
      if (!changed) break;
    }
    return {
      label,
      renderer: surface?.getAttribute("data-renderer") ?? "unknown",
      ...summarize(times),
    };
  };

  const results = [];
  results.push(await measure(charts[0], "line-6-points-two-series"));
  results.push(await measure(charts[1], "bar-6-categories-two-series-stacked"));
  // The dense chart is the 5th .vis-chart on the page (after line, bar, donut, advanced).
  results.push(await measure(charts[charts.length - 1], "line-1200-points-single-series"));
  return results;
}, ITERATIONS);

const report = {
  measuredAt: new Date().toISOString(),
  browser: `Chrome ${browser.version()}`,
  viewport: "1280x900",
  page: "/zh/components/chart",
  method:
    "keydown event → tooltip DOM/live-region update (MutationObserver-free microtask poll) → one requestAnimationFrame; includes layout effect repaint of SVG/Canvas overlay and waits for next paint. Not a GPU frame-time profiler or a low-end device measurement.",
  iterations: ITERATIONS,
  results: data,
};
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
await browser.close();
