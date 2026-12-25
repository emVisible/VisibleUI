const en = {
  metaTitle: "Desktop",
  metaDescription:
    "Ship VisibleUI on macOS, Windows and Linux through an Electron (or Tauri) WebView shell reusing @visible-ui/react and @visible-ui/charts/web — setup, security baseline and the verified platform matrix.",
  eyebrow: "GETTING STARTED · DESKTOP",
  title: "Desktop",
  lead: "Desktop is not a third component library: VisibleUI runs unchanged in a WebView shell. Electron is the first validated host; Tauri stays a documented option until each system WebView is verified.",
  modelTitle: "One Web renderer, three desktop OSes",
  modelDescription:
    "Use @visible-ui/react and @visible-ui/charts/web inside the renderer process exactly as on the Web. The shell owns windows, menus, tray, shortcuts, updates and signing; the UI packages never import Node or Electron APIs.",
  pillars: [
    {
      title: "Same components",
      body: "The 31 Web components, chart presets and advanced chart primitives keep one API and one DTCG palette inside Electron, so desktop and Web share docs, tests and tokens.",
    },
    {
      title: "Thin shell",
      body: "Keep the shell minimal and secure: contextIsolation, sandbox and no nodeIntegration. Desktop integration lives in the preload bridge, not inside @visible-ui/react.",
    },
    {
      title: "Honest support matrix",
      body: "Support follows the rendering engine, not only the OS. Chrome is verified today; Electron on macOS is verified by the smoke fixture; Windows / Linux Electron, Tauri and native toolkits stay explicitly unverified.",
    },
  ],
  electronTitle: "Electron setup",
  electronDescription:
    "A minimal, secure BrowserWindow loading a renderer bundle that imports VisibleUI and its token CSS. The full fixture lives in apps/desktop-smoke.",
  mainCode: `// electron/main.mjs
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
});`,
  preloadCode: `// electron/preload.mjs — expose a minimal whitelist only
import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
});`,
  rendererCode: `// src/main.tsx — same imports as the Web app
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
}`,
  tauriTitle: "Tauri and other WebView shells",
  tauriBody:
    "Tauri 2 can host the same DOM renderer, but it uses the system engine on each OS: WKWebView on macOS, WebView2 (Chromium) on Windows and WebKitGTK on Linux. Those engines are not verified yet; treat Tauri as a deferred option and validate rendering, focus, fonts, IME and accessibility per engine before claiming support.",
  matrixTitle: "Platform support matrix",
  matrixDescription:
    "Status reflects evidence in this repository. “Unverified” means the code path or guidance exists but has not been run on that engine / device; it is not a support claim.",
  matrixColumns: ["Platform", "Renderer / package", "Status", "Notes"],
  matrixRows: [
    ["Web · Chrome 159 (macOS)", "@visible-ui/react + charts/web (SVG/Canvas)", "Verified", "Existing full gate; primary baseline for docs and tests."],
    ["Web · Safari / Firefox", "@visible-ui/react + charts/web", "Implemented, unverified", "DOM-click smoke only; pointer interactions and screen readers still manual."],
    ["Desktop · Electron macOS", "@visible-ui/react + charts/web (Chromium)", "Verified locally", "apps/desktop-smoke: contextIsolation + sandbox, renders components + chart, screenshot captured."],
    ["Desktop · Electron Windows / Linux", "@visible-ui/react + charts/web (Chromium)", "Unverified", "Same Chromium baseline expected; run the smoke fixture on real hosts before claiming."],
    ["Desktop · Tauri 2 (all OS)", "System WebView (WKWebView / WebView2 / WebKitGTK)", "Deferred", "Needs per-engine visual, focus, IME and a11y verification, especially Linux WebKitGTK."],
    ["Native desktop toolkits / RN Windows", "AppKit / WinUI / GTK", "Not planned", "No third component renderer in this program."],
    ["Mobile · iOS / Android", "@visible-ui/native + charts/native (react-native-skia@^3)", "Implemented; device evidence tracked in mobile docs", "Charts require a Development Build, Skia v3 and Android minSdk 26 + Vulkan 1.1."],
  ],
  keysTitle: "Desktop interaction notes",
  keys: [
    "Keyboard first: every interactive component keeps :focus-visible rings, logical tab order and Enter / Space / Escape semantics; charts support arrow keys and Home / End.",
    "Hover states only apply where a pointer exists; touch targets stay at least 44×44 CSS px in the Web renderer.",
    "Light / Dark follows the shell: set data-mode=\"light\" | \"dark\" on the root element, or let the host mirror the OS appearance. All charts re-read the same tokens on change.",
    "WebView fonts resolve through the token stacks; if the product bundles Source Sans 3 / Noto Serif SC / JetBrains Mono, load them in the shell before first paint to avoid a swap.",
  ],
  limitsTitle: "Out of scope",
  limits: [
    "No Node / Electron imports in @visible-ui/react or @visible-ui/charts: the renderer stays portable to browsers and future shells.",
    "No native desktop component adapters and no React Native Windows / Linux claims in this program.",
    "Packaging, code signing, notarization and auto-update belong to each product's shell; this repository only ships a smoke fixture and guidance.",
  ],
};

