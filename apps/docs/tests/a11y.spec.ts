import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { ROUTES, TEST_LOCALES, openRoute, setMode } from "./helpers";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Theme switches flip CSS variables; components animate color transitions for
// 120ms. Reduced motion shortens those transitions to 0.01ms so axe never
// samples an intermediate blended color.
test.use({ reducedMotion: "reduce" });

async function seriousViolations(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return results.violations
    .filter((violation) => violation.impact === "critical" || violation.impact === "serious")
    .map(
      (violation) =>
        `${violation.id} (${violation.impact}): ${violation.help} :: ${violation.nodes
          .slice(0, 4)
          .map((node) => node.target.join(" "))
          .join(" | ")}`
    );
}

for (const locale of TEST_LOCALES) {
  for (const route of ROUTES) {
    for (const mode of ["light", "dark"] as const) {
      test(`axe ${locale} ${mode}: ${route.slug} has no critical or serious violations`, async ({
        page,
      }) => {
        await openRoute(page, route.slug, locale);
        if (mode === "dark") await setMode(page, "dark");
        expect(await seriousViolations(page)).toEqual([]);
      });
    }
  }
}

test.describe("axe in open overlays", () => {
  test("dialog open in both modes", async ({ page }) => {
    await openRoute(page, "components/dialog");
    const trigger = page
      .locator(".docs-demo")
      .first()
      .getByRole("button", { name: "重命名工作区" });
    await trigger.click();
    await expect(page.getByRole("dialog", { name: "重命名工作区" })).toBeVisible();
    // Let the opacity enter transition finish before measuring color contrast.
    await page.waitForTimeout(300);
    expect(await seriousViolations(page)).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();

    await setMode(page, "dark");
    await trigger.click();
    await expect(page.getByRole("dialog", { name: "重命名工作区" })).toBeVisible();
    await page.waitForTimeout(300);
    expect(await seriousViolations(page)).toEqual([]);
  });

  test("select listbox open", async ({ page }) => {
    await openRoute(page, "components/select");
    await page.getByRole("combobox", { name: "字体栈" }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
  });

  test("tooltip open", async ({ page }) => {
    await openRoute(page, "components/tooltip");
    await page.getByRole("button", { name: "复制（上方提示）" }).hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
  });

  test("popover open", async ({ page }) => {
    await openRoute(page, "components/popover");
    await page.locator(".docs-demo").first().getByRole("button", { name: "筛选" }).click();
    await expect(page.getByRole("dialog", { name: "筛选组件" })).toBeVisible();
    // Let Base UI settle focus guards and the enter transition before measuring.
    await page.waitForTimeout(250);
    expect(await seriousViolations(page)).toEqual([]);
  });

  test("menu open", async ({ page }) => {
    await openRoute(page, "components/menu");
    await page.locator(".docs-demo").first().getByRole("button", { name: "操作" }).click();
    await expect(page.getByRole("menu")).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
  });

  test("combobox listbox open", async ({ page }) => {
    await openRoute(page, "components/combobox");
    await page
      .locator(".docs-demo")
      .first()
      .getByRole("button", { name: "展开选项" })
      .first()
      .click();
    await expect(page.getByRole("listbox")).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
  });

  test("drawer open", async ({ page }) => {
    await openRoute(page, "components/drawer");
    await page.locator(".docs-demo").first().getByRole("button", { name: "邀请成员" }).click();
    await expect(page.getByRole("dialog", { name: "邀请成员" })).toBeVisible();
    await page.waitForTimeout(300);
    expect(await seriousViolations(page)).toEqual([]);
  });

  test("toast open", async ({ page }) => {
    await openRoute(page, "components/toast");
    await page.locator(".docs-demo").first().getByRole("button", { name: "保存成功" }).click();
    await expect(page.getByRole("dialog", { name: "设置已保存" })).toBeVisible();
    await page.waitForTimeout(300);
    expect(await seriousViolations(page)).toEqual([]);
  });
});
