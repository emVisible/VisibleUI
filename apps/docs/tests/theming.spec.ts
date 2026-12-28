import { expect, test } from "@playwright/test";
import { openRoute, setMode } from "./helpers";

test.describe("Theme Contract v1 (V7-T07–T10)", () => {
  test("theming page documents and demonstrates brand, density, shape and shadow", async ({
    page,
  }) => {
    await openRoute(page, "foundations/theming");
    await expect(page.getByRole("heading", { level: 2, name: "主题契约 v1" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: /Ledger —/ }).first()).toBeVisible();

    const demo = page.getByTestId("theming-ledger-demo");
    const primary = demo.getByRole("button", { name: "保存更改" }).first();
    await expect(primary).toHaveCSS("height", "32px");
    await expect(primary).toHaveCSS("background-color", "rgb(36, 87, 197)");

    await setMode(page, "dark");
    await expect(primary).toHaveCSS("background-color", "rgb(124, 162, 255)");
    await setMode(page, "light");

    const comfortable = page.getByTestId("density-comfortable");
    const compact = page.getByTestId("density-compact");
    await expect(comfortable.locator(".vis-button").first()).toHaveCSS("height", "36px");
    await expect(compact.locator(".vis-button").first()).toHaveCSS("height", "32px");
    await expect(comfortable.locator(".vis-input-wrap").first()).toHaveCSS("height", "32px");
    await expect(compact.locator(".vis-input-wrap").first()).toHaveCSS("height", "28px");

    const sharp = page.getByTestId("shape-sharp");
    const soft = page.getByTestId("shape-soft");
    await expect(sharp.locator(".vis-card")).toHaveCSS("border-radius", "0px");
    await expect(soft.locator(".vis-card")).toHaveCSS("border-radius", "8px");
    // Ledger opts into shadow, so both samples inherit it; Visible default stays flat.
    await expect(sharp.locator(".vis-card")).not.toHaveCSS("box-shadow", "none");
    await openRoute(page, "components/card");
    await expect(page.locator(".vis-card").first()).toHaveCSS(
      "box-shadow",
      "rgba(0, 0, 0, 0) 0px 0px 0px 0px"
    );
  });

  test("DataTable density prop wins over an ancestor compact setting for cells and headers", async ({
    page,
  }) => {
    await openRoute(page, "components/data-table");
    const table = page.locator(".docs-demo .vis-data-table").first();
    const cell = table.locator(".vis-table__td").first();
    const header = table.locator(".vis-table__head .vis-table__th").first();
    await expect(cell).toHaveCSS("padding-top", "10px");
    await expect(header).toHaveCSS("padding-top", "10px");

    // Simulate the omitted-prop case by moving the same demo table under a
    // compact ancestor, then re-apply explicit density values on the table.
    await page.evaluate(() => {
      const dataTable = document.querySelector(".docs-demo .vis-data-table")!;
      dataTable.removeAttribute("data-density");
      const wrapper = document.createElement("div");
      wrapper.dataset.density = "compact";
      wrapper.setAttribute("data-test-ancestor", "");
      dataTable.parentNode!.insertBefore(wrapper, dataTable);
      wrapper.appendChild(dataTable);
    });
    await expect(cell).toHaveCSS("padding-top", "6px");
    await expect(header).toHaveCSS("padding-top", "7px");

    await page.evaluate(() => {
      document.querySelector(".docs-demo .vis-data-table")!.setAttribute("data-density", "comfortable");
    });
    await expect(cell).toHaveCSS("padding-top", "10px");
    await expect(header).toHaveCSS("padding-top", "10px");

    await page.evaluate(() => {
      document.querySelector(".docs-demo .vis-data-table")!.setAttribute("data-density", "compact");
    });
    await expect(cell).toHaveCSS("padding-top", "6px");
    await expect(header).toHaveCSS("padding-top", "7px");
  });

  test("theming page has no axe violations in Light/Dark", async ({ page }) => {
    await openRoute(page, "foundations/theming");
    const { AxeBuilder } = await import("@axe-core/playwright");
    for (const mode of ["light", "dark"] as const) {
      await setMode(page, mode);
      await page.waitForTimeout(320);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual([]);
    }
  });
});
