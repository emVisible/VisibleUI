# VisibleUI

**A token-first cross-platform design system with one unified theme — Visible (Light / Dark).**

English · [简体中文](#简体中文)

| Light | Dark |
| --- | --- |
| ![VisibleUI docs in Light mode](docs/assets/overview-light.png) | ![VisibleUI docs in Dark mode](docs/assets/overview-dark.png) |

One source of truth for design tokens, 21 accessible React 19 components, a generated React Native theme, and a self-built documentation showcase.
Sharp by default: square corners, 1px hairline borders, flat surfaces without shadows, warm paper and warm black, a muted slate-violet accent, serif 500 display, sans UI, mono micro labels.

> **Status:** v0.1 · packages are not yet published to npm · license is pending (see [LICENSE](LICENSE)).

## Visual system — Axis × Stoa

- **Shape:** radius tokens are `0` — every panel, button, input, badge and overlay is square. No shadows at all; elevation is expressed with three flat surface steps (`bg.canvas` → `bg.surface` → `bg.raised`) plus a 1px border.
- **Color:** warm paper in Light (`#F7F6F4` canvas, `#F0EFEC` surface, `#FFFFFF` raised, ink `#1A1917`) and warm black in Dark (`#0E0E0D` canvas, `#151514` surface, `#1E1E1C` raised, ink `#EBE8E2`). One muted slate-violet accent (`#696179` / `#A99FC0`) carries action and selection; olive, ochre and brick carry status.
- **Type:** serif 500 for display and headings, sans for UI and body, mono for code, data, badges and micro labels. Section labels are uppercase mono with wide tracking, as in Axis and Stoa.
- **States:** active navigation and selected options use a 2px inset accent bar; tabs use a 2px accent underline; alerts use a 3px left tone rule; badges are outlined mono tags.
- **Motion:** 140ms for color and borders, 220ms for overlays, 320ms for large layout moves, with Axis's `ease-edge` and Stoa's `motion-ease`. Reduced motion collapses transitions to 0.01ms.
- **Complete tokens:** 197 leaves cover type (11–48px), the 0-radius scale, `shadow.none`, focus geometry (`focus.width` / `focus.offset`) and layer order (`layer.sticky` / `overlay` / `modal` / `popover` / `tooltip`). Component CSS consumes them instead of magic numbers.

## Highlights

- **One token source.** `packages/tokens/tokens/visible.tokens.json` (DTCG 2025.10 compatible) generates CSS variables, TypeScript, a React Native theme and a manifest. Component CSS never contains raw color literals.
- **One theme, two modes.** `Visible` is the only theme; Light and Dark are selected with `data-mode="light" | "dark"` and `color-scheme` follows. No theme presets or skins.
- **Accessible React components.** Behavior (focus management, keyboard interaction, ARIA) comes from Base UI primitives; markup, tokens, states and CSS are VisibleUI's own. Portaled layers inherit the nearest ancestor `data-mode`.
- **Cross-platform theme.** `@visible-ui/native` ships the same semantic colors, spacing, radii (0), typography and motion as React Native-ready values.
- **Self-built docs.** A Vite + React 19 showcase built with VisibleUI itself: 26 pages, live playgrounds, state matrices, props, accessibility notes, Do / Don't, search, Light/Dark switching, mobile drawer.
- **Verifiable quality.** 128-pair WCAG 2.2 contrast gate, 98 unit tests, 96 Playwright tests (routing, interaction, keyboard, axe-core, 28 visual baselines).

## Packages

| Package | Path | Contents |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG source, zero-dependency build script, contrast gate; outputs `tokens.css`, `tokens.ts`, `native.ts`, `native.json`, `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | Curated icons on a 24px grid + the `VisibleMark` layered-V brand mark; bundled, `currentColor`, decorative by default |
| `@visible-ui/react` | `packages/react` | 21 React components, `dist/index.js`, `dist/visible-ui.css`, type declarations |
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
theme.colors.bgRaised;        // overlay surface (flat, use with a 1px border)
theme.spacing[4];             // 16 (number)
theme.radius.md;              // 0 (number) — square by default
theme.typography.family.sans; // string[] fallback stack
theme.motion.duration.base;   // 220 (ms)
```

## Components (v0.1)

| Group | Components |
| --- | --- |
| Actions | `Button`, `IconButton` |
| Forms | `TextField`, `TextArea`, `Select`, `Checkbox`, `Switch` |
| Typography & data | `Link` (inline underline, external hint), `Badge`, `Kbd`, `Table` (`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) |
| Feedback & disclosure | `Alert`, `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `Separator`, `Skeleton`, `Accordion` (`AccordionItem`, `AccordionHeader`, `AccordionTrigger`, `AccordionPanel`) |
| Navigation & overlays | `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`), `Dialog` (`DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose`), `Popover` (`PopoverTrigger`, `PopoverContent`, `PopoverTitle`, `PopoverDescription`, `PopoverClose`), `Menu` (`MenuTrigger`, `MenuContent`, `MenuItem`, `MenuSeparator`), `Tooltip` (`TooltipProvider`) |

Every component page in the docs includes a live demo, states, props, accessibility & keyboard notes, and Do / Don't.

## Documentation

```bash
pnpm dev          # http://localhost:4173
```

Hash routes: `#/overview`, `#/foundations/{colors,typography,motion,tokens}`, `#/components/{button,icon-button,link,text-field,text-area,select,checkbox,switch,badge,kbd,table,alert,card,separator,skeleton,popover,menu,accordion,tabs,dialog,tooltip}`.

- The mode switch only toggles `data-mode` and persists to `localStorage`; the initial mode follows `prefers-color-scheme`.
- The tokens page filters the full manifest and resolves semantic colors for the current mode; the colors page computes contrast ratios live.
- On screens ≤ 960px the sidebar becomes a drawer (Escape or backdrop closes it).

## Scripts

| Command | Description |
| --- | --- |
| `pnpm build:tokens` | Generate CSS / TS / RN / manifest from the DTCG source |
| `pnpm check:contrast` | WCAG 2.2 contrast gate (128 pairs) |
| `pnpm test` | Unit tests: tokens 6, icons 5, react 83, native 4 (98 total) |
| `pnpm build` | Build tokens → icons → react → native → docs |
| `pnpm test:e2e` | Build, then run the 96 docs Playwright tests |
| `pnpm dev` | Start the docs dev server on port 4173 |
| `pnpm changeset` | Record a change (the four publishable packages form a fixed group) |

Playwright uses the locally installed Google Chrome by default (`channel: "chrome"`), so no browser download is required. To use Playwright's bundled Chromium, run `pnpm exec playwright install chromium` in `apps/docs` and set `PW_CHANNEL=chromium`.

## Quality (v0.1, verified)

| Gate | Result |
| --- | --- |
| Token tests (`packages/tokens`) | 6 / 6 — DTCG structure, alias resolution, Light/Dark semantics, contrast, sharp geometry (0 radius, no shadows, flat raised surface), display/focus/layer tokens, RN parity |
| Contrast gate | 128 / 128 pairs pass (text ≥ 4.5:1, non-text and focus ring ≥ 3:1) |
| Icon tests | 5 / 5 — 24px grid, `currentColor`, decorative default, `aria-label`, `VisibleMark` layered-V geometry (2:1, four bands, 2× width from `size`) |
| React tests | 83 / 83 across 13 files — behavior, keyboard, ARIA wiring, focus trap, portal mode inheritance, Link/Kbd/Separator/Skeleton, Popover/Menu/Accordion/Table, token-only CSS |
| Native tests | 4 / 4 — manifest parity, numeric scales, inlined build output |
| Docs E2E | 96 / 96 — all 26 routes; 19 interaction / keyboard flows; 57 axe checks (26 routes × Light/Dark plus Dialog, Select, Tooltip, Popover and Menu open states) with 0 critical or serious findings; 28 screenshot baselines including mobile |
| Build | `pnpm build` green: tokens, icons, react (`dist/visible-ui.css` + JS + d.ts), native, docs (route-level code splitting) |

See [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) §4 for raw evidence and known gaps.

## Project structure

```
VisibleUI/
├─ packages/
│  ├─ tokens/          DTCG JSON → CSS / TS / RN / manifest + contrast gate
│  ├─ icons/           curated icons + VisibleMark
│  ├─ react/           Base UI primitives + own sharp CSS
│  └─ native/          generated React Native theme
├─ apps/docs/          Vite + React docs showcase and Playwright tests
├─ docs/               research record, blueprint, README assets
├─ .changeset/         Changesets fixed group for the four packages
└─ CONTRIBUTING.md     workflow, ground rules, baseline updates
```

## Brand mark

<img src="docs/assets/icon.svg" alt="VisibleUI icon" width="56" align="right" />

`VisibleMark` is a **layered V**: four sharp chevron bands stacked from the longest top wing down to a short slanted base stroke. Each valley drifts slightly right as the bands descend, giving the static glyph a quiet forward motion. Pure glyph, no container, single color first (`currentColor`), legible from 16px to large sizes.

Geometry: `viewBox="0 0 48 24"` (2:1). `size` sets the height and the width defaults to twice a numeric `size` (so `<VisibleMark size={24} />` renders 48×24); `width` / `height` can be passed explicitly. The app icon is a square paper seal (`#F7F6F4`, zero radius) with the glyph in ink (`#1A1917`). Exported as `VisibleMark` from `@visible-ui/icons` and used for the docs favicon.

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
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) — v0.1 Forge blueprint, tasks and verification evidence
- [docs/blueprint-v0.2.md](docs/blueprint-v0.2.md) — v0.2 overlay & structure slice (Popover, Menu, Accordion, Table)
- [docs/roadmap.md](docs/roadmap.md) — Shape roadmap blueprint: v0.3 foundation, v0.4 task loop, v0.5 cross-platform/ecosystem
- [docs/research/roadmap-2026-12/REPORT.md](docs/research/roadmap-2026-12/REPORT.md) — 2026-12 roadmap research: white-box contracts, RSC/performance, v0.3–v0.5 route
- [docs/research/roadmap-2026-12/EVIDENCE.md](docs/research/roadmap-2026-12/EVIDENCE.md) — roadmap evidence ledger
- [CONTRIBUTING.md](CONTRIBUTING.md) — local development, component checklist, baseline updates

