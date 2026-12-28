# VisibleUI

**A token-first, cross-platform design system with one sharp editorial theme — `Visible`, Light / Dark.**

VisibleUI is a small, opinionated component library: a single DTCG token source, a Web renderer (`@visible-ui/react`), a React Native Preview renderer (`@visible-ui/native`), a platform-neutral charts package (`@visible-ui/charts`), and a bilingual docs site that doubles as the design system's showroom.

Current package line: **`0.7.0-beta.1`** · **MIT** · React ≥ 19 · npm publication of the first beta is deferred for now (packed tarballs are available via `pnpm pack`).

> Engineering records (design records, verification logs, research, full historical changelog) live in [docs/internal/README.md](docs/internal/README.md) for contributors.

## Visual system

- **Square corners, hairline borders, no shadows.** Hierarchy comes from three surface layers (canvas → surface → raised) and 1px borders.
- **Warm paper / warm black.** A muted slate-violet accent, olive/ochre/brick status tones, serif display type + sans UI text + monospace data and micro-labels.
- **Single token source.** `@visible-ui/tokens` generates CSS variables, TypeScript, the React Native theme and a manifest; component CSS never contains raw colors. Contrast checks cover 194 semantic pairs.
- **Composable white-box contracts.** Slots, `data-*` state attributes, `className`/`style`/`ref`/`render` merging, CSS `@layer` and per-component `--vis-<component>-*` variables.
- **Accessible by construction.** Base UI behavior primitives, keyboard/focus support, reduced-motion handling, axe 0 critical/serious and visual baselines in the docs checks.

## Packages

| Package | What it provides |
| --- | --- |
| `@visible-ui/tokens` | DTCG source → CSS variables, TS, RN theme, manifest; contrast gate |
| `@visible-ui/icons` | Visible Icons — 72 owned 24px line icons (1.5px stroke, 0 radius) + `VisibleMark`; `currentColor`, decorative by default; raw SVG + manifest |
| `@visible-ui/react` | 37 Web components with root and per-component subpath exports, `styles.css`, TypeScript declarations |
| `@visible-ui/native` | React Native **Preview**: DTCG-generated theme, optional `NativeThemeProvider`, 14 subpath components |
| `@visible-ui/charts` | Platform-neutral chart core (`/core`), Web SVG + Canvas 2D renderer (`/web`), RN Skia v3 renderer (`/native`) |
| `apps/docs` (private) | Bilingual Vite docs site (49 routes × 2), platform switch, generated `llms.txt` + per-page Markdown |

Desktop apps reuse `@visible-ui/react` + `@visible-ui/charts/web` inside Electron or Tauri WebView shells — there is no separate desktop component set.

## Quick start

Consumer requirements: **React 19 and React DOM 19** (peer dependencies supplied by your app). Node.js ≥ 22 and pnpm 11 are only needed for repository tooling.

```bash
pnpm add @visible-ui/tokens @visible-ui/react
```

```tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { VisibleUIProvider } from "@visible-ui/react/provider";
import { ToastProvider } from "@visible-ui/react/toast";
import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";

export function Settings() {
  return (
    <VisibleUIProvider locale="en-US">
      <ToastProvider>
        <div data-mode="dark">
          <Field name="workspace">
            <FieldLabel required>Workspace name</FieldLabel>
            <FieldControl placeholder="Ametrine" required />
            <FieldError match={false}>Workspace name is required.</FieldError>
          </Field>
          <Button loading>Save changes</Button>
        </div>
      </ToastProvider>
    </VisibleUIProvider>
  );
}
```

- Set `data-mode="light" | "dark"` on `<html>` (recommended) or on any subtree root; Light tokens apply when unset. Portaled layers keep the nearest ancestor mode.
- Next.js App Router: import the two CSS files in `app/layout.tsx`; component subpaths keep their `"use client"` boundary and can be rendered from Server Components.
- If npm does not yet serve `0.7.0-beta.1`, `pnpm pack` in `packages/*` produces installable tarballs; see [CONTRIBUTING.md](CONTRIBUTING.md) for repository development.

### React Native Preview

```ts
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;
theme.colors.bgRaised;
theme.spacing[4];
theme.radius.md;
theme.typography.family.sans;
theme.motion.duration.base;
```

`@visible-ui/native` and `@visible-ui/charts/native` are **Preview**: 14 components + theme and the documented chart scope, not Web parity. Skia v3 is an optional peer for charts; Development Build required.

## Components

