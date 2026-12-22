import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  retries: 0,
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
    // Remove this line (or set PW_CHANNEL=chromium) after `playwright install chromium`.
    channel: process.env.PW_CHANNEL ?? "chrome",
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