## License

License pending — see [LICENSE](LICENSE). Until a formal license replaces the placeholder, all rights are reserved.

---

## 简体中文

**一个统一主题（Visible · Light / Dark）的令牌优先跨端设计系统。**

一个主题，两种模式。直角、发丝线、无阴影的平面系统：暖纸与暖黑、克制的灰紫强调、衬线 500 标题、无衬线界面与等宽微标签。

> **状态：** v0.1 · 包尚未发布到 npm · 许可证待定（见 [LICENSE](LICENSE)）。

### 视觉系统 —— Axis × Stoa

- **形状：** 圆角令牌全部为 `0`，面板、按钮、输入框、徽标与浮层一律直角；完全不用阴影，层次只由三层平面底色（`bg.canvas` → `bg.surface` → `bg.raised`）加 1px 边框表达。
- **颜色：** Light 是暖纸（画布 `#F7F6F4`、表面 `#F0EFEC`、浮起 `#FFFFFF`、墨色 `#1A1917`），Dark 是暖黑（画布 `#0E0E0D`、表面 `#151514`、浮起 `#1E1E1C`、墨色 `#EBE8E2`）。唯一强调色是克制的灰紫（`#696179` / `#A99FC0`）；状态色用橄榄、赭石与砖红。
- **字体：** 衬线 500 用于展示与标题，无衬线用于界面与正文，等宽用于代码、数据、徽标与微标签；分区标题采用大写等宽 + 宽字距，对齐 Axis 与 Stoa 的排印纪律。
- **状态：** 激活导航与选中项用 2px 内嵌强调色竖线；标签页用 2px 强调色下划线；提示条用 3px 左侧状态色条；徽标是等宽描边标签。
- **动效：** 换色与边框 140ms、浮层 220ms、大布局 320ms，使用 Axis 的 `ease-edge` 与 Stoa 的 `motion-ease`；减少动效偏好下过渡缩短为 0.01ms。
- **完整令牌：** 197 个令牌叶子覆盖字号（11–48px）、0 圆角尺度、`shadow.none`、焦点几何（`focus.width` / `focus.offset`）与层级顺序（`layer.sticky` / `overlay` / `modal` / `popover` / `tooltip`）；组件 CSS 直接消费令牌，不再散落魔法数字。