| Group | Components |
| --- | --- |
| Actions | `Button`, `IconButton` |
| Forms | `Field` + `FieldLabel`/`FieldControl`/`FieldDescription`/`FieldError`/`Fieldset`, `TextField`, `TextArea`, `Select`, `Combobox`, `NumberField`, `Checkbox`, `Switch`, `RadioGroup` (+ `RadioGroupItem`, `RadioCard`), `Slider` |
| Data & typography | `Link`, `Badge`, `Avatar`, `CodeBlock`, `Kbd`, `Table`, `DataTable`, `ScrollArea`, `Separator`, `Skeleton`, `Chart` (separate package) |
| Feedback & layout | `Alert`, `EmptyState`, `Progress`, `Toast`, `Card`, `Accordion` |
| Navigation & overlays | `NavList`, `Breadcrumb`, `Tabs`, `Pagination`, `Dialog`, `Drawer`, `Menu`, `Popover`, `Tooltip` |

Each component page opens with a live specimen plate and includes a Playground, states, Props, accessibility & keyboard notes, and Do / Don't.

## Documentation

```bash
pnpm dev          # docs dev server on http://localhost:4173
pnpm build        # build all packages + docs (49 routes × 2 locales pre-rendered)
pnpm check        # unit tests, contrast, build, typecheck, budgets, pack gate, docs/llms/SEO/i18n and E2E
```

- Docs routes: `/` (English introduction), `/zh` (Chinese introduction), `/start/{quick-start,desktop,style-prompt,components}`, `/foundations/{colors,typography,motion,tokens,contracts,theming}`, `/components/<name>`, `/patterns`; Chinese mirrors under `/zh/...`.
- **Bilingual + static:** every page is pre-rendered with localized metadata, canonical/hreflang alternates, JSON-LD, sitemap and robots files.
- **AI-readable:** `pnpm docs:generate` writes `/llms.txt`, `/zh/llms.txt` and per-page Markdown mirrors; `pnpm docs:check` fails on stale files or dead internal links.
- **Global search:** press `⌘K` (or `Ctrl+K`) anywhere, or use the wide header search trigger, to open a keyboard-driven command palette with fuzzy page matching, highlighted results and quick Light/Dark and Web/Mobile actions. The sidebar has no duplicate inline search; its groups keep text dividers without numeric prefixes.
- **Platform switch:** supported component pages and Quick start show a `Web / 移动端` switch in the site header (`?platform=mobile`) that swaps only the content pane. The choice is saved across navigation and reloads (and kept while visiting Web-only components) until you switch back; mobile component guides keep a distinct specimen plate and the same section rhythm.
- **Theme Contract v1:** `/foundations/theming` documents brand overrides (Ledger example, 194 extra contrast pairs), `data-density="compact"`, `data-shape="soft"` and opt-in shadow variables while Visible stays the default.
- **Docs Specimen:** all 38 component pages open with a numbered, live specimen plate above the fold (7 of 8 overlay pages show an open-state specimen; Combobox stays closed to keep the page accessible); the introduction embeds a 38-card live, interactive component index; mobile guides use a distinct handset specimen plate; Playground code is collapsed behind an accessible toggle.

## Contributing, verification and boundaries

See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, the component checklist, accessibility rules and baseline updates. `pnpm check` is the full local/CI gate; visual baselines are captured on macOS + Chrome 159.

- **Verified:** unit suites, contrast gate, builds/typecheck, docs pre-render/llms/SEO/i18n, full Playwright E2E with axe and visual baselines (including all 38 specimen plates in Light/Dark), automated cross-engine smoke on Chromium, Firefox and WebKit, macOS Electron smoke and an iOS device smoke run (`apps/native-smoke/evidence`); two standalone external consumer builds (Vite SPA and Next App Router RSC) are recorded in [docs/external-consumers.md](docs/external-consumers.md).
- **Unverified or Preview:** registry npm publication is deferred for this closeout (tarballs are verified), VoiceOver/TalkBack spoken passes, Safari/Firefox manual pointer and screen-reader runs, Windows NVDA, Android physical devices, native per-frame profiling, Windows/Linux Electron and Tauri WebView engines; React 18 is not supported.
- **Not planned:** universal runtime/Tailwind/NativeWind, eject/registry CLI, MCP server or Agent Skills, native desktop toolkits, RN Windows/Linux, Blur/glass surfaces, theme presets or a self-owned form-state library.

## License

MIT © 2026 VisibleUI contributors — see [LICENSE](LICENSE).

---

## 简体中文

**一个统一主题（`Visible` · Light / Dark）的令牌优先跨端设计系统。**

