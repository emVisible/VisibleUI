#!/usr/bin/env node
/**
 * Cross-engine smoke for the VisibleUI docs site + charts renderer.
 * Run against a live docs server (default http://localhost:4173):
 *   pnpm --filter @visible-ui/docs check:cross-browser
 * Requires Playwright browsers (`playwright install firefox webkit`) or a
 * local Chrome channel. Not part of `pnpm check` (CI ships Chromium only).
 */
import { chromium, firefox, webkit } from "@playwright/test";

const base = (process.env.DOCS_URL ?? "http://localhost:4173").replace(/\/+$/, "");
const checks = [];
const report = {};

async function launch(name, engine) {
  if (name === "chromium") {
    try {
      return await engine.launch({ channel: "chrome" });
    } catch {
      return await engine.launch();
    }
  }
  return engine.launch();
}

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await launch(name, engine);
  const context = await browser.newContext({
    viewport: { width: 1280, height: 860 },
    locale: "zh-CN",
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error.message ?? error)));
  const result = { version: browser.version(), checks: {}, errors };
  const go = async (path) => {
    await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(350);
  };
  const check = (label, ok) => {
    checks.push({ browser: name, label, ok: Boolean(ok) });
    if (!ok) result.failed = true;
  };
  try {
    await go("/zh");
    check("overview h1", await page.getByRole("heading", { level: 1 }).first().isVisible());

    await go("/zh/components/button");
    check(
      "button page h1",
      await page.getByRole("heading", { level: 1, name: "Button", exact: true }).isVisible()
    );
    await page.getByRole("tab", { name: "移动端", exact: true }).click();
    check(
      "platform switch click + URL",
      /platform=mobile$/.test(page.url()) &&
        (await page.locator('[data-mobile-doc="components/button"]').isVisible())
    );

    await go("/zh/components/chart");
    const chartGrid = page.locator(".docs-chart-grid");
    const chartCount = await chartGrid.locator(".vis-chart").count();
    const svgCount = await chartGrid.locator(".vis-chart__surface[data-renderer='svg']").count();
    const canvasCount = await chartGrid.locator(".vis-chart__surface[data-renderer='canvas']").count();
    result.chartCount = chartCount;
    result.svgCount = svgCount;
    result.canvasCount = canvasCount;
    check("5 charts mounted", chartCount === 5);
    check("SVG renderer used", svgCount >= 3);
    check("Canvas renderer used for dense chart", canvasCount === 1);
    const plot = chartGrid.locator(".vis-chart__plot").first();
    await plot.focus();
    await page.keyboard.press("ArrowRight");
    check("keyboard tooltip", await chartGrid.locator(".vis-chart__tooltip").first().isVisible());
    const darkButton = page.getByRole("button", { name: "Dark", exact: true });
    await darkButton.click();
    check("dark mode canvas persists", (await chartGrid.locator(".vis-chart").count()) === 5);
    await page.getByRole("button", { name: "Light", exact: true }).click();

    await go("/zh/components/chart?platform=mobile");
    check(
      "chart mobile docs",
      await page.locator('[data-mobile-doc="components/chart"]').isVisible()
    );

    await go("/zh/start/desktop");
    check(
      "desktop page h1",
      await page.getByRole("heading", { level: 1, name: "桌面端", exact: true }).isVisible()
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    check("no horizontal overflow", overflow <= 1);
  } catch (error) {
    result.failed = true;
    result.failure = String(error);
  }
  if (errors.length > 0) result.failed = true;
  report[name] = result;
  await browser.close();
}

for (const [name, result] of Object.entries(report)) {
  console.log(
    `${name} ${result.version}: ${result.failed ? "FAIL" : "PASS"}${
      result.failure ? ` — ${result.failure}` : ""
    }${result.errors.length ? ` — page errors: ${result.errors.join("; ")}` : ""}`
  );
}
const failed = checks.filter((item) => !item.ok);
if (failed.length > 0) {
  for (const item of failed) console.error(`FAIL ${item.browser}: ${item.label}`);
  process.exit(1);
}
console.log(`PASS cross-browser smoke: ${checks.length} checks across ${Object.keys(report).length} engines`);
