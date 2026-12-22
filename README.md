# VisibleUI

**A token-first cross-platform design system with one unified theme — Visible (Light / Dark).**

English · [简体中文](#简体中文)

| Light | Dark |
| --- | --- |
| ![VisibleUI docs in Light mode](docs/assets/overview-light.png) | ![VisibleUI docs in Dark mode](docs/assets/overview-dark.png) |

One source of truth for design tokens, 13 accessible React 19 components, a generated React Native theme, and a self-built documentation showcase.
Warm neutral paper, restrained iris violet, small radii, hairline borders, serif display, sans UI, mono data.

> **Status:** v0.1 · packages are not yet published to npm · license is pending (see [LICENSE](LICENSE)).

## Highlights

- **One token source.** `packages/tokens/tokens/visible.tokens.json` (DTCG 2025.10 compatible) generates CSS variables, TypeScript, a React Native theme and a manifest. Component CSS never contains raw color literals.
- **One theme, two modes.** `Visible` is the only theme; Light and Dark are selected with `data-mode="light" | "dark"` and `color-scheme` follows. No theme presets or skins.
- **Accessible React components.** Behavior (focus management, keyboard interaction, ARIA) comes from Base UI primitives; markup, tokens, states and CSS are VisibleUI's own.
- **Cross-platform theme.** `@visible-ui/native` ships the same semantic colors, spacing, radii, typography and motion as Web-ready values for React Native.
- **Self-built docs.** A Vite + React 19 showcase built with VisibleUI itself: 18 pages, live playgrounds, state matrices, props, accessibility notes, Do / Don't, search, Light/Dark switching, mobile drawer.
- **Verifiable quality.** 104-pair WCAG 2.2 contrast gate, 66 unit tests, 69 Playwright tests (routing, interaction, keyboard, axe-core, 20 visual baselines).

## Packages

| Package | Path | Contents |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG source, zero-dependency build script, contrast gate; outputs `tokens.css`, `tokens.ts`, `native.ts`, `native.json`, `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | Curated icons on a 24px grid + the `VisibleMark` "Vi" brand mark; bundled, `currentColor`, decorative by default |
| `@visible-ui/react` | `packages/react` | 13 React components, `dist/index.js`, `dist/visible-ui.css`, type declarations |
| `@visible-ui/native` | `packages/native` | React Native theme generated from the same token source (theme only in v0.1) |
| `@visible-ui/docs` (private) | `apps/docs` | Documentation showcase and Playwright / axe / visual tests |

## Quick start

Requirements: Node >= 22, pnpm 11.

```bash
pnpm install
pnpm build
```

```tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="Workspace name" placeholder="Ametrine" />
      <Button>Save changes</Button>
    </div>
  );
}
```

Set `data-mode` on `<html>` (recommended) or on any subtree root; without it the Light tokens apply. Portaled layers (Select listbox, Dialog, Tooltip) carry the nearest ancestor `data-mode` with them, so subtree theming works for overlays too.

React Native theme:

```ts
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // same semantic token as Web
theme.spacing[4];             // 16 (number)
theme.radius.md;              // 8 (number)
theme.typography.family.sans; // string[] fallback stack
theme.motion.duration.base;   // 180 (ms)
```

## Components (v0.1)

| Group | Components |
| --- | --- |
| Actions | `Button`, `IconButton` |
| Forms | `TextField`, `TextArea`, `Select`, `Checkbox`, `Switch` |
| Feedback & data | `Badge`, `Alert`, `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) |
| Navigation & overlays | `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`), `Dialog` (`DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose`), `Tooltip` (`TooltipProvider`) |

Every component page in the docs includes a live demo, states, props, accessibility & keyboard notes, and Do / Don't.

## Documentation

```bash
pnpm dev          # http://localhost:4173
```

Hash routes: `#/overview`, `#/foundations/{colors,typography,motion,tokens}`, `#/components/{button,icon-button,text-field,text-area,select,checkbox,switch,badge,alert,card,tabs,dialog,tooltip}`.

- The mode switch only toggles `data-mode` and persists to `localStorage`; the initial mode follows `prefers-color-scheme`.
- The tokens page filters the full manifest and resolves semantic colors for the current mode; the colors page computes contrast ratios live.
- On screens ≤ 960px the sidebar becomes a drawer (Escape or backdrop closes it).

## Scripts

