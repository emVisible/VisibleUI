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

  test("DataTable inherits compact density from an ancestor, explicit prop wins", async ({
    page,
  }) => {
    await openRoute(page, "components/data-table");
    const cell = page.locator(".vis-data-table .vis-table__td").first();
    await expect(cell).toHaveCSS("padding-top", "10px");

    // The docs demo passes density="comfortable" explicitly; omit the prop here
    // to simulate the default inherited case, then re-add explicit props.
    await page.evaluate(() => {
      const table = document.querySelector(".vis-data-table")!;
      table.removeAttribute("data-density");
      const wrapper = document.createElement("div");
      wrapper.dataset.density = "compact";
      wrapper.setAttribute("data-test-ancestor", "");
      table.parentNode!.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
    await expect(cell).toHaveCSS("padding-top", "6px");

    await page.evaluate(() => {
      document.querySelector(".vis-data-table")!.setAttribute("data-density", "comfortable");
    });
    await expect(cell).toHaveCSS("padding-top", "10px");

    await page.evaluate(() => {
      document.querySelector(".vis-data-table")!.setAttribute("data-density", "compact");
    });
    await expect(cell).toHaveCSS("padding-top", "6px");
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
