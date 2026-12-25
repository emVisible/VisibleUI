import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { openRoute, setMode } from "./helpers";

const P0 = [
  ["components/radio-group", "RadioGroup"],
  ["components/slider", "Slider"],
  ["components/progress", "Progress"],
  ["components/avatar", "Avatar"],
  ["components/empty-state", "EmptyState"],
  ["components/breadcrumb", "Breadcrumb"],
  ["components/pagination", "Pagination"],
] as const;

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

for (const [slug, name] of P0) {
  test(`${name} specimen reaches the plate target and passes axe`, async ({ page }) => {
    await openRoute(page, slug);
    const plate = page.locator(`[data-specimen="${slug}"]`);
    await expect(plate).toBeVisible();
    const box = await plate.boundingBox();
    const stageBox = await plate.locator(".docs-specimen__stage").boundingBox();
    expect(box!.y).toBeLessThanOrEqual(280);
    expect(stageBox!.height).toBeGreaterThanOrEqual(300);
    expect(box!.y + box!.height).toBeLessThanOrEqual(900);

    for (const mode of ["light", "dark"] as const) {
      await setMode(page, mode);
      await page.waitForTimeout(320);
      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
      ).toEqual([]);
    }
  });

  test(`${name} specimen light and dark baselines`, async ({ page }) => {
    await openRoute(page, slug);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    const plate = page.locator(`[data-specimen="${slug}"]`);
    const file = name.toLowerCase();
    await expect(plate).toHaveScreenshot(`p0-${file}-light.png`);
    await setMode(page, "dark");
    await page.waitForTimeout(250);
    await expect(plate).toHaveScreenshot(`p0-${file}-dark.png`);
  });
}