| Command | Description |
| --- | --- |
| `pnpm build:tokens` | Generate CSS / TS / RN / manifest from the DTCG source |
| `pnpm check:contrast` | WCAG 2.2 contrast gate (104 pairs) |
| `pnpm test` | Unit tests: tokens 5, icons 5, react 52, native 4 |
| `pnpm build` | Build tokens → icons → react → native → docs |
| `pnpm test:e2e` | Build, then run the 69 docs Playwright tests |
| `pnpm dev` | Start the docs dev server on port 4173 |
| `pnpm changeset` | Record a change (the four publishable packages form a fixed group) |

Playwright uses the locally installed Google Chrome by default (`channel: "chrome"`), so no browser download is required. To use Playwright's bundled Chromium, run `pnpm exec playwright install chromium` in `apps/docs` and set `PW_CHANNEL=chromium`.

## Quality (v0.1, verified)

| Gate | Result |
| --- | --- |
| Token tests (`packages/tokens`) | 5 / 5 — DTCG structure, alias resolution, Light/Dark semantics, contrast, RN parity |
| Contrast gate | 104 / 104 pairs pass (text ≥ 4.5:1, non-text and focus ring ≥ 3:1) |
| Icon tests | 5 / 5 — 24px grid, `currentColor`, decorative default, `aria-label`, `VisibleMark` geometry |
| React tests | 52 / 52 across 10 files — behavior, keyboard, ARIA wiring, focus trap, portal mode inheritance, token-only CSS |
| Native tests | 4 / 4 — manifest parity, numeric scales, inlined build output |
| Docs E2E | 69 / 69 — all 18 routes; 12 interaction / keyboard flows; 39 axe checks (18 routes × Light/Dark plus Dialog, Select, Tooltip open states) with 0 critical or serious findings; 20 screenshot baselines including mobile |
| Build | `pnpm build` green: tokens, icons, react (`dist/visible-ui.css` + JS + d.ts), native, docs (route-level code splitting) |

See [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) §4 for raw evidence and known gaps.

## Project structure

```
VisibleUI/
├─ packages/
│  ├─ tokens/          DTCG JSON → CSS / TS / RN / manifest + contrast gate
│  ├─ icons/           curated icons + VisibleMark
│  ├─ react/           Base UI primitives + own CSS
│  └─ native/          generated React Native theme
├─ apps/docs/          Vite + React docs showcase and Playwright tests
├─ docs/               research record, blueprint, README assets
├─ .changeset/         Changesets fixed group for the four packages
└─ CONTRIBUTING.md     workflow, ground rules, baseline updates
```

## Brand mark

<img src="docs/assets/icon.svg" alt="VisibleUI icon" width="56" align="right" />

`VisibleMark` reads as **"Vi"** — the first two letters of *Visible*: a sharp geometric V whose right arm carries the dot of an i above it. The dot is also the one visible point of light. Two strokes and a point: pure glyph, no container, single color first, legible from 16px to large sizes.

Geometry: 24px grid, V path `M4.4 6.5 11.7 19.6 19 6.5` at 2.5 stroke (butt ends, miter join) with a dot at `(19, 3.2)` r `1.55`. The app icon places the glyph in `accent.on` on an `iris.default` tile — exported as `VisibleMark` from `@visible-ui/icons` and used for the docs favicon.

## Boundaries and not yet verified

- Out of scope for v0.1: theme presets, a full 25–30 component suite, React Native components, advanced DataTable / DatePicker / charts / rich text, Figma sync, RTL and vertical writing.
- The React Native theme is verified as data, types and build output only; it has not been rendered on an Expo / RN device yet.
- Playwright ran on Chrome 159 (macOS); Safari and Firefox are not yet exercised.
- Visual baselines were captured on macOS + Chrome 159. Regenerate them on other platforms as described in [CONTRIBUTING.md](CONTRIBUTING.md).
- Packages are not published to npm. The license is not decided; `LICENSE` is a placeholder.

## Research and blueprint

- [docs/research/REPORT.md](docs/research/REPORT.md) — decision report and recommended architecture (unified theme §6.3, v0.1 scope §6.8)
- [docs/research/EVIDENCE.md](docs/research/EVIDENCE.md) — evidence ledger
- [docs/research/PLAN-TODO.md](docs/research/PLAN-TODO.md) — research plan and decision cards
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) — Forge blueprint, tasks and verification evidence
- [CONTRIBUTING.md](CONTRIBUTING.md) — local development, component checklist, baseline updates

