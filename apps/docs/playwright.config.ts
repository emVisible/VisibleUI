import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  // Baselines are captured on macOS/Chrome; Linux CI still runs the visual
  // flows and functional assertions but skips pixel comparison.
  ignoreSnapshots: Boolean(process.env.CI),
  timeout: 30_000,
  expect: {
    timeout: 7_000,
    toHaveScreenshot: { animations: "disabled", caret: "hide" },
  },
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:4173",
    browserName: "chromium",
    // Uses the locally installed Google Chrome so no browser download is required.
    // In CI (or with `playwright install chromium`) it falls back to bundled Chromium;
    // set PW_CHANNEL explicitly to override either way.
    channel: process.env.PW_CHANNEL ?? (process.env.CI ? undefined : "chrome"),
    viewport: { width: 1280, height: 860 },
    deviceScaleFactor: 1,
    colorScheme: "light",
    locale: "zh-CN",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "pnpm preview",
    url: "http://localhost:4173",
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