### 特性

- **单一令牌源。** `packages/tokens/tokens/visible.tokens.json`（DTCG 2025.10 兼容）生成 CSS 变量、TypeScript、React Native 主题与清单；组件 CSS 不出现裸色值。
- **统一主题 Visible。** 只有 Light / Dark 两种模式，通过 `data-mode` 切换，不设主题预设。
- **可访问的 React 组件。** 焦点、键盘与 ARIA 行为来自 Base UI 原语；标记、令牌、状态与 CSS 完全自有；Portal 弹层自动继承最近祖先的 `data-mode`。
- **跨端主题。** `@visible-ui/native` 由同一令牌源生成 React Native 主题（颜色、间距、圆角 0、字体栈、数值化字重 / 行高 / 时长与缓动元组）。
- **自建文档站。** Vite + React 19 的陈列室，使用 VisibleUI 自身：26 个页面、实时示例、状态矩阵、Props、无障碍与键盘、Do / Don't、搜索、Light / Dark 切换与移动端抽屉。
- **可验证的质量。** 128 组 WCAG 2.2 对比度门禁、98 条单元测试、96 条 Playwright 测试（路由、交互、键盘、axe-core、28 张截图基线）。

### 包结构

| 包 | 路径 | 内容 |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG 源、零依赖构建脚本、对比度门禁；产物 `tokens.css` / `tokens.ts` / `native.ts` / `native.json` / `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | 精选图标（24px 网格）+ `VisibleMark` 叠层 V 品牌标记；已内联、`currentColor`、默认装饰性 |
| `@visible-ui/react` | `packages/react` | 21 个 React 组件、`dist/visible-ui.css`、类型声明 |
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
theme.colors.bgRaised;        // 浮起层表面（平面，配 1px 边框使用）
theme.spacing[4];             // 16（number）
theme.radius.md;              // 0（number）—— 默认直角
theme.typography.family.sans; // string[] 回退栈
theme.motion.duration.base;   // 220（ms）
```

