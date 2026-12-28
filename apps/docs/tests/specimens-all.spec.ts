import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { ROUTES, openRoute, setMode } from "./helpers";

const COMPONENTS = ROUTES.filter((route) => route.isComponent).map((route) => route.slug);
const OVERLAYS = [
  "components/dialog",
  "components/drawer",
  "components/menu",
  "components/popover",
  "components/tooltip",
  "components/toast",
  "components/select",
] as const;

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

test("all 38 component pages keep the specimen plate above the fold with a full stage", async ({ page }) => {
  test.setTimeout(120_000);
  expect(COMPONENTS).toHaveLength(38);
  const problems: string[] = [];
  for (const slug of COMPONENTS) {
    await openRoute(page, slug);
    const plate = page.locator(`[data-specimen="${slug}"]`);
    await expect(plate).toBeVisible();
    const box = await plate.boundingBox();
    const stage = await plate.locator(".docs-specimen__stage").boundingBox();
    if (!box || !stage) problems.push(`${slug}: missing box`);
    else if (box.y > 280 || stage.height < 300 || box.y + box.height > 900) {
      problems.push(`${slug}: top=${Math.round(box.y)} stage=${Math.round(stage.height)} bottom=${Math.round(box.y + box.height)}`);
    }
  }
  expect(problems).toEqual([]);
});

test("7 overlay/popup pages show an open surface inside their specimen frame (Combobox stays closed: Base UI modal combobox hides the page from AT when open)", async ({ page }) => {
  test.setTimeout(60_000);
  const selectors: Record<string, string> = {
    "components/dialog": ".vis-dialog__popup",
    "components/drawer": ".vis-drawer__panel",
    "components/menu": ".vis-menu",
    "components/popover": ".vis-popover",
    "components/tooltip": ".vis-tooltip__popup",
    "components/toast": ".vis-toast",
    "components/select": ".vis-select-popup",
  };
  for (const slug of OVERLAYS) {
    await openRoute(page, slug);
    const surface = page.locator(`[data-specimen="${slug}"] .docs-specimen__frame ${selectors[slug]}`);
    await expect(surface, `${slug} should render ${selectors[slug]} inside the plate`).toBeVisible();
  }
});

test("introduction embeds a 38-card live and interactive contact sheet", async ({ page }) => {
  test.setTimeout(60_000);
  await openRoute(page, "overview");
  const cards = page.locator(".docs-link-card--specimen");
  await expect(cards).toHaveCount(38);
  const previewsWithContent = page.locator(".docs-link-card__preview > *");
  await expect(previewsWithContent).toHaveCount(38);
  // Previews are live controls (not inert/aria-hidden); each card links once to its page.
  await expect(page.locator(".docs-link-card__preview[aria-hidden='true'], .docs-link-card__preview[inert]")).toHaveCount(0);
  await expect(page.locator(".docs-link-card__preview button, .docs-link-card__preview input")).not.toHaveCount(0);
  await expect(page.locator(".docs-link-card--specimen > .docs-link-card__link")).toHaveCount(38);
  // Every preview auto-sizes to its content instead of clipping inside a fixed-height box.
  const overflowing = await page.evaluate(() =>
    [...document.querySelectorAll(".docs-link-card__preview")].flatMap((preview) => {
      const box = preview.getBoundingClientRect();
      const href = preview.parentElement?.querySelector(".docs-link-card__link")?.getAttribute("href") ?? "?";
      return [...preview.children].some((child) => {
        const rect = child.getBoundingClientRect();
        return (
          rect.top < box.top + 1 ||
          rect.bottom > box.bottom - 1 ||
          rect.left < box.left + 1 ||
          rect.right > box.right - 1
        );
      })
        ? [href]
        : [];
    })
  );
  expect(overflowing).toEqual([]);
});

test("all 38 component pages pass axe with specimen plates (Light/Dark, critical/serious)", async ({ page }) => {
  test.setTimeout(240_000);
  for (const slug of COMPONENTS) {
    await openRoute(page, slug);
    for (const mode of ["light", "dark"] as const) {
      await setMode(page, mode);
      await page.waitForTimeout(60);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
      expect(serious, `${slug} ${mode}: ${serious.map((v) => v.id).join(",")}`).toEqual([]);
    }
  }
});

test("the introduction with the interactive component index passes axe", async ({ page }) => {
  await openRoute(page, "overview");
  await page.locator(".docs-link-card__preview > *").first().waitFor();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual([]);
});

test("all 38 specimen plates have light/dark visual baselines", async ({ page }) => {
  test.setTimeout(300_000);
  for (const slug of COMPONENTS) {
    await openRoute(page, slug);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    const plate = page.locator(`[data-specimen="${slug}"]`);
    const name = slug.replace("components/", "");
    await expect(plate).toHaveScreenshot(`plate-${name}-light.png`);
    await setMode(page, "dark");
    await page.waitForTimeout(120);
    await expect(plate).toHaveScreenshot(`plate-${name}-dark.png`);
    await setMode(page, "light");
  }
});
