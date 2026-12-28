import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { openRoute } from "./helpers";

test.describe("global search (Cmd/Ctrl+K)", () => {
  test("opens from the keyboard, navigates results and closes with Escape", async ({ page }) => {
    await openRoute(page, "overview");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "全局搜索" });
    await expect(dialog).toBeVisible();
    const input = dialog.getByRole("combobox");
    await expect(input).toBeFocused();
    await expect(dialog.getByRole("option").first()).toContainText("简介");
    await page.keyboard.press("ArrowDown");
    await expect(dialog.getByRole("option").nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/zh\/start\/quick-start$/);
    await expect(page.getByRole("heading", { level: 1, name: "快速开始", exact: true })).toBeVisible();
    await expect(dialog).toBeHidden();

    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog", { name: "全局搜索" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "全局搜索" })).toBeHidden();
  });

  test("filters globally, highlights matches and opens a component page", async ({ page }) => {
    await openRoute(page, "components/button");
    await page.locator(".docs-header .docs-search-trigger").click();
    const dialog = page.getByRole("dialog", { name: "全局搜索" });
    const input = dialog.getByRole("combobox");
    await expect(input).toBeFocused();
    await input.fill("对话框");
    const result = dialog.getByRole("option").filter({ hasText: "Dialog" }).first();
    await expect(result).toBeVisible();
    await expect(result.locator("mark").first()).toHaveText("对话框");
    await input.press("Enter");
    await expect(page).toHaveURL(/\/zh\/components\/dialog$/);
    await expect(page.getByRole("heading", { level: 1, name: "Dialog", exact: true })).toBeVisible();
    await expect(dialog).toBeHidden();
  });

  test("fuzzy-matches labels and shows an empty state", async ({ page }) => {
    await openRoute(page, "overview");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "全局搜索" });
    const input = dialog.getByRole("combobox");
    await input.fill("btn");
    await expect(dialog.getByRole("option").first()).toContainText("Button");
    await input.fill("zzzz");
    await expect(dialog.getByRole("option")).toHaveCount(0);
    await expect(dialog.locator(".docs-command__empty")).toContainText("没有匹配「zzzz」");
  });

  test("runs quick actions and is axe-clean in Light and Dark", async ({ page }) => {
    await openRoute(page, "overview");
    await page.keyboard.press("Control+k");
    const lightDialog = page.getByRole("dialog", { name: "全局搜索" });
    const lightInput = lightDialog.getByRole("combobox");
    await page.waitForTimeout(320);
    let results = await new AxeBuilder({ page }).include(".docs-command-dialog").analyze();
    expect(
      results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
    ).toEqual([]);
    await lightInput.fill("深色模式");
    await expect(lightDialog.getByRole("option", { name: /切换为深色模式/ })).toBeVisible();
    await lightInput.press("Enter");
    await expect(lightDialog).toBeHidden();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");

    await page.keyboard.press("Control+k");
    const darkDialog = page.getByRole("dialog", { name: "全局搜索" });
    await page.waitForTimeout(320);
    results = await new AxeBuilder({ page }).include(".docs-command-dialog").analyze();
    expect(
      results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
    ).toEqual([]);
    const darkInput = darkDialog.getByRole("combobox");
    await darkInput.fill("浅色模式");
    await expect(darkDialog.getByRole("option", { name: /切换为浅色模式/ })).toBeVisible();
    await darkInput.press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  });

  test("finds a Visible Icon by name or Chinese keyword and opens its detail", async ({ page }) => {
    await openRoute(page, "overview");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "全局搜索" });
    const input = dialog.getByRole("combobox");
    await input.fill("搜索");
    const searchOption = dialog.getByRole("option").filter({ hasText: "Search" }).first();
    await expect(searchOption).toBeVisible();
    await expect(searchOption).toContainText("图标");
    await searchOption.click();
    await expect(page).toHaveURL(/\/zh\/foundations\/icons\?icon=search$/);
    await expect(page.getByRole("heading", { level: 1, name: "图标", exact: true })).toBeVisible();
    const detail = page.locator(".docs-icon-detail");
    await expect(detail).toBeVisible();
    await expect(detail.getByRole("heading", { name: "Search", exact: true })).toBeVisible();
    await expect(dialog).toBeHidden();

    await page.keyboard.press("Control+k");
    const secondInput = page.getByRole("dialog", { name: "全局搜索" }).getByRole("combobox");
    await secondInput.fill("trash");
    await expect(
      page.getByRole("dialog", { name: "全局搜索" }).getByRole("option").filter({ hasText: "Trash" }).first()
    ).toBeVisible();
    await secondInput.press("Enter");
    await expect(page).toHaveURL(/\/zh\/foundations\/icons\?icon=trash$/);
    await expect(page.locator(".docs-icon-detail").getByRole("heading", { name: "Trash", exact: true })).toBeVisible();
  });

  test("header search is the single search entry; sidebar has no inline search", async ({ page }) => {
    await openRoute(page, "overview");
    await expect(page.locator("#docs-sidebar input")).toHaveCount(0);
    await expect(page.locator("#docs-sidebar .docs-search-kbd")).toHaveCount(0);
    await page.locator(".docs-header .docs-search-trigger").click();
    await expect(page.getByRole("dialog", { name: "全局搜索" })).toBeVisible();
  });
});
