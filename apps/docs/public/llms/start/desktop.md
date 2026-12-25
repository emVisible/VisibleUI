# Desktop

Desktop is not a third component library: VisibleUI runs unchanged in a WebView shell. Electron is the first validated host; Tauri stays a documented option until each system WebView is verified.

## One Web renderer, three desktop OSes

Use @visible-ui/react and @visible-ui/charts/web inside the renderer process exactly as on the Web. The shell owns windows, menus, tray, shortcuts, updates and signing; the UI packages never import Node or Electron APIs.

### Same components

The 31 Web components, chart presets and advanced chart primitives keep one API and one DTCG palette inside Electron, so desktop and Web share docs, tests and tokens.

### Thin shell

Keep the shell minimal and secure: contextIsolation, sandbox and no nodeIntegration. Desktop integration lives in the preload bridge, not inside @visible-ui/react.

### Honest support matrix

Support follows the rendering engine, not only the OS. Chrome is verified today; Electron on macOS is verified by the smoke fixture; Windows / Linux Electron, Tauri and native toolkits stay explicitly unverified.

## Electron setup

A minimal, secure BrowserWindow loading a renderer bundle that imports VisibleUI and its token CSS. The full fixture lives in apps/desktop-smoke.

**electron/main.mjs**

```
// electron/main.mjs
import { app, BrowserWindow } from "electron";
import path from "node:path";

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1120,
    height: 760,
    backgroundColor: "#F7F6F4",
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      preload: path.join(import.meta.dirname, "preload.mjs"),
    },
  });
  win.loadFile(path.join(import.meta.dirname, "../dist/index.html"));
});
```

**electron/preload.mjs**

```
// electron/preload.mjs — expose a minimal whitelist only
import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
});
```

**src/main.tsx**

```
// src/main.tsx — same imports as the Web app
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import "@visible-ui/charts/styles.css";
import { Button, Card, CardTitle } from "@visible-ui/react";
import { LineChart } from "@visible-ui/charts/web";

export function App() {
  return (
    <Card>
      <CardTitle>Desktop, same system</CardTitle>
      <Button>Save changes</Button>
      <LineChart data={rows} xKey="month" series={series} />
    </Card>
  );
}
```

## Tauri and other WebView shells

Tauri 2 can host the same DOM renderer, but it uses the system engine on each OS: WKWebView on macOS, WebView2 (Chromium) on Windows and WebKitGTK on Linux. Those engines are not verified yet; treat Tauri as a deferred option and validate rendering, focus, fonts, IME and accessibility per engine before claiming support.

## Platform support matrix

Status reflects evidence in this repository. “Unverified” means the code path or guidance exists but has not been run on that engine / device; it is not a support claim.

| Platform | Renderer / package | Status | Notes |
| --- | --- | --- | --- |
| Web · Chrome 159 (macOS) | @visible-ui/react + charts/web (SVG/Canvas) | Verified | Existing full gate; primary baseline for docs and tests. |
| Web · Safari / Firefox | @visible-ui/react + charts/web | Implemented, unverified | DOM-click smoke only; pointer interactions and screen readers still manual. |
| Desktop · Electron macOS | @visible-ui/react + charts/web (Chromium) | Verified locally | apps/desktop-smoke: contextIsolation + sandbox, renders components + chart, screenshot captured. |
| Desktop · Electron Windows / Linux | @visible-ui/react + charts/web (Chromium) | Unverified | Same Chromium baseline expected; run the smoke fixture on real hosts before claiming. |
| Desktop · Tauri 2 (all OS) | System WebView (WKWebView / WebView2 / WebKitGTK) | Deferred | Needs per-engine visual, focus, IME and a11y verification, especially Linux WebKitGTK. |
| Native desktop toolkits / RN Windows | AppKit / WinUI / GTK | Not planned | No third component renderer in this program. |
| Mobile · iOS / Android | @visible-ui/native + charts/native (react-native-skia@^3) | Implemented; device evidence tracked in mobile docs | Charts require a Development Build, Skia v3 and Android minSdk 26 + Vulkan 1.1. |

## Desktop interaction notes

- Keyboard first: every interactive component keeps:focus-visible rings, logical tab order and Enter / Space / Escape semantics; charts support arrow keys and Home / End.
- Hover states only apply where a pointer exists; touch targets stay at least 44×44 CSS px in the Web renderer.
- Light / Dark follows the shell: set data-mode="light" | "dark" on the root element, or let the host mirror the OS appearance. All charts re-read the same tokens on change.
- WebView fonts resolve through the token stacks; if the product bundles Source Sans 3 / Noto Serif SC / JetBrains Mono, load them in the shell before first paint to avoid a swap.

## Out of scope

- No Node / Electron imports in @visible-ui/react or @visible-ui/charts: the renderer stays portable to browsers and future shells.
- No native desktop component adapters and no React Native Windows / Linux claims in this program.
- Packaging, code signing, notarization and auto-update belong to each product's shell; this repository only ships a smoke fixture and guidance.

---

[Back to docs index](/llms.txt)
