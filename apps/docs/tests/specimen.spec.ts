import { expect, test } from "@playwright/test";
import { openRoute, setMode } from "./helpers";

const PILOT = [
  "components/button",
  "components/badge",
  "components/text-field",
  "components/dialog",
] as const;

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

test.describe("Docs Specimen pilot (V7-T06)", () => {
  for (const slug of PILOT) {
    test(`${slug} keeps the plate above the fold with a full stage`, async ({ page }) => {
      await openRoute(page, slug);
      const plate = page.locator(`[data-specimen="${slug}"]`);
      await expect(plate).toBeVisible();
      const stage = plate.locator(".docs-specimen__stage");
      await expect(stage).toBeVisible();

      const box = await plate.boundingBox();
      const stageBox = await stage.boundingBox();
      expect(box).not.toBeNull();
      expect(stageBox).not.toBeNull();
      expect(box!.y).toBeLessThanOrEqual(280);
      expect(stageBox!.height).toBeGreaterThanOrEqual(300);
      expect(box!.y + box!.height).toBeLessThanOrEqual(900);

      const caption = plate.locator("figcaption");
      await expect(caption).toContainText("#" + slug.replace("components/", ""));

      // Decorative stage is hidden from assistive tech and cannot take focus.
      await expect(stage).toHaveAttribute("aria-hidden", "true");
      await expect(stage).toHaveAttribute("inert", "");

      // Playground code starts collapsed and opens with an accessible toggle.
      const demo = page.locator(".docs-demo[data-code-collapsible]").first();
      await expect(demo.locator(".vis-code-block")).toHaveCount(0);
      const toggle = demo.locator(".docs-demo__code-toggle");
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      await expect(demo.locator(".vis-code-block")).toBeVisible();
    });

    test(`${slug} specimen light and dark baselines`, async ({ page }) => {
      await openRoute(page, slug);
      const plate = page.locator(`[data-specimen="${slug}"]`);
      const name = slug.replace("components/", "");
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      await expect(plate).toHaveScreenshot(`specimen-${name}-light.png`);
      await setMode(page, "dark");
      await page.waitForTimeout(250);
      await expect(plate).toHaveScreenshot(`specimen-${name}-dark.png`);
    });
  }

  test("Dialog specimen renders the real open surface inside its frame", async ({ page }) => {
    await openRoute(page, "components/dialog");
    const frame = page.locator(".docs-specimen__frame");
    const popup = frame.locator(".vis-dialog__popup");
    await expect(popup).toBeVisible();
    await expect(frame.locator("[role='dialog']")).toHaveCount(1);
    // Body/scroll remain usable: a non-modal specimen does not lock the page.
    const scrollable = await page.locator(".docs-main__scroll .vis-scroll-area__viewport").first().evaluate((el) => {
      const before = el.scrollTop;
      el.scrollTop = before + 120;
      return el.scrollTop > before;
    });
    expect(scrollable).toBe(true);
  });
});