const zh: typeof en = {
  metaTitle: "桌面端",
  metaDescription:
    "通过 Electron（或 Tauri）WebView 壳在 macOS、Windows、Linux 上复用 @visible-ui/react 与 @visible-ui/charts/web：接入步骤、安全基线与验证过的平台支持矩阵。",
  eyebrow: "开始 · 桌面端",
  title: "桌面端",
  lead: "桌面端不是第三套组件库：VisibleUI 在 WebView 壳里原样运行。Electron 是第一个验证过的宿主；Tauri 保留为文档中的可选项，直到各系统 WebView 实测通过。",
  modelTitle: "一个 Web 渲染器，覆盖三个桌面系统",
  modelDescription:
    "在渲染进程里像 Web 一样使用 @visible-ui/react 和 @visible-ui/charts/web。壳负责窗口、菜单、托盘、快捷键、更新与签名；UI 包绝不引入 Node 或 Electron API。",
  pillars: [
    {
      title: "同一套组件",
      body: "31 个 Web 组件、图表预设与高级图表原语在 Electron 中保持同一 API 与同一套 DTCG 色板，让桌面端与 Web 共用文档、测试与令牌。",
    },
    {
      title: "薄壳",
      body: "壳保持最小且安全：开启 contextIsolation、sandbox，关闭 nodeIntegration。桌面集成放在 preload 桥里，而不是塞进 @visible-ui/react。",
    },
    {
      title: "诚实的支持矩阵",
      body: "支持范围按渲染引擎而非只看操作系统。目前验证的是 Chrome；Electron macOS 由冒烟夹具验证；Windows / Linux Electron、Tauri 与原生工具包明确标注未验证。",
    },
  ],
  electronTitle: "Electron 接入",
  electronDescription:
    "一个最小、安全的 BrowserWindow 加载引入 VisibleUI 及令牌 CSS 的渲染产物；完整夹具位于 apps/desktop-smoke。",
  mainCode: `// electron/main.mjs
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
});`,
  preloadCode: `// electron/preload.mjs — 只暴露最小白名单
import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
});`,
  rendererCode: `// src/main.tsx — 与 Web 应用相同的导入方式
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import "@visible-ui/charts/styles.css";
import { Button, Card, CardTitle } from "@visible-ui/react";
import { LineChart } from "@visible-ui/charts/web";

export function App() {
  return (
    <Card>
      <CardTitle>桌面端，同一套系统</CardTitle>
      <Button>保存更改</Button>
      <LineChart data={rows} xKey="month" series={series} />
    </Card>
  );
}`,
  tauriTitle: "Tauri 与其他 WebView 壳",
  tauriBody:
    "Tauri 2 可以承载同一套 DOM 渲染器，但每个系统使用各自的引擎：macOS 是 WKWebView、Windows 是 WebView2（Chromium）、Linux 是 WebKitGTK。这些引擎尚未验证；请把 Tauri 当作延后选项，在声称支持前逐引擎验证渲染、焦点、字体、输入法与无障碍。",
  matrixTitle: "平台支持矩阵",
  matrixDescription:
    "状态只反映本仓库已有的证据。“未验证”表示代码路径或接入说明已存在，但尚未在该引擎或设备上运行，不等于支持承诺。",
  matrixColumns: ["平台", "渲染器 / 包", "状态", "说明"],
  matrixRows: [
    ["Web · Chrome 159（macOS）", "@visible-ui/react + charts/web（SVG/Canvas）", "已验证", "现有完整门禁；文档与测试的主要基线。"],
    ["Web · Safari / Firefox", "@visible-ui/react + charts/web", "已实现，未验证", "仅 DOM 点击冒烟；指针交互与读屏仍需人工验证。"],
    ["桌面端 · Electron macOS", "@visible-ui/react + charts/web（Chromium）", "本地已验证", "apps/desktop-smoke：contextIsolation + sandbox，渲染组件与图表并产出截图。"],
    ["桌面端 · Electron Windows / Linux", "@visible-ui/react + charts/web（Chromium）", "未验证", "预期与 Chromium 基线一致；需在真实宿主运行冒烟夹具后再声明支持。"],
    ["桌面端 · Tauri 2（全系统）", "系统 WebView（WKWebView / WebView2 / WebKitGTK）", "延后", "需要逐引擎验证视觉、焦点、输入法与无障碍，Linux WebKitGTK 风险最高。"],
    ["原生桌面工具包 / RN Windows", "AppKit / WinUI / GTK", "不做", "本阶段不新增第三套组件渲染器。"],
    ["移动端 · iOS / Android", "@visible-ui/native + charts/native（react-native-skia@^3）", "已实现；设备证据见移动端文档", "图表需要 Development Build、Skia v3，以及 Android minSdk 26 + Vulkan 1.1。"],
  ],
  keysTitle: "桌面端交互要点",
  keys: [
    "键盘优先：所有交互组件保留 :focus-visible 焦点环、逻辑 Tab 顺序与 Enter / Space / Escape 语义；图表支持方向键与 Home / End。",
    "悬停态只在有指针的设备上生效；Web 渲染器的触控目标仍至少 44×44 CSS px。",
    "Light / Dark 跟随外壳：在根元素设置 data-mode=\"light\" | \"dark\"，或由宿主映射系统外观；所有图表会在变化时重新读取同一套令牌。",
    "WebView 字体通过令牌字体栈解析；若产品打包 Source Sans 3 / Noto Serif SC / JetBrains Mono，请在首屏绘制前加载，避免闪动。",
  ],
  limitsTitle: "不做的事",
  limits: [
    "@visible-ui/react 与 @visible-ui/charts 不引入 Node / Electron API：渲染层保持可移植到浏览器与未来宿主。",
    "本阶段不做原生桌面组件适配，也不声称支持 React Native Windows / Linux。",
    "打包、代码签名、公证与自动更新属于各产品的外壳；本仓库只提供冒烟夹具与接入说明。",
  ],
};

export const desktopCopy = { en, "zh-CN": zh };