## License

License pending — see [LICENSE](LICENSE). Until a formal license replaces the placeholder, all rights are reserved.

---

## 简体中文

**一个统一主题（Visible · Light / Dark）的令牌优先跨端设计系统。**

一个主题，两种模式。VisibleUI 以单一 DTCG 令牌源驱动 Web 与 React Native：暖中性纸面、克制的鸢尾紫、小圆角与发丝边框、衬线标题、无衬线界面与等宽数据。

> **状态：** v0.1 · 包尚未发布到 npm · 许可证待定（见 [LICENSE](LICENSE)）。

### 特性

- **单一令牌源。** `packages/tokens/tokens/visible.tokens.json`（DTCG 2025.10 兼容）生成 CSS 变量、TypeScript、React Native 主题与清单；组件 CSS 不出现裸色值。
- **统一主题 Visible。** 只有 Light / Dark 两种模式，通过 `data-mode` 切换，不设主题预设。
- **可访问的 React 组件。** 焦点、键盘与 ARIA 行为来自 Base UI 原语；标记、令牌、状态与 CSS 完全自有。
- **跨端主题。** `@visible-ui/native` 由同一令牌源生成 React Native 主题（颜色、间距、圆角、字体栈、数值化字重 / 行高 / 时长与缓动元组）。
- **自建文档站。** Vite + React 19 的陈列室，使用 VisibleUI 自身：18 个页面、实时示例、状态矩阵、Props、无障碍与键盘、Do / Don't、搜索、Light / Dark 切换与移动端抽屉。
- **可验证的质量。** 104 组 WCAG 2.2 对比度门禁、66 条单元测试、69 条 Playwright 测试（路由、交互、键盘、axe-core、20 张截图基线）。

### 包结构

| 包 | 路径 | 内容 |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG 源、零依赖构建脚本、对比度门禁；产物 `tokens.css` / `tokens.ts` / `native.ts` / `native.json` / `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | 精选图标（24px 网格）+ `VisibleMark` "Vi" 品牌标记；已内联、`currentColor`、默认装饰性 |
| `@visible-ui/react` | `packages/react` | 13 个 React 组件、`dist/visible-ui.css`、类型声明 |
| `@visible-ui/native` | `packages/native` | 同一令牌源生成的 React Native 主题（v0.1 仅主题） |
| `@visible-ui/docs`（私有） | `apps/docs` | 文档陈列室与 Playwright / axe / 截图测试 |

### 快速开始

要求：Node ≥ 22、pnpm 11。

```bash
pnpm install
pnpm build
```

```tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="工作区名称" placeholder="例如：Ametrine" />
      <Button>保存更改</Button>
    </div>
  );
}
```

把 `data-mode` 设在 `<html>`（推荐）或任意子树根元素上；未设置时为 Light。Select 下拉列表、Dialog、Tooltip 等 Portal 弹层会自动携带最近祖先的 `data-mode`，子树主题对浮层同样生效。

React Native 主题：

```ts
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // 与 Web 同一语义令牌
theme.spacing[4];             // 16（number）
theme.radius.md;              // 8（number）
theme.typography.family.sans; // string[] 回退栈
theme.motion.duration.base;   // 180（ms）
```

### 组件（v0.1）

| 分组 | 组件 |
| --- | --- |
| 操作 | `Button`、`IconButton` |
| 表单 | `TextField`、`TextArea`、`Select`、`Checkbox`、`Switch` |
| 反馈与数据 | `Badge`、`Alert`、`Card`（`CardHeader`、`CardTitle`、`CardDescription`、`CardContent`、`CardFooter`） |
| 导航与浮层 | `Tabs`（`TabsList`、`TabsTrigger`、`TabsContent`）、`Dialog`（`DialogTrigger`、`DialogContent`、`DialogHeader`、`DialogTitle`、`DialogDescription`、`DialogBody`、`DialogFooter`、`DialogClose`）、`Tooltip`（`TooltipProvider`） |

每个组件文档页固定包含：实时示例、状态、Props、无障碍与键盘、Do / Don't。

### 文档站

```bash
pnpm dev          # http://localhost:4173
```

Hash 路由：`#/overview`、`#/foundations/{colors,typography,motion,tokens}`、`#/components/{button,icon-button,text-field,text-area,select,checkbox,switch,badge,alert,card,tabs,dialog,tooltip}`。