### 组件（v0.1）

| 分组 | 组件 |
| --- | --- |
| 操作 | `Button`、`IconButton` |
| 表单 | `TextField`、`TextArea`、`Select`、`Checkbox`、`Switch` |
| 排印与数据 | `Link`（行内下划线、外链提示）、`Badge`、`Kbd`、`Table`（`TableHeader`、`TableBody`、`TableFooter`、`TableRow`、`TableHead`、`TableCell`、`TableCaption`） |
| 反馈与披露 | `Alert`、`Card`（`CardHeader`、`CardTitle`、`CardDescription`、`CardContent`、`CardFooter`）、`Separator`、`Skeleton`、`Accordion`（`AccordionItem`、`AccordionHeader`、`AccordionTrigger`、`AccordionPanel`） |
| 导航与浮层 | `Tabs`（`TabsList`、`TabsTrigger`、`TabsContent`）、`Dialog`（`DialogTrigger`、`DialogContent`、`DialogHeader`、`DialogTitle`、`DialogDescription`、`DialogBody`、`DialogFooter`、`DialogClose`）、`Popover`（`PopoverTrigger`、`PopoverContent`、`PopoverTitle`、`PopoverDescription`、`PopoverClose`）、`Menu`（`MenuTrigger`、`MenuContent`、`MenuItem`、`MenuSeparator`）、`Tooltip`（`TooltipProvider`） |

每个组件文档页固定包含：实时示例、状态、Props、无障碍与键盘、Do / Don't。

### 文档站

```bash
pnpm dev          # http://localhost:4173
```

Hash 路由：`#/overview`、`#/foundations/{colors,typography,motion,tokens}`、`#/components/{button,icon-button,link,text-field,text-area,select,checkbox,switch,badge,kbd,table,alert,card,separator,skeleton,popover,menu,accordion,tabs,dialog,tooltip}`。