VisibleUI 是一套克制、锋利的组件库：单一 DTCG 令牌源、Web 渲染器（`@visible-ui/react`）、React Native Preview 渲染器（`@visible-ui/native`）、独立图表包（`@visible-ui/charts`），以及同时充当陈列室的双语文档站。当前包版本 **`0.7.0-beta.1`**，**MIT** 许可，仅支持 React ≥ 19；首次 npm 发布暂缓（可用 `pnpm pack` 生成 tarball）。工程记录（设计记录、验证日志、调研与完整历史变更）在 [docs/internal/README.md](docs/internal/README.md)。

### 视觉系统

- **0 圆角、发丝线、无阴影**：层级来自 canvas → surface → raised 三层表面与 1px 边框。
- **暖纸 / 暖黑**：灰紫强调色、橄榄/赭黄/砖红状态色，衬线展示标题 + 无衬线界面文字 + 等宽数据与微标签。
- **单一令牌源**：`@visible-ui/tokens` 生成 CSS 变量、TS、React Native 主题与 manifest；组件 CSS 不写裸色，对比度门禁覆盖 194 组语义配对。
- **白盒组合契约**：slots、`data-*` 状态、`className`/`style`/`ref`/`render` 合并、CSS `@layer` 与 `--vis-<component>-*` 组件变量。
- **默认可访问**：Base UI 行为原语、键盘/焦点、减动效；文档门禁包含 axe 0 critical/serious 与视觉基线。

### 包结构

| 包 | 内容 |
| --- | --- |
| `@visible-ui/tokens` | DTCG 源 → CSS 变量 / TS / RN 主题 / manifest，对比度门禁 |
| `@visible-ui/icons` | Visible Icons 自有图标集——72 个 24px 线性图标（1.5px 描边、0 圆角）+ `VisibleMark`；`currentColor`，默认装饰性；附原始 SVG 与 manifest |
| `@visible-ui/react` | 37 个 Web 组件，根入口 + 单组件子路径 + `styles.css` + 类型声明 |
| `@visible-ui/native` | React Native **Preview**：同一源的 RN 主题、可选 Provider + 14 个组件子路径 |
| `@visible-ui/charts` | 平台无关图表核心（`/core`）、Web SVG + Canvas 2D（`/web`）、RN Skia v3（`/native`） |
| `apps/docs`（私有） | 双语文档站（49 路由 × 2）、平台切换、`llms.txt` 与逐页 Markdown |

桌面端复用 `@visible-ui/react` + `@visible-ui/charts/web`，放进 Electron 或 Tauri WebView 壳中，没有独立的桌面组件集。

### 快速开始

消费者要求：**React 19 与 React DOM 19**（作为 peerDependencies 由应用提供）。Node.js ≥ 22 与 pnpm 11 仅用于本仓库工具链。

```bash
pnpm add @visible-ui/tokens @visible-ui/react
```

```tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { VisibleUIProvider } from "@visible-ui/react/provider";
import { ToastProvider } from "@visible-ui/react/toast";
import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";

export function Settings() {
  return (
    <VisibleUIProvider locale="zh-CN">
      <ToastProvider>
        <div data-mode="dark">
          <Field name="workspace">
            <FieldLabel required>工作区名称</FieldLabel>
            <FieldControl placeholder="Ametrine" required />
            <FieldError match={false}>请填写工作区名称。</FieldError>
          </Field>
          <Button loading>保存更改</Button>
        </div>
      </ToastProvider>
    </VisibleUIProvider>
  );
}
```

- 在 `<html>`（推荐）或任意子树根设置 `data-mode="light" | "dark"`；未设置时使用 Light，Portal 浮层继承最近祖先模式。
- Next.js App Router：在 `app/layout.tsx` 导入两份 CSS；组件子路径保留 `"use client"` 边界，可从 Server Component 渲染。
- 若 npm 暂未提供 `0.7.0-beta.1`，可在 `packages/*` 执行 `pnpm pack` 使用 tarball；仓库开发见 [CONTRIBUTING.md](CONTRIBUTING.md)。

### React Native Preview

`@visible-ui/native` 与 `@visible-ui/charts/native` 为 **Preview**：14 个组件 + 主题与既有图表范围，不与 Web 对齐；图表按需使用 Skia v3 可选 peer，需要 Development Build。

```ts
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;
theme.spacing[4];
theme.radius.md;
```

### 组件

