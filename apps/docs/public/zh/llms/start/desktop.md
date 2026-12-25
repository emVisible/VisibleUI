# 桌面端

桌面端不是第三套组件库：VisibleUI 在 WebView 壳里原样运行。Electron 是第一个验证过的宿主；Tauri 保留为文档中的可选项，直到各系统 WebView 实测通过。

## 一个 Web 渲染器，覆盖三个桌面系统

在渲染进程里像 Web 一样使用 @visible-ui/react 和 @visible-ui/charts/web。壳负责窗口、菜单、托盘、快捷键、更新与签名；UI 包绝不引入 Node 或 Electron API。

### 同一套组件

31 个 Web 组件、图表预设与高级图表原语在 Electron 中保持同一 API 与同一套 DTCG 色板，让桌面端与 Web 共用文档、测试与令牌。

### 薄壳

壳保持最小且安全：开启 contextIsolation、sandbox，关闭 nodeIntegration。桌面集成放在 preload 桥里，而不是塞进 @visible-ui/react。

### 诚实的支持矩阵

支持范围按渲染引擎而非只看操作系统。目前验证的是 Chrome；Electron macOS 由冒烟夹具验证；Windows / Linux Electron、Tauri 与原生工具包明确标注未验证。

## Electron 接入

一个最小、安全的 BrowserWindow 加载引入 VisibleUI 及令牌 CSS 的渲染产物；完整夹具位于 apps/desktop-smoke。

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
// electron/preload.mjs — 只暴露最小白名单
import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
});
```

**src/main.tsx**

```
// src/main.tsx — 与 Web 应用相同的导入方式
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
}
```

## Tauri 与其他 WebView 壳

Tauri 2 可以承载同一套 DOM 渲染器，但每个系统使用各自的引擎：macOS 是 WKWebView、Windows 是 WebView2（Chromium）、Linux 是 WebKitGTK。这些引擎尚未验证；请把 Tauri 当作延后选项，在声称支持前逐引擎验证渲染、焦点、字体、输入法与无障碍。

## 平台支持矩阵

状态只反映本仓库已有的证据。“未验证”表示代码路径或接入说明已存在，但尚未在该引擎或设备上运行，不等于支持承诺。

| 平台 | 渲染器 / 包 | 状态 | 说明 |
| --- | --- | --- | --- |
| Web · Chrome 159（macOS） | @visible-ui/react + charts/web（SVG/Canvas） | 已验证 | 现有完整门禁；文档与测试的主要基线。 |
| Web · Safari / Firefox | @visible-ui/react + charts/web | 已实现，未验证 | 仅 DOM 点击冒烟；指针交互与读屏仍需人工验证。 |
| 桌面端 · Electron macOS | @visible-ui/react + charts/web（Chromium） | 本地已验证 | apps/desktop-smoke：contextIsolation + sandbox，渲染组件与图表并产出截图。 |
| 桌面端 · Electron Windows / Linux | @visible-ui/react + charts/web（Chromium） | 未验证 | 预期与 Chromium 基线一致；需在真实宿主运行冒烟夹具后再声明支持。 |
| 桌面端 · Tauri 2（全系统） | 系统 WebView（WKWebView / WebView2 / WebKitGTK） | 延后 | 需要逐引擎验证视觉、焦点、输入法与无障碍，Linux WebKitGTK 风险最高。 |
| 原生桌面工具包 / RN Windows | AppKit / WinUI / GTK | 不做 | 本阶段不新增第三套组件渲染器。 |
| 移动端 · iOS / Android | @visible-ui/native + charts/native（react-native-skia@^3） | 已实现；设备证据见移动端文档 | 图表需要 Development Build、Skia v3，以及 Android minSdk 26 + Vulkan 1.1。 |

## 桌面端交互要点

- 键盘优先：所有交互组件保留:focus-visible 焦点环、逻辑 Tab 顺序与 Enter / Space / Escape 语义；图表支持方向键与 Home / End。
- 悬停态只在有指针的设备上生效；Web 渲染器的触控目标仍至少 44×44 CSS px。
- Light / Dark 跟随外壳：在根元素设置 data-mode="light" | "dark"，或由宿主映射系统外观；所有图表会在变化时重新读取同一套令牌。
- WebView 字体通过令牌字体栈解析；若产品打包 Source Sans 3 / Noto Serif SC / JetBrains Mono，请在首屏绘制前加载，避免闪动。

## 不做的事

- @visible-ui/react 与 @visible-ui/charts 不引入 Node / Electron API：渲染层保持可移植到浏览器与未来宿主。
- 本阶段不做原生桌面组件适配，也不声称支持 React Native Windows / Linux。
- 打包、代码签名、公证与自动更新属于各产品的外壳；本仓库只提供冒烟夹具与接入说明。

---

[返回文档索引](/zh/llms.txt)