- 模式切换只改 `data-mode` 并持久化到 `localStorage`；初始模式跟随 `prefers-color-scheme`。
- 令牌页可筛选完整清单并按当前模式解析语义色；颜色页实时计算对比度。
- 屏幕 ≤ 960px 时侧栏收为抽屉，支持 Esc 与遮罩关闭。

### 脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm build:tokens` | 由 DTCG JSON 生成 CSS / TS / RN / manifest |
| `pnpm check:contrast` | WCAG 2.2 对比度门禁（128 组） |
| `pnpm test` | 单元测试：tokens 6、icons 5、react 83、native 4（共 98） |
| `pnpm build` | 依次构建 tokens → icons → react → native → docs |
| `pnpm test:e2e` | 构建后运行 96 条 docs Playwright 测试 |
| `pnpm dev` | 启动文档开发服务器（4173） |
| `pnpm changeset` | 记录变更（四个可发布包为固定版本组） |

Playwright 默认使用本机 Google Chrome（`channel: "chrome"`），无需下载浏览器；若已安装 Playwright Chromium，可在 `apps/docs` 下以 `PW_CHANNEL=chromium` 运行。

### 质量验证（v0.1 实测）

| 门禁 | 结果 |
| --- | --- |
| 令牌测试 | 6 / 6 —— DTCG 结构、别名解析、双模式语义、对比度、锐利几何（0 圆角、无阴影、平面浮起层）、显示字号 / 焦点 / 层级令牌、RN 同源 |
| 对比度门禁 | 128 / 128 组通过（文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1） |
| 图标测试 | 5 / 5 —— 24px 网格、`currentColor`、装饰性默认、`aria-label`、`VisibleMark` 叠层 V 几何（2:1、四道翼带、`size` 推导双倍宽度） |
| React 测试 | 83 / 83（13 个文件）—— 行为、键盘、ARIA 关联、焦点陷阱、Portal 模式继承、Link/Kbd/Separator/Skeleton、Popover/Menu/Accordion/Table、CSS 仅引用令牌 |
| Native 测试 | 4 / 4 —— 与 manifest 一致、数值尺度、构建内联 |
| 文档 E2E | 96 / 96 —— 26 个路由全覆盖；19 项交互与键盘流程；57 次 axe（26 路由 × Light/Dark，加 Dialog、Select、Tooltip、Popover、Menu 打开态）0 critical/serious；28 张截图基线（含移动端） |
| 构建 | `pnpm build` 全绿：tokens、icons、react（`dist/visible-ui.css` + JS + d.ts）、native、docs（按页面懒加载） |

更细的证据与已知未验证项见 [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) §4。

### 品牌标记

`VisibleMark` 是一枚**叠层 V**：四道锐利的 V 形翼带自上而下逐层收窄，最长的顶翼托住轮廓，底端以一笔短斜切收束；谷底随层级轻微右移，让静态图形带一点向前的动势。纯字形、无容器、单色先成立（`currentColor`），从 16px 到放大尺寸都清晰。

几何：`viewBox="0 0 48 24"`（2:1）。`size` 为高度，宽度按数字 `size` 的两倍推导（`<VisibleMark size={24} />` 渲染为 48×24），也可显式传 `width` / `height`。应用图标是一枚无圆角的纸面方印（`#F7F6F4` 底、`#1A1917` 墨色字形）。由 `@visible-ui/icons` 导出 `VisibleMark`，同时用于文档站 favicon。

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
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) —— v0.1 Forge 蓝本、任务与验证证据
- [docs/blueprint-v0.2.md](docs/blueprint-v0.2.md) —— v0.2 浮层与结构切片（Popover、Menu、Accordion、Table）
- [docs/roadmap.md](docs/roadmap.md) —— Shape 路线 Blueprint：v0.3 基础契约、v0.4 任务闭环、v0.5 跨端与生态
- [docs/research/roadmap-2026-12/REPORT.md](docs/research/roadmap-2026-12/REPORT.md) —— 2026-12 路线调研：白盒契约、RSC/性能、v0.3–v0.5 主线
- [docs/research/roadmap-2026-12/EVIDENCE.md](docs/research/roadmap-2026-12/EVIDENCE.md) —— 路线调研证据账本
- [CONTRIBUTING.md](CONTRIBUTING.md) —— 本地开发、组件新增流程与截图基线更新