| 分组 | 组件 |
| --- | --- |
| 操作 | `Button`、`IconButton` |
| 表单 | `Field`（含 Label/Control/Description/Error/Fieldset）、`TextField`、`TextArea`、`Select`、`Combobox`、`NumberField`、`Checkbox`、`Switch`、`RadioGroup`（含 `RadioGroupItem`、`RadioCard`）、`Slider` |
| 数据与排印 | `Link`、`Badge`、`Avatar`、`CodeBlock`、`Kbd`、`Table`、`DataTable`、`ScrollArea`、`Separator`、`Skeleton`、`Chart`（独立包） |
| 反馈与布局 | `Alert`、`EmptyState`、`Progress`、`Toast`、`Card`、`Accordion` |
| 导航与浮层 | `NavList`、`Breadcrumb`、`Tabs`、`Pagination`、`Dialog`、`Drawer`、`Menu`、`Popover`、`Tooltip` |

每个组件文档页以实时样张开篇，并包含 Playground、状态、Props、无障碍与键盘说明以及 Do / Don't。

### 文档站

```bash
pnpm dev          # 文档开发服务器 http://localhost:4173
pnpm build        # 构建全部包与文档（49 路由 × 2 语言预渲染）
pnpm check        # 单测、对比度、构建、类型检查、体积、打包门禁、文档/llms/SEO/i18n 与 E2E
```

- 文档路由：`/`（英文简介）、`/zh`（中文简介）、`/start/{quick-start,desktop,style-prompt,components}`、`/foundations/{colors,typography,motion,tokens,contracts,theming}`、`/components/<name>`、`/patterns`，中文位于 `/zh/...`。
- **静态双语**：每页带本地化 metadata、canonical/hreflang、JSON-LD、sitemap 与 robots。
- **AI 可读**：`pnpm docs:generate` 生成 `/llms.txt`、`/zh/llms.txt` 与逐页 Markdown；`pnpm docs:check` 校验过期与站内死链。
- **全局搜索**：在任意页面按 `⌘K`（或 `Ctrl+K`），或点击加宽的 header 搜索入口，打开键盘驱动的命令面板；支持模糊匹配页面、命中高亮、快速切换 Web / 移动端与 Light / Dark。侧栏不再重复放内联搜索；分组只保留文字与分割线，不带数字前缀。
- **平台切换**：支持的组件页与快速开始在页面 header 提供 `Web / 移动端`（`?platform=mobile`），只切换正文。选择会跨导航与刷新保存（进入仅 Web 的组件页时也保留），直到手动切回；移动端组件页带独立的手持设备样张 plate 与一致的章节间距。
- **Theme Contract v1**：`/foundations/theming` 说明品牌覆盖（Ledger 示例，额外 194 组对比度）、`data-density="compact"`、`data-shape="soft"` 与可选阴影变量；Visible 仍是默认主题。
- **Docs Specimen**：全部 38 个组件页首屏即编号实时样张（8 个叠层页中 7 个展示真实打开态，Combobox 保持闭合以保证页面可访问性）；简介直接内嵌 38 张可交互的活体组件索引；移动端指南使用独立的手持设备样张 plate；Playground 代码默认折叠并可通过可访问开关展开。

### 贡献、验证与边界

本地开发、新增组件流程、无障碍规则与视觉基线更新见 [CONTRIBUTING.md](CONTRIBUTING.md)。`pnpm check` 是完整的本地/CI 门禁；视觉基线在 macOS + Chrome 159 上生成。

- **已验证**：单元测试、对比度门禁、构建/类型检查、文档预渲染/llms/SEO/i18n、完整 Playwright E2E 与 axe/视觉基线（含全部 38 页样张 Light/Dark）、Chromium / Firefox / WebKit 自动跨引擎烟雾、macOS Electron 冒烟与 iOS 真机烟雾（`apps/native-smoke/evidence`）；两个独立外部消费者构建（Vite SPA 与 Next App Router RSC）记录于 [docs/external-consumers.md](docs/external-consumers.md)。
- **未验证 / Preview**：npm 首次发布暂缓（tarball 已验证）、VoiceOver/TalkBack 实机读屏、Safari/Firefox 手工指针与读屏、Windows NVDA、Android 真机、原生逐帧剖析、Windows/Linux Electron 与 Tauri WebView 引擎；不支持 React 18。
- **不做**：universal runtime/Tailwind/NativeWind、eject/registry CLI、MCP server 或 Agent Skills、原生桌面工具包、RN Windows/Linux、Blur/玻璃、多主题预设或自建表单状态库。

### 许可证

MIT © 2026 VisibleUI contributors —— 见 [LICENSE](LICENSE)。
