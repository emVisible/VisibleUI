# VisibleUI

跨端设计系统 v0.1：**一个统一主题 Visible（Light / Dark）、一份 DTCG 令牌源、一套 React 19 组件与自建文档陈列室**。
暖中性底色、克制的鸢尾紫强调、小圆角与发丝边框、衬线标题、无衬线界面、等宽数据。

> 状态：v0.1（Forge 阶段）已按 [`docs/blueprint-v0.1.md`](docs/blueprint-v0.1.md) 交付；许可证待主人决定（见 [`LICENSE`](LICENSE) 占位说明）。

## 特性

- **单一令牌源**：`packages/tokens/tokens/visible.tokens.json`（DTCG 2025.10 兼容）经零依赖脚本生成 CSS 变量、TypeScript、React Native 主题与清单；组件 CSS 不出现任何裸色值。
- **统一主题 Visible**：只有 Light / Dark 两种模式（无多主题预设），通过根元素 `data-mode="light" | "dark"` 切换，`color-scheme` 随动。
- **React 19 垂直切片**：13 个核心组件，行为来自 Base UI 原语（焦点、键盘、ARIA），视觉与令牌完全自有。
- **跨端主题**：`@visible-ui/native` 导出与 Web 同源的 RN 主题（颜色、间距、圆角、字体栈、数值化字重/行高/时长与缓动元组）。
- **自建文档站**：Vite + React 19 的 docs WebUI，使用 VisibleUI 自身；18 个页面、Light/Dark 实时切换、playground、状态矩阵、Props、无障碍与键盘、Do / Don't、侧栏搜索、移动端抽屉。
- **可验证的质量门禁**：WCAG 2.2 对比度门禁 104 组配对；单元测试 60 条；Playwright 69 条（路由覆盖、组件交互与键盘、axe-core、20 张截图基线）。

## 包结构

| 包 | 路径 | 说明 |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG 令牌源 + 生成器 + 对比度门禁；产物 `tokens.css` / `tokens.ts` / `native.ts` / `native.json` / `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | 精选 Lucide 图标 + `VisibleMark` 品牌标记；24px 网格、`currentColor`、默认装饰性 |
| `@visible-ui/react` | `packages/react` | 13 个 React 组件 + 样式 `dist/visible-ui.css` + 类型声明 |
| `@visible-ui/native` | `packages/native` | 由同一令牌源生成的 React Native 主题（v0.1 不含 RN 组件） |
| `@visible-ui/docs` | `apps/docs` | 私有文档陈列室与 Playwright / axe / 截图测试 |

## 快速开始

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

`data-mode` 可设在 `<html>` 或任意子树根元素上；未设置时为 Light。对话框、下拉列表、Tooltip 通过 Portal 挂载，但仍在根 `data-mode` 的令牌作用域内。

React Native 主题：

```ts
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;          // 与 Web 同一语义令牌
theme.spacing[4];               // 16（number）
theme.motion.duration.base;     // 180（ms）
```

## 组件（v0.1）

`Button` · `IconButton` · `TextField` · `TextArea` · `Select` · `Checkbox` · `Switch` · `Badge` · `Alert` · `Card`（含 `CardHeader` / `CardTitle` / `CardDescription` / `CardContent` / `CardFooter`）· `Tabs`（`TabsList` / `TabsTrigger` / `TabsContent`）· `Dialog`（`DialogTrigger` / `DialogContent` / `DialogHeader` / `DialogTitle` / `DialogDescription` / `DialogBody` / `DialogFooter` / `DialogClose`）· `Tooltip`（`TooltipProvider`）

每个组件页固定包含：实时示例（多数带可操作控件）、状态矩阵、Props、无障碍与键盘、Do / Don't。

## 文档站

```bash
pnpm dev          # http://localhost:4173
```

Hash 路由：`#/overview`、`#/foundations/{colors,typography,motion,tokens}`、`#/components/{button,icon-button,text-field,text-area,select,checkbox,switch,badge,alert,card,tabs,dialog,tooltip}`。

- 主题切换按钮只切换 `data-mode` 并持久化到 `localStorage`；默认跟随 `prefers-color-scheme`。
- 令牌目录页可筛选全部令牌并随当前模式显示语义色取值；颜色页实时计算并展示对比度。
- 移动端（≤ 960px）侧栏收为抽屉，支持 Esc 与遮罩关闭。

## 脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm build:tokens` | 由 DTCG JSON 生成 CSS / TS / RN / manifest |
| `pnpm check:contrast` | WCAG 2.2 对比度门禁（104 组配对） |
| `pnpm test` | tokens 5 + icons 5 + react 46 + native 4 单元测试 |
| `pnpm build` | 依次构建 tokens → icons → react → native → docs |
| `pnpm test:e2e` | 构建后运行 docs 的 Playwright 测试（69 条） |
| `pnpm dev` | 启动文档站开发服务器（4173） |
| `pnpm changeset` | 记录变更（4 个可发布包固定版本组） |

Playwright 默认使用本机 Google Chrome（`channel: "chrome"`），无需下载浏览器；若已安装 Playwright Chromium，可在 `apps/docs` 下以 `PW_CHANNEL=chromium` 运行。

## 质量验证（v0.1 实测）

| 门禁 | 结果 |
| --- | --- |
| 令牌测试 `packages/tokens` | 5 / 5 通过（DTCG 结构、无未解析别名、双模式语义值、对比度、RN 同源） |
| 对比度门禁 | 104 组配对通过（Light / Dark；文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1） |
| 图标测试 | 5 / 5 通过（24px 网格、`currentColor`、装饰性默认、`aria-label` 可访问） |
| React 组件测试 | 46 / 46 通过（9 个测试文件：行为、键盘、ARIA、焦点陷阱、样式无裸色） |
| Native 主题测试 | 4 / 4 通过（与 manifest 同源、数值尺度、构建内联） |
| 文档 E2E | 69 / 69 通过：18 个路由全覆盖；7 项核心交互/键盘；axe 全页 Light + Dark 与 Dialog/Select/Tooltip 打开态 0 critical/serious；20 张截图基线（含移动端） |
| 构建 | `pnpm build` 全绿：tokens、icons、react（`dist/visible-ui.css` + `index.js` + d.ts）、native、docs（按页面懒加载分包） |

更细的验证记录与已知未验证项见 [`docs/blueprint-v0.1.md`](docs/blueprint-v0.1.md) §4。

## v0.1 边界与已知未验证项

- 不做：多主题预设、全套 25–30 组件、RN 组件、DataTable / DatePicker / 图表 / 富文本、Figma 同步、RTL / 竖排。
- Native 只交付生成的主题数据与类型，尚未在真实 Expo / RN 设备上渲染验证。
- 截图基线在 macOS + Chrome 159 生成；其他系统有像素差异，需按 `CONTRIBUTING.md` 在本机重新生成。
- 包尚未发布到 npm；许可证待定，根目录 `LICENSE` 为占位说明。

## 调研与蓝本

- [`docs/research/REPORT.md`](docs/research/REPORT.md) — 决策报告与推荐架构（含统一主题 §6.3 与 v0.1 范围 §6.8）。
- [`docs/research/EVIDENCE.md`](docs/research/EVIDENCE.md) — 证据账本。
- [`docs/research/PLAN-TODO.md`](docs/research/PLAN-TODO.md) — 研究计划与决策问题卡。
- [`docs/blueprint-v0.1.md`](docs/blueprint-v0.1.md) — Forge 蓝本、任务勾选与验证证据。
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — 本地开发、组件新增流程与截图基线更新方式。
