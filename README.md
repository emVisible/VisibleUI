# VisibleUI

**A token-first cross-platform design system with one unified theme — Visible (Light / Dark).**

English · [简体中文](#简体中文)

| Light | Dark |
| --- | --- |
| ![VisibleUI docs in Light mode](docs/assets/overview-light.png) | ![VisibleUI docs in Dark mode](docs/assets/overview-dark.png) |

One source of truth for design tokens, 30 accessible React 19 components, a generated React Native theme, and a documentation site built with VisibleUI itself.
Visual style: square corners, 1px hairline borders, flat surfaces without shadows, warm paper and warm black, a muted slate-violet accent, serif 500 display, sans UI, mono micro labels.

> **Status:** v0.5 · AI-readable docs (`llms.txt` + per-page Markdown) generated from the docs single source and gated for stale/link checks; v0.4 task-loop components/patterns, RSC boundaries and performance gates remain; RN slice, eject/registry and MCP/Skills are deferred with ADR triggers in [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md); package versions remain 0.1.0 and are not yet published to npm · license is pending (see [LICENSE](LICENSE)).

## Visual system

- **Shape:** radius tokens are `0` — every panel, button, input, badge and overlay is square. No shadows at all; elevation is expressed with three flat surface steps (`bg.canvas` → `bg.surface` → `bg.raised`) plus a 1px border.
- **Color:** warm paper in Light (`#F7F6F4` canvas, `#F0EFEC` surface, `#FFFFFF` raised, ink `#1A1917`) and warm black in Dark (`#0E0E0D` canvas, `#151514` surface, `#1E1E1C` raised, ink `#EBE8E2`). One muted slate-violet accent (`#696179` / `#A99FC0`) carries action and selection; olive, ochre and brick carry status.
- **Type:** serif 500 for display and headings, sans for UI and body, mono for code, data, badges and micro labels. Section labels are uppercase mono with wide tracking.
- **States:** active navigation and selected options use a 2px inset accent bar; tabs use a 2px accent underline; alerts use a 3px left tone rule; badges are outlined mono tags.
- **Motion:** 140ms for color and borders, 220ms for overlays, 320ms for large layout moves, using three easing tokens (`ease.out`, `ease.standard`, `ease.inOut`). Reduced motion collapses transitions to 0.01ms.
- **Complete tokens:** 197 leaves cover type (11–48px), the 0-radius scale, `shadow.none`, focus geometry (`focus.width` / `focus.offset`) and layer order (`layer.sticky` / `overlay` / `modal` / `popover` / `tooltip`). Component CSS consumes them instead of magic numbers.

## Highlights

- **One token source.** `packages/tokens/tokens/visible.tokens.json` (DTCG 2025.10 compatible) generates CSS variables, TypeScript, a React Native theme and a manifest. Component CSS never contains raw color literals.
- **One theme, two modes.** `Visible` is the only theme; Light and Dark are selected with `data-mode="light" | "dark"` and `color-scheme` follows. No theme presets or skins.
- **Accessible React components.** Behavior (focus management, keyboard interaction, ARIA) comes from Base UI primitives; markup, tokens, states and CSS are VisibleUI's own. Portaled layers inherit the nearest ancestor `data-mode`. White-box slots, `data-*` states and prop/ref/render merge rules are a documented contract ([docs/architecture.md](docs/architecture.md)).
- **RSC-ready and tree-shakable by default.** All 30 components ship subpath exports (`@visible-ui/react/button`, `/field`, `/combobox`, `/toast`, `/drawer`, `/data-table`…), modules keep `"use client"` boundaries for Next App Router, and the root import stays compatible. Styles are one explicit `@visible-ui/react/styles.css` import — no Tailwind or PostCSS config, no runtime CSS-in-JS.
- **Performance gates in CI.** Package budgets: JS ≤ 88 kB min / 20 kB gzip, CSS ≤ 75 kB min / 10 kB gzip. A Button-only consumer build is checked for unused component leakage, while the Vite and Next fixtures consume built package artifacts and assert new subpath markers.
- **Task-loop forms & feedback.** `Field`/`Fieldset`, `NumberField` (steps, min/max, formatting, disabled/read-only), `Combobox` (single/multiple, async search, loading/error, chips), `ToastProvider`/`useToast` (queue, live region, undo action, promise), `Drawer` (four placements, bottom Sheet, focus trap/scroll lock) and `DataTable` (search, filters, sorting, pagination, selection, density, empty/loading/error) — all without a form-state or JS animation library.
- **Layout & navigation primitives.** `ScrollArea` keeps native wheel/touch/keyboard scrolling in an inner viewport and draws a token-styled 4px hairline scrollbar (vertical, horizontal or both; `scrollbar="hidden"` hides the rail while native scrolling stays available; drag, rail click, `--vis-scroll-area-*` variables); `NavList` renders indexed, grouped navigation with mono labels, trailing hairlines, 1/2-column grids, current-page accent rules and an optional meta slot. The docs shell uses both for its sidebar and main scroller.
- **CodeBlock with syntax highlighting.** `CodeBlock` tokenizes TSX/TS, CSS, bash, JSON and HTML (auto-detected or explicit), renders an accessible focusable pre with token colors, and ships a copy button with visible Copied/Failed feedback, a polite live region and `codeCopy` / `codeCopied` / `codeCopyFailed` provider messages; `onCopy` receives the raw source.
- **Patterns as first-class docs.** Four task-level patterns run real interactions: Settings task page, Form errors & submission (RHF/TanStack/RSC action), Confirm & undo (alertdialog + toast action), and Table toolbar/filter (`DataTable`). `VisibleUIProvider` overrides built-in copy for Alert/Dialog/Drawer/Link/NumberField/Combobox/Toast while local props still win.
- **Cross-platform theme.** `@visible-ui/native` ships the same semantic colors, spacing, radii (0), typography and motion as React Native-ready values.
- **Self-built docs.** A Vite + React 19 documentation site built with VisibleUI itself: 39 pages, live playgrounds, state matrices, props, accessibility notes, Do / Don't, search, Light/Dark switching, mobile drawer. Docs also publish static `llms.txt` + per-page Markdown under `/llms/<slug>.md` for agent retrieval.
- **AI-readable by default (v0.5).** `pnpm docs:generate` builds 39 Markdown pages + `llms.txt` from the docs single source; `pnpm docs:check` fails on stale/missing/extra files or dead internal links (116 links validated) and runs inside `pnpm check`. No MCP server or Agent Skills are built until a real call pattern is observed.
- **Verifiable quality.** 128-pair WCAG 2.2 contrast gate, 143 unit tests, 144 Playwright tests (routing, interaction, keyboard, scrollbars, code blocks, axe-core, 47 visual baselines), docs llms stale/link gate.

## Packages

| Package | Path | Contents |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG source, zero-dependency build script, contrast gate; outputs `tokens.css`, `tokens.ts`, `native.ts`, `native.json`, `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | Curated icons on a 24px grid + the `VisibleMark` glyph; bundled, `currentColor`, decorative by default |
| `@visible-ui/react` | `packages/react` | 30 React components, root + per-component subpath exports (`dist/components/*` with `"use client"`), `dist/visible-ui.css`, type declarations |
| `@visible-ui/native` | `packages/native` | React Native theme generated from the same token source (theme only in v0.1) |
| `@visible-ui/docs` (private) | `apps/docs` | Documentation site, generated `/llms.txt` + `/llms/**/*.md` agent docs, Playwright / axe / visual tests |

## Quick start

Requirements: Node >= 22, pnpm 11.

```bash
pnpm install
pnpm build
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
    <VisibleUIProvider
      messages={{
        alertDismiss: "关闭",
        comboboxToggle: "展开选项",
        toastRegion: "通知",
        toastDismiss: "关闭通知",
      }}
    >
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

## Components

| Group | Components |
| --- | --- |
| Actions | `Button`, `IconButton` |
| Forms | `TextField`, `TextArea`, `Select`, `Combobox`, `NumberField`, `Checkbox`, `Switch` |
| Form foundation | `Field` (`FieldLabel`, `FieldControl`, `FieldDescription`, `FieldError`), `Fieldset` (`FieldsetLegend`) |
| Typography & data | `Link` (inline underline, external hint), `Badge`, `CodeBlock`, `Kbd`, `Table` (`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) |
| Feedback & disclosure | `Alert`, `Toast` (`ToastProvider`, `useToast`, `ToastTitle`, `ToastDescription`, `ToastAction`, `ToastClose`), `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `Separator`, `Skeleton`, `ScrollArea`, `Accordion` (`AccordionItem`, `AccordionHeader`, `AccordionTrigger`, `AccordionPanel`) |
| Navigation & overlays | `NavList` (`NavListGroup`, `NavListLink`), `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`), `Dialog` (`DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose`), `Drawer` (`DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`, `DrawerClose`), `Popover` (`PopoverTrigger`, `PopoverContent`, `PopoverTitle`, `PopoverDescription`, `PopoverClose`), `Menu` (`MenuTrigger`, `MenuContent`, `MenuItem`, `MenuSeparator`), `Tooltip` (`TooltipProvider`) |
| Data composition | `DataTable` (composed on `Table` + `TextField` + `Select` + `Checkbox` + `Button` + `Skeleton`) |

Every component page in the docs includes a live demo, states, props, accessibility & keyboard notes, and Do / Don't.

## Documentation

```bash
pnpm dev          # http://localhost:4173
```

Hash routes: `#/overview`, `#/start/{quick-start,components}`, `#/foundations/{colors,typography,motion,tokens,contracts}`, `#/components/{button,field,combobox,number-field,icon-button,link,text-field,text-area,select,checkbox,switch,badge,code-block,kbd,table,data-table,alert,toast,card,separator,skeleton,scroll-area,nav-list,popover,menu,accordion,tabs,dialog,drawer,tooltip}`, and one tabbed patterns page `#/patterns`.

- The mode switch only toggles `data-mode` and persists to `localStorage`; the initial mode follows `prefers-color-scheme`.
- The tokens page filters the full manifest and resolves semantic colors for the current mode; the colors page computes contrast ratios live.
- On screens ≤ 960px the sidebar becomes a drawer (Escape or backdrop closes it).
- **AI-readable docs:** after `pnpm build`, `pnpm docs:generate` writes `apps/docs/public/llms.txt` and `apps/docs/public/llms/<slug>.md` (39 pages). `pnpm docs:check` verifies generated files are current and internal links resolve; do not hand-edit generated files. No MCP/Skills yet.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm build:tokens` | Generate CSS / TS / RN / manifest from the DTCG source |
| `pnpm check:contrast` | WCAG 2.2 contrast gate (128 pairs) |
| `pnpm test` | Unit tests: tokens 6, icons 5, react 128, native 4 (143 total) |
| `pnpm build` | Build tokens → icons → react → native → RSC/consumer fixtures → docs |
| `pnpm check:size` | Package size budgets, Button-only tree-shaking, RSC boundary and prerender checks |
| `pnpm check` | Full gate: tests, contrast, build, size checks, docs llms check and docs E2E |
| `pnpm docs:generate` | Regenerate `llms.txt` + 39 Markdown docs from the built docs app |
| `pnpm docs:check` | Verify generated docs are not stale and all internal links resolve |
| `pnpm test:e2e` | Build, then run the 144 docs Playwright tests |
| `pnpm dev` | Start the docs dev server on port 4173 |
| `pnpm changeset` | Record a change (the four publishable packages form a fixed group) |

Playwright uses the locally installed Google Chrome by default (`channel: "chrome"`), so no browser download is required. To use Playwright's bundled Chromium, run `pnpm exec playwright install chromium` in `apps/docs` and set `PW_CHANNEL=chromium`.

## Quality (v0.5, verified)

| Gate | Result |
| --- | --- |
| Token tests (`packages/tokens`) | 6 / 6 — DTCG structure, alias resolution, Light/Dark semantics, contrast, sharp geometry (0 radius, no shadows, flat raised surface), display/focus/layer tokens, RN parity |
| Contrast gate | 128 / 128 pairs pass (text ≥ 4.5:1, non-text and focus ring ≥ 3:1) |
| Icon tests | 5 / 5 — 24px grid, `currentColor`, decorative default, `aria-label`, `VisibleMark` geometry (2:1, 2× width from `size`) |
| React tests | 118 / 118 across 22 files — behavior, white-box contract, i18n copy provider, Field/Fieldset, NumberField, Combobox (async/multiple/keyboard), Toast (live region/undo/promise), Drawer/Sheet, DataTable, React Hook Form + TanStack Form integration, focus trap, portal mode inheritance, CSS layers/component variables and token-only CSS |
| Native tests | 4 / 4 — manifest parity, numeric scales, inlined build output |
| Docs E2E | 144 / 144 — all 39 routes; interaction, keyboard, scrollbar and code-copy flows; 87 axe checks (39 routes × Light/Dark plus 9 open-overlay checks incl. Combobox, Drawer and Toast) with 0 critical or serious findings; 47 screenshot baselines including mobile |
| Size, RSC & consumer | JS 81.81 kB raw / 18.95 kB gzip ≤ 88 / 20; CSS 65.86 kB raw / 8.62 kB gzip ≤ 75 / 10; 30 component modules keep `"use client"`; Button-only Vite build 237.65 kB JS / 66.09 kB CSS with 0 unused markers; consumer main fixture 523.93 kB JS / 66.09 kB CSS exercising Field/Combobox/NumberField/Toast/Drawer/DataTable/NavList/ScrollArea/CodeBlock; Next App Router build and prerender markers pass |
| AI-readable docs | 39 Markdown pages + `llms.txt` generated from docs single source; `pnpm docs:check` PASS (stale/extra/missing files 0; **116 internal links valid**); 3 local agent retrieval queries answered from generated files only |
| Build | `pnpm build` green: tokens, icons, react (multi-entry `dist` + CSS + d.ts), native, RSC/consumer fixtures, docs (route-level code splitting; `/llms.txt` + `/llms/**` copied to dist) |

See [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4 for v0.5 verification evidence and known gaps (v0.4 evidence in [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4; v0.3 in [docs/roadmap.md](docs/roadmap.md) §9).

## Project structure

```
VisibleUI/
├─ packages/
│  ├─ tokens/          DTCG JSON → CSS / TS / RN / manifest + contrast gate
│  ├─ icons/           curated icons + VisibleMark
│  ├─ react/           Base UI primitives + own sharp CSS
│  └─ native/          generated React Native theme
├─ apps/docs/          Vite + React docs site and Playwright tests
├─ docs/               research record, blueprint, README assets
├─ .changeset/         Changesets fixed group for the four packages
└─ CONTRIBUTING.md     workflow, ground rules, baseline updates
```

## Boundaries and not yet verified

- v0.5 boundary: **deferred by ADR (not implemented)** — RN component slice (`@visible-ui/native` stays theme-only; only one real Expo/RN app exists and it does not import VisibleUI), universal runtime/Tailwind/NativeWind, eject/registry/CLI, MCP server and Agent Skills. Re-evaluation triggers live in [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md). Still out of scope: DatePicker/Calendar, OTP/Password, Command Palette, DataGrid virtualization/column resizing, theme presets, self-owned form-state library; form state stays in React Hook Form / TanStack Form / app code.
- v0.5 AI docs generation and `docs:check` need the built docs `dist` plus local Chrome (same as existing E2E); external `http(s)` links are not fetched, only internal links are validated. Real external agent telemetry does not exist; local 3-query retrieval acceptance is recorded in [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4.2.
- `pnpm check` ran on macOS with Node 24 / pnpm 11 and Chrome 159. Safari pointer interaction, Firefox pointer interaction (DOM-click smoke only) and real screen readers (VoiceOver/NVDA/JAWS/TalkBack) are not yet verified as automated gates; v0.4 manual checklist and smoke record are in [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4.
- The React Native theme is verified as data, types and build output only; it has not been rendered on an Expo / RN device yet.
- Visual baselines were captured on macOS + Chrome 159. Regenerate them on other platforms as described in [CONTRIBUTING.md](CONTRIBUTING.md).
- Packages remain at 0.1.0 and are not published to npm. The license is not decided; `LICENSE` is a placeholder.

## Research and blueprint

- [docs/research/REPORT.md](docs/research/REPORT.md) — decision report and recommended architecture (unified theme §6.3, v0.1 scope §6.8)
- [docs/research/EVIDENCE.md](docs/research/EVIDENCE.md) — evidence ledger
- [docs/research/PLAN-TODO.md](docs/research/PLAN-TODO.md) — research plan and decision cards
- [docs/architecture.md](docs/architecture.md) — white-box component contract, CSS layers/component variables, i18n and Field boundaries
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) — v0.1 Forge blueprint, tasks and verification evidence
- [docs/blueprint-v0.2.md](docs/blueprint-v0.2.md) — v0.2 overlay & structure slice (Popover, Menu, Accordion, Table)
- [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) — v0.4 task-loop blueprint, pilot page, conditional-control decisions and verification evidence
- [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md) — v0.5 gate decision: RN slice/distribution deferred, AI-readable docs implemented
- [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) — v0.5 Forge blueprint, generation rules and retrieval/verification evidence
- [CHANGELOG.md](CHANGELOG.md) — milestone history, migrations and rollback notes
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

> **状态：** v0.5 · 从 docs 单一源生成 AI 可读文档（`llms.txt` + 每页 Markdown）并接入 stale/站内链接门禁；v0.4 任务闭环组件与模式、RSC 边界与性能门禁保持；RN 切片、eject/registry 与 MCP/Skills 按 [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md) 延后并记录重评触发条件；包版本仍为 0.1.0、尚未发布到 npm · 许可证待定（见 [LICENSE](LICENSE)）。

### 视觉系统

- **形状：** 圆角令牌全部为 `0`，面板、按钮、输入框、徽标与浮层一律直角；完全不用阴影，层次只由三层平面底色（`bg.canvas` → `bg.surface` → `bg.raised`）加 1px 边框表达。
- **颜色：** Light 是暖纸（画布 `#F7F6F4`、表面 `#F0EFEC`、浮起 `#FFFFFF`、墨色 `#1A1917`），Dark 是暖黑（画布 `#0E0E0D`、表面 `#151514`、浮起 `#1E1E1C`、墨色 `#EBE8E2`）。唯一强调色是克制的灰紫（`#696179` / `#A99FC0`）；状态色用橄榄、赭石与砖红。
- **字体：** 衬线 500 用于展示与标题，无衬线用于界面与正文，等宽用于代码、数据、徽标与微标签；分区标题采用大写等宽 + 宽字距。
- **状态：** 激活导航与选中项用 2px 内嵌强调色竖线；标签页用 2px 强调色下划线；提示条用 3px 左侧状态色条；徽标是等宽描边标签。
- **动效：** 换色与边框 140ms、浮层 220ms、大布局 320ms，由三条缓动令牌（`ease.out`、`ease.standard`、`ease.inOut`）控制；减少动效偏好下过渡缩短为 0.01ms。
- **完整令牌：** 197 个令牌叶子覆盖字号（11–48px）、0 圆角尺度、`shadow.none`、焦点几何（`focus.width` / `focus.offset`）与层级顺序（`layer.sticky` / `overlay` / `modal` / `popover` / `tooltip`）；组件 CSS 直接消费令牌，不再散落魔法数字。

### 特性

- **单一令牌源。** `packages/tokens/tokens/visible.tokens.json`（DTCG 2025.10 兼容）生成 CSS 变量、TypeScript、React Native 主题与清单；组件 CSS 不出现裸色值。
- **统一主题 Visible。** 只有 Light / Dark 两种模式，通过 `data-mode` 切换，不设主题预设。
- **可访问的 React 组件。** 焦点、键盘与 ARIA 行为来自 Base UI 原语；标记、令牌、状态与 CSS 完全自有；Portal 弹层自动继承最近祖先的 `data-mode`。白盒槽位、`data-*` 状态与 props/ref/render 合并规则写入 [docs/architecture.md](docs/architecture.md) 契约。
- **默认支持 RSC 与按需裁剪。** 全部 30 个组件提供子路径导出（`@visible-ui/react/button`、`/field`、`/combobox`、`/toast`、`/drawer`、`/data-table`…），模块保留 `"use client"` 边界供 Next App Router 使用，根入口保持兼容。样式只需显式 `import "@visible-ui/react/styles.css"`，无需 Tailwind/PostCSS 配置，也没有运行时 CSS-in-JS。
- **CI 性能门禁。** 整包预算：JS ≤ 88 kB min / 20 kB gzip，CSS ≤ 75 kB min / 10 kB gzip；只导入 Button 的消费构建检查未使用组件泄漏，Vite 与 Next 夹具直接消费打包产物并断言新子路径标记。
- **任务闭环表单与反馈。** `Field`/`Fieldset`、`NumberField`（步进/范围/格式化/禁用/只读）、`Combobox`（单选/多选、异步搜索、loading/错误、标签）、`ToastProvider`/`useToast`（队列、live region、撤销 action、promise）、`Drawer`（四方向、底部 Sheet、焦点陷阱/滚动锁）与 `DataTable`（搜索、筛选、排序、分页、选择、密度、空/载/错状态）——不依赖表单状态库或 JS 动画库。
- **布局与导航原语。** `ScrollArea` 在内部 viewport 保留原生滚轮、触摸与键盘滚动，由组件绘制 4px 直角发丝滑块（纵向、横向或双向；`scrollbar="hidden"` 隐藏轨道且保留原生滚动；支持拖动、点击轨道定位与 `--vis-scroll-area-*` 变量）；`NavList` 提供编号分组导航：等宽组标题与引导线、1 / 2 列索引网格、当前页强调条与可选 `meta` 位。文档站自身的侧栏与主滚动区域都由这两个组件构建。
- **带语法高亮的 CodeBlock。** `CodeBlock` 内置 TSX/TS、CSS、bash、JSON 与 HTML 的词法着色（自动识别或显式指定），输出可聚焦的 pre，并提供复制按钮、可见的已复制/失败反馈、polite live region 与 `codeCopy` / `codeCopied` / `codeCopyFailed` 文案键；`onCopy` 收到原始源码。
- **模式（Pattern）文档。** 4 个任务级模式带真实交互：设置页任务页、表单错误与提交（RHF/TanStack/RSC action）、确认与撤销（alertdialog + Toast action）、表格工具栏与筛选（`DataTable`）。`VisibleUIProvider` 可集中覆写 Alert/Dialog/Drawer/Link/NumberField/Combobox/Toast 内置文案，组件局部 props 始终优先。
- **跨端主题。** `@visible-ui/native` 由同一令牌源生成 React Native 主题（颜色、间距、圆角 0、字体栈、数值化字重 / 行高 / 时长与缓动元组）。
- **自建文档站。** Vite + React 19 文档站，使用 VisibleUI 自身：39 个页面、实时示例、状态矩阵、Props、无障碍与键盘、Do / Don't、搜索、Light / Dark 切换与移动端抽屉。文档同时发布静态 `llms.txt` 与每页 Markdown（`/llms/<slug>.md`）供 agent 检索。
- **默认 AI 可读（v0.5）。** `pnpm docs:generate` 从 docs 单一源生成 39 页 Markdown + `llms.txt`；`pnpm docs:check` 校验生成物过期/缺失/多余与站内死链（已校验 116 条站内链接），并接入 `pnpm check`。MCP/Agent Skills 在出现真实调用需求前不做。
- **可验证的质量。** 128 组 WCAG 2.2 对比度门禁、143 条单元测试、144 条 Playwright 测试（路由、交互、键盘、滚动条、代码复制、axe-core、47 张截图基线）、docs llms stale/链接门禁。

### 包结构

| 包 | 路径 | 内容 |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG 源、零依赖构建脚本、对比度门禁；产物 `tokens.css` / `tokens.ts` / `native.ts` / `native.json` / `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | 精选图标（24px 网格）+ `VisibleMark` 标志；已内联、`currentColor`、默认装饰性 |
| `@visible-ui/react` | `packages/react` | 30 个 React 组件、根入口 + 按组件子路径导出（`dist/components/*`，保留 `"use client"`）、`dist/visible-ui.css`、类型声明 |
| `@visible-ui/native` | `packages/native` | 同一令牌源生成的 React Native 主题（v0.1 仅主题） |
| `@visible-ui/docs`（私有） | `apps/docs` | 文档站、生成的 `/llms.txt` + `/llms/**/*.md` agent 文档、Playwright / axe / 截图测试 |

### 快速开始

要求：Node ≥ 22、pnpm 11。

```bash
pnpm install
pnpm build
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
    <VisibleUIProvider
      messages={{
        alertDismiss: "关闭",
        comboboxToggle: "展开选项",
        toastRegion: "通知",
        toastDismiss: "关闭通知",
      }}
    >
      <ToastProvider>
        <div data-mode="dark">
          <Field name="workspace">
            <FieldLabel required>工作区名称</FieldLabel>
            <FieldControl placeholder="例如：Ametrine" required />
            <FieldError match={false}>工作区名称为必填项。</FieldError>
          </Field>
          <Button loading>保存更改</Button>
        </div>
      </ToastProvider>
    </VisibleUIProvider>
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

### 组件

| 分组 | 组件 |
| --- | --- |
| 操作 | `Button`、`IconButton` |
| 表单 | `TextField`、`TextArea`、`Select`、`Combobox`、`NumberField`、`Checkbox`、`Switch` |
| 表单底座 | `Field`（`FieldLabel`、`FieldControl`、`FieldDescription`、`FieldError`）、`Fieldset`（`FieldsetLegend`） |
| 排印与数据 | `Link`（行内下划线、外链提示）、`Badge`、`CodeBlock`、`Kbd`、`Table`（`TableHeader`、`TableBody`、`TableFooter`、`TableRow`、`TableHead`、`TableCell`、`TableCaption`） |
| 反馈与披露 | `Alert`、`Toast`（`ToastProvider`、`useToast`、`ToastTitle`、`ToastDescription`、`ToastAction`、`ToastClose`）、`Card`（`CardHeader`、`CardTitle`、`CardDescription`、`CardContent`、`CardFooter`）、`Separator`、`Skeleton`、`ScrollArea`、`Accordion`（`AccordionItem`、`AccordionHeader`、`AccordionTrigger`、`AccordionPanel`） |
| 导航与浮层 | `NavList`（`NavListGroup`、`NavListLink`）、`Tabs`（`TabsList`、`TabsTrigger`、`TabsContent`）、`Dialog`（`DialogTrigger`、`DialogContent`、`DialogHeader`、`DialogTitle`、`DialogDescription`、`DialogBody`、`DialogFooter`、`DialogClose`）、`Drawer`（`DrawerTrigger`、`DrawerContent`、`DrawerHeader`、`DrawerTitle`、`DrawerDescription`、`DrawerBody`、`DrawerFooter`、`DrawerClose`）、`Popover`（`PopoverTrigger`、`PopoverContent`、`PopoverTitle`、`PopoverDescription`、`PopoverClose`）、`Menu`（`MenuTrigger`、`MenuContent`、`MenuItem`、`MenuSeparator`）、`Tooltip`（`TooltipProvider`） |
| 数据组合 | `DataTable`（组合 `Table` + `TextField` + `Select` + `Checkbox` + `Button` + `Skeleton`） |

每个组件文档页固定包含：实时示例、状态、Props、无障碍与键盘、Do / Don't。

### 文档站

```bash
pnpm dev          # http://localhost:4173
```

Hash 路由：`#/overview`、`#/start/{quick-start,components}`、`#/foundations/{colors,typography,motion,tokens,contracts}`、`#/components/{button,field,combobox,number-field,icon-button,link,text-field,text-area,select,checkbox,switch,badge,code-block,kbd,table,data-table,alert,toast,card,separator,skeleton,scroll-area,nav-list,popover,menu,accordion,tabs,dialog,drawer,tooltip}`，以及用 Tabs 切换四类任务的单一模式页 `#/patterns`。

- 模式切换只改 `data-mode` 并持久化到 `localStorage`；初始模式跟随 `prefers-color-scheme`。
- 令牌页可筛选完整清单并按当前模式解析语义色；颜色页实时计算对比度。
- 屏幕 ≤ 960px 时侧栏收为抽屉，支持 Esc 与遮罩关闭。
- **AI 可读文档：** 先 `pnpm build`，再 `pnpm docs:generate` 写入 `apps/docs/public/llms.txt` 与 `apps/docs/public/llms/<slug>.md`（39 页）；`pnpm docs:check` 校验生成物与链接；不要手改生成物。暂不做 MCP/Skills。

### 脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm build:tokens` | 由 DTCG JSON 生成 CSS / TS / RN / manifest |
| `pnpm check:contrast` | WCAG 2.2 对比度门禁（128 组） |
| `pnpm test` | 单元测试：tokens 6、icons 5、react 128、native 4（共 143） |
| `pnpm build` | 依次构建 tokens → icons → react → native → RSC/消费夹具 → docs |
| `pnpm check:size` | 整包体积门禁、Button-only 裁剪、RSC 边界与预渲染检查 |
| `pnpm check` | 总门禁：单测、对比度、构建、体积检查、docs llms 检查与 docs E2E |
| `pnpm docs:generate` | 从已构建 docs 重新生成 `llms.txt` + 39 页 Markdown |
| `pnpm docs:check` | 校验生成文档不过期、无死链 |
| `pnpm test:e2e` | 构建后运行 144 条 docs Playwright 测试 |
| `pnpm dev` | 启动文档开发服务器（4173） |
| `pnpm changeset` | 记录变更（四个可发布包为固定版本组） |

Playwright 默认使用本机 Google Chrome（`channel: "chrome"`），无需下载浏览器；若已安装 Playwright Chromium，可在 `apps/docs` 下以 `PW_CHANNEL=chromium` 运行。

### 质量验证（v0.5 实测）

| 门禁 | 结果 |
| --- | --- |
| 令牌测试 | 6 / 6 —— DTCG 结构、别名解析、双模式语义、对比度、锐利几何（0 圆角、无阴影、平面浮起层）、显示字号 / 焦点 / 层级令牌、RN 同源 |
| 对比度门禁 | 128 / 128 组通过（文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1） |
| 图标测试 | 5 / 5 —— 24px 网格、`currentColor`、装饰性默认、`aria-label`、`VisibleMark` 几何（2:1、`size` 推导双倍宽度） |
| React 测试 | 118 / 118（22 个文件）—— 行为、白盒契约、i18n 文案 Provider、Field/Fieldset、NumberField、Combobox（异步/多选/键盘）、Toast（live region/撤销/promise）、Drawer/Sheet、DataTable、React Hook Form + TanStack Form 集成、焦点陷阱、Portal 模式继承、CSS 级联层/组件变量、CSS 仅引用令牌 |
| Native 测试 | 4 / 4 —— 与 manifest 一致、数值尺度、构建内联 |
| 文档 E2E | 144 / 144 —— 39 个路由全覆盖；交互、键盘、滚动条与代码复制流程；87 次 axe（39 路由 × Light/Dark，加 9 个打开态检查，含 Combobox、Drawer、Toast）0 critical/serious；47 张截图基线（含移动端） |
| 体积、RSC 与消费夹具 | JS 81.81 kB 原始 / 18.95 kB gzip ≤ 88 / 20；CSS 65.86 kB 原始 / 8.62 kB gzip ≤ 75 / 10；30 个组件模块保留 `"use client"`；Button-only Vite 构建 237.65 kB JS / 66.09 kB CSS、未使用标记 0；消费主夹具 523.93 kB JS / 66.09 kB CSS，覆盖 Field/Combobox/NumberField/Toast/Drawer/DataTable/NavList/ScrollArea/CodeBlock；Next App Router 构建与预渲染标记通过 |
| AI 可读文档 | 从 docs 单一源生成 39 页 Markdown + `llms.txt`；`pnpm docs:check` PASS（stale/多余/缺失 0；**116 条站内链接有效**）；3 个本地 agent 检索问题仅凭生成文件答对并与实际 API 一致 |
| 构建 | `pnpm build` 全绿：tokens、icons、react（多入口 `dist` + CSS + d.ts）、native、RSC/消费夹具、docs（按页面懒加载；`/llms.txt` + `/llms/**` 复制进 dist） |

更细的证据与已知未验证项见 [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4（v0.4 证据见 [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4；v0.3 见 [docs/roadmap.md](docs/roadmap.md) §9）。

### 边界与未验证项

- v0.5 边界：**按 ADR 延后（未实现）**——RN 组件切片（`@visible-ui/native` 仍仅主题数据；当前仅一个 Expo/RN 应用且未引用 VisibleUI）、universal runtime/Tailwind/NativeWind、eject/registry/CLI、MCP server 与 Agent Skills；重评触发条件见 [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md)。仍不做：DatePicker/Calendar、OTP/Password、Command Palette、DataGrid 虚拟滚动/列宽拖拽、多主题预设、自建表单状态库；表单状态仍由 React Hook Form / TanStack Form / 应用管理。
- v0.5 文档生成与 `docs:check` 需要已构建的 docs `dist` 与本机 Chrome（与现有 E2E 相同）；外部 `http(s)` 链接不做网络抓取，只校验站内链接；无真实外部 agent 遥测，仅记录 [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4.2 的本地 3 问检索验收。
- `pnpm check` 在本机 macOS（Node 24 / pnpm 11）与 Chrome 159 上运行；Safari/Firefox 真实指针交互（仅 DOM-click smoke）与真实读屏（VoiceOver/NVDA/JAWS/TalkBack）未作为自动门禁；v0.4 人工清单与 smoke 记录见 [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4。
- Native 仅验证主题数据、类型与构建产物，尚未在 Expo / RN 真机或模拟器上渲染。
- 截图基线在本机 macOS + Chrome 159 上生成；其他系统需按 [CONTRIBUTING.md](CONTRIBUTING.md) 重新生成。
- 包版本仍为 0.1.0、尚未发布到 npm；许可证未定，[LICENSE](LICENSE) 为占位说明。

### 调研与蓝本

- [docs/research/REPORT.md](docs/research/REPORT.md) —— 决策报告与推荐架构（统一主题 §6.3、v0.1 范围 §6.8）
- [docs/research/EVIDENCE.md](docs/research/EVIDENCE.md) —— 证据账本
- [docs/research/PLAN-TODO.md](docs/research/PLAN-TODO.md) —— 研究计划与决策问题卡
- [docs/architecture.md](docs/architecture.md) —— 白盒组件契约、CSS 级联层/组件变量、i18n 与 Field 边界
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) —— v0.1 Forge 蓝本、任务与验证证据
- [docs/blueprint-v0.2.md](docs/blueprint-v0.2.md) —— v0.2 浮层与结构切片（Popover、Menu、Accordion、Table）
- [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) —— v0.4 任务闭环 Blueprint、试点任务页、条件控件决策与验证证据
- [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md) —— v0.5 进入门判定：RN 切片/分发延后、AI 可读文档实现
- [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) —— v0.5 Forge Blueprint、生成规则与检索/验证证据
- [CHANGELOG.md](CHANGELOG.md) —— 里程碑变更、迁移与回退说明
- [docs/roadmap.md](docs/roadmap.md) —— Shape 路线 Blueprint：v0.3 基础契约、v0.4 任务闭环、v0.5 跨端与生态
- [docs/research/roadmap-2026-12/REPORT.md](docs/research/roadmap-2026-12/REPORT.md) —— 2026-12 路线调研：白盒契约、RSC/性能、v0.3–v0.5 主线
- [docs/research/roadmap-2026-12/EVIDENCE.md](docs/research/roadmap-2026-12/EVIDENCE.md) —— 路线调研证据账本
- [CONTRIBUTING.md](CONTRIBUTING.md) —— 本地开发、组件新增流程与截图基线更新
