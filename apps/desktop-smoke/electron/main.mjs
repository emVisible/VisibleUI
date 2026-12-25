import { app, BrowserWindow } from "electron";
import os from "node:os";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtureRoot = path.resolve(here, "..");
const smoke = process.env.VISIBLEUI_SMOKE === "1";
const consoleErrors = [];

// Keep smoke runs isolated from other Electron apps on the same machine.
app.setPath("userData", path.join(os.tmpdir(), "visibleui-desktop-smoke"));

function createWindow() {
  const win = new BrowserWindow({
    width: 1120,
    height: 900,
    show: false,
    backgroundColor: "#F7F6F4",
    title: "VisibleUI Desktop Smoke",
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      preload: path.join(here, "preload.cjs"),
    },
  });

  win.webContents.on("console-message", (...args) => {
    // Electron < 45.8 passes (event, level, message); newer versions pass one details object.
    const first = args[0];
    if (first && typeof first === "object" && "level" in first && "message" in first) {
      if (first.level === "error" || first.level === 3) consoleErrors.push(String(first.message));
      return;
    }
    const level = args[1];
    if (typeof level === "number" ? level >= 3 : level === "error") {
      consoleErrors.push(String(args[2]));
    }
  });
  win.webContents.on("render-process-gone", (_event, details) => {
    consoleErrors.push(`render-process-gone: ${details.reason}`);
  });

  win.once("ready-to-show", () => {
    // showInactive lets Chromium paint (and capturePage work) without stealing focus.
    win.showInactive();
  });
  win.loadFile(path.resolve(fixtureRoot, "dist/index.html"));

  if (!smoke) {
    win.show();
    return win;
  }

  win.webContents.once("did-finish-load", async () => {
    const waitReady = `
      new Promise((resolve) => {
        const started = Date.now();
        const tick = () => {
          if (window.__VISIBLEUI_DESKTOP_READY__) return resolve(true);
          if (Date.now() - started > 10000) return resolve(false);
          setTimeout(tick, 50);
        };
        tick();
      })
    `;
    let result;
    try {
      const ready = await win.webContents.executeJavaScript(waitReady, true);
      await new Promise((resolve) => setTimeout(resolve, 400));
      const details = await win.webContents.executeJavaScript(
        `(() => ({
          ready: Boolean(window.__VISIBLEUI_DESKTOP_READY__),
          platform: window.desktop?.platform ?? null,
          sheet: Boolean(window.desktop?.hasNodeRequire),
          buttons: document.querySelectorAll(".vis-button").length,
          cards: document.querySelectorAll(".vis-card").length,
          charts: document.querySelectorAll(".vis-chart").length,
          renderers: [...document.querySelectorAll("[data-renderer]")].map((el) => el.getAttribute("data-renderer")),
          polylines: document.querySelectorAll(".vis-chart__svg polyline").length,
          rects: document.querySelectorAll(".vis-chart__svg rect").length,
          mode: document.documentElement.dataset.mode,
          width: document.querySelector(".vis-chart")?.getBoundingClientRect().width ?? 0,
          heading: document.querySelector("h1")?.textContent ?? "",
        }))()`,
        true
      );
      await mkdir(path.resolve(fixtureRoot, "screenshots"), { recursive: true });
      const image = await win.webContents.capturePage();
      await writeFile(path.resolve(fixtureRoot, "screenshots/desktop-smoke.png"), image.toPNG());
      const checks = {
        ready: ready === true && details.ready === true,
        securePreload: details.sheet === false && typeof details.platform === "string",
        components: details.buttons >= 3 && details.cards >= 1,
        charts: details.charts === 2 && details.renderers.every((r) => r === "svg") && details.polylines >= 2,
        sized: details.width > 200,
        noConsoleErrors: consoleErrors.length === 0,
      };
      const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([name]) => name);
      result = { ok: failed.length === 0, checks, details, consoleErrors, capturedAt: new Date().toISOString() };
      await writeFile(path.resolve(fixtureRoot, "smoke-result.json"), JSON.stringify(result, null, 2));
      console.log(JSON.stringify(result, null, 2));
      app.exit(result.ok ? 0 : 1);
    } catch (error) {
      result = { ok: false, error: String(error), details: null };
      console.error(JSON.stringify(result, null, 2));
      app.exit(1);
    }
  });
  return win;
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (!smoke && process.platform !== "darwin") app.quit();
});