- 模式切换只改 `data-mode` 并持久化到 `localStorage`；初始模式跟随 `prefers-color-scheme`。
- 令牌页可筛选完整清单并按当前模式解析语义色；颜色页实时计算对比度。
- 屏幕 ≤ 960px 时侧栏收为抽屉，支持 Esc 与遮罩关闭。

### 脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm build:tokens` | 由 DTCG JSON 生成 CSS / TS / RN / manifest |
| `pnpm check:contrast` | WCAG 2.2 对比度门禁（104 组） |
| `pnpm test` | 单元测试：tokens 5、icons 5、react 52、native 4 |
| `pnpm build` | 依次构建 tokens → icons → react → native → docs |
| `pnpm test:e2e` | 构建后运行 69 条 docs Playwright 测试 |
| `pnpm dev` | 启动文档开发服务器（4173） |
| `pnpm changeset` | 记录变更（四个可发布包为固定版本组） |

Playwright 默认使用本机 Google Chrome（`channel: "chrome"`），无需下载浏览器；若已安装 Playwright Chromium，可在 `apps/docs` 下以 `PW_CHANNEL=chromium` 运行。

### 质量验证（v0.1 实测）

| 门禁 | 结果 |
| --- | --- |
| 令牌测试 | 5 / 5 —— DTCG 结构、别名解析、双模式语义、对比度、RN 同源 |
| 对比度门禁 | 104 / 104 组通过（文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1） |
| 图标测试 | 5 / 5 —— 24px 网格、`currentColor`、装饰性默认、`aria-label`、`VisibleMark` 几何 |
| React 测试 | 52 / 52（10 个文件）—— 行为、键盘、ARIA 关联、焦点陷阱、Portal 模式继承、CSS 仅引用令牌 |
| Native 测试 | 4 / 4 —— 与 manifest 一致、数值尺度、构建内联 |
| 文档 E2E | 69 / 69 —— 18 个路由全覆盖；12 项交互与键盘流程；39 次 axe（18 路由 × Light/Dark，加 Dialog、Select、Tooltip 打开态）0 critical/serious；20 张截图基线（含移动端） |
| 构建 | `pnpm build` 全绿：tokens、icons、react（`dist/visible-ui.css` + JS + d.ts）、native、docs（按页面懒加载） |

更细的证据与已知未验证项见 [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) §4。

### 品牌标记

`VisibleMark` 读作 **"Vi"** —— *Visible* 的前两个字母：一个锐利的几何 V，右臂上方悬着 i 的点；那一点也是被看见的光。两笔一点，纯字形、无容器、单色先成立，从 16px 到放大尺寸都保持清晰。

几何：24px 网格；V 路径 `M4.4 6.5 11.7 19.6 19 6.5`，2.5 描边（平头端点、尖角连接）；点位于 `(19, 3.2)`、半径 `1.55`。应用图标把字形以 `accent.on` 放在 `iris.default` 方形底上。由 `@visible-ui/icons` 导出 `VisibleMark`，同时用于文档站 favicon。

### 边界与未验证项

- v0.1 不做：多主题预设、全套 25–30 组件、RN 组件、高级 DataTable / DatePicker / 图表 / 富文本、Figma 同步、RTL 与竖排。
- Native 仅验证主题数据、类型与构建产物，尚未在 Expo / RN 真机或模拟器上渲染。
- Playwright 仅在 Chrome 159（macOS）运行；Safari / Firefox 未实测。
- 截图基线在本机 macOS + Chrome 159 上生成；其他系统需按 [CONTRIBUTING.md](CONTRIBUTING.md) 重新生成。
- 包尚未发布到 npm；许可证未定，[LICENSE](LICENSE) 为占位说明。

### 调研与蓝本

- [docs/research/REPORT.md](docs/research/REPORT.md) —— 决策报告与推荐架构（统一主题 §6.3、v0.1 范围 §6.8）
- [docs/research/EVIDENCE.md](docs/research/EVIDENCE.md) —— 证据账本
- [docs/research/PLAN-TODO.md](docs/research/PLAN-TODO.md) —— 研究计划与决策问题卡
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) —— Forge 蓝本、任务与验证证据
- [CONTRIBUTING.md](CONTRIBUTING.md) —— 本地开发、组件新增流程与截图基线更新
