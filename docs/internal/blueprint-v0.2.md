---
status: confirmed v1.0
date: 2026-12-22
tier: standard
---

# VisibleUI v0.2 Blueprint（Forge：浮层与结构切片）

依据：`docs/internal/blueprint-v0.1.md` §4.8（Shape 补足后审计出的缺口：日常页面需要非模态浮层、动作菜单、折叠面板与结构化表格）与主人指令「forge」。方向不变：Axis × Stoa 锐利平面系统、单一 DTCG 令牌源、Light / Dark 统一主题。

## 1. 目标与判据

| # | 目标 | 判据 |
|---|---|---|
| G1 | Popover 浮层 | 基于 Base UI Popover；直角 `bg.raised` 面板、无阴影、Portal 携带最近 `data-mode`、Esc/外点关闭与焦点归还 |
| G2 | Menu 动作菜单 | 基于 Base UI Menu；键盘打开/方向键/Enter/Esc、危险项、禁用项、快捷键提示与分隔线 |
| G3 | Accordion 折叠面板 | 基于 Base UI Accordion；单项/多项展开、方向键与 Home/End、禁用项、`--accordion-panel-height` 过渡 |
| G4 | Table 结构化表格 | 语义化原生 table 子组件；发丝边框、等宽大写表头、`numeric` 右对齐等宽数字、caption 与横向溢出包裹 |
| G5 | 文档与测试 | 4 个组件页（实时示例/状态/Props/无障碍与键盘/Do / Don't）；26 路由；axe 0 critical/serious；交互与视觉基线全绿 |
| G6 | 证据与同步 | README 中英、CONTRIBUTING、Blueprint §4 回填；`pnpm check` 全绿；提交并推送 GitHub |

不做（v0.2 边界）：子菜单、菜单内复选/单选分组（Base UI 能力保留待后续）、表格排序/分页/列宽拖拽/虚拟滚动、Toast、DatePicker、图表、RN 组件。

## 2. 技术方案

- `packages/react`：新增 `Popover`（Popover/PopoverTrigger/PopoverContent/PopoverTitle/PopoverDescription/PopoverClose）、`Menu`（Menu/MenuTrigger/MenuContent/MenuItem/MenuSeparator）、`Accordion`（Accordion/AccordionItem/AccordionHeader/AccordionTrigger/AccordionPanel）、`Table`（Table/TableHeader/TableBody/TableFooter/TableRow/TableHead/TableCell/TableCaption）。
- Popover / Menu 延续 Dialog 的上下文模式：根包装记录 open 与 triggerRef，Portal 层写入最近祖先的 `data-mode`；所有浮层复用 `--vis-layer-popover` / `--vis-layer-tooltip` 层级令牌与 `bg.raised` + 1px 边框、0 圆角、无阴影。
- Accordion 图标复用 `@visible-ui/icons` 的 `ChevronDown`，面板过渡使用 Base UI 的 `--accordion-panel-height`；`prefers-reduced-motion` 下停用过渡。
- Table 为纯语义化原生表格 + 自有 CSS（不新增行为库依赖）；`numeric` 属性切换右对齐等宽数字。
- 测试：`packages/react/test/overlays.test.tsx`（Popover/Menu/Accordion）与 `table.test.tsx`；docs 新增 4 页并注册到 `nav.ts` / `App.tsx`；Playwright 增加路由、交互、axe（含 Popover/Menu 打开态）与视觉基线。

## 3. 任务与验收

- [x] **S1-T1** Popover 组件：根/触发器/内容（side/align/sideOffset）/标题/描述/关闭 + 样式 + 单测 | Acceptance: 点击与键盘打开、内容渲染、Esc 关闭、聚焦与焦点归还、portal `data-mode` 继承通过单测；构建成功 | M1
- [x] **S1-T2** Menu 组件：根/触发器/内容/菜单项（danger/hint/disabled）/分隔线 + 样式 + 单测 | Acceptance: 菜单 role 与项 role、点击选择、方向键/Enter/Esc、danger 色调、禁用项不触发、portal `data-mode` 继承通过单测 | M1
- [x] **S1-T3** Accordion 组件：根/项/标题/触发器（带图标）/面板 + 样式 + 单测 | Acceptance: 默认展开、点击切换、openMultiple=false 单项展开、键盘方向键、禁用项与 aria-expanded/controls 通过单测 | M1
- [x] **S1-T4** Table 组件：包装/表/头/体/尾/行/表头单元格/单元格/说明 + 样式 + 单测 | Acceptance: 语义 role table/row/columnheader/cell/caption、numeric 属性、wrapperClassName、原生属性透传通过单测 | M1
- [x] **S2-T1** 文档 4 页（Popover/Menu/Accordion/Table）：实时示例、状态、Props、无障碍与键盘、Do / Don't；注册路由与侧栏；概览计数 21 组件 | Acceptance: 4 页可见、固定章节齐全、侧栏 26 链接、搜索可用 | M2
- [x] **S2-T2** E2E、axe 与视觉基线：ROUTES +4、交互 +4、axe 26 路由 × Light/Dark + 浮层打开态、视觉基线更新 | Acceptance: Playwright 全绿；0 critical/serious；新基线人工核对 | M2
- [x] **S3-T1** 文档与收尾：README 中英、CONTRIBUTING、Blueprint §4 证据；`pnpm check`；commit + push | Acceptance: `pnpm test` / `check:contrast` / `build` / `test:e2e` 全绿，工作区干净并推送 | M3

## 4. 验证记录

执行时间：2026-12-22。环境：macOS，Node v24.22.0，pnpm 11.7.0，Chrome 159（Playwright `channel: "chrome"`）。启动门禁 `check-ids.sh docs/internal/blueprint-v0.2.md` → `PASS`（7 个唯一 ID、全部带 Acceptance、§8 存在）。

### 4.1 单测

- `pnpm test` → **98 / 98 通过**：
  - tokens **6 / 6**、icons **5 / 5**（新增 `Ellipsis` / `EllipsisVertical` 导出，仍为 5 条测试）、native **4 / 4**。
  - react **83 / 83**（13 个测试文件）：在原有 64 条基础上新增 `overlays.test.tsx`（Popover 5、Menu 4、Accordion 5，含 loopFocus/orientation）与 `table.test.tsx`（5），并补充 `styles.test.ts` 运行时变量白名单 `--accordion-panel-height`。
    - Popover：开合、Title/Description 的 aria-labelledby/describedby、PopoverClose、Esc 与焦点归还、portal `data-mode`、键盘打开与焦点进入面板。
    - Menu：`aria-haspopup="menu"` / role menu/menuitem、点击选择关闭、键盘 Enter 打开 / ↓ 移动 / Enter 选择 / Esc 归还焦点、danger + hint + disabled + separator、portal `data-mode`。
    - Accordion：默认展开、点击单开切换、`multiple` 多项展开、方向键 / Home / End 触发器间移动（跳过禁用项）、Enter/Space 切换、禁用项 native disabled 且不展开、Heading 层级 h3 与 aria-expanded/controls。
    - Table：语义 role table/columnheader/row/cell/caption、`scope` / `colSpan` 透传、`numeric` 标记、`wrapperClassName` / `wrapperLabel`（可聚焦 region、tabIndex=0）、ref 转发与 tfoot/rowheader。
- `pnpm check:contrast` → **128 pairs** 全部通过（本轮未新增颜色，沿用令牌）。

### 4.2 构建产物

`pnpm build` 全绿：

| 包 | 产物 |
|---|---|
| tokens | 197 leaves 不变；`tokens.css` / `tokens.ts` / `native.ts` / `native.json` / `manifest.json` |
| icons | `dist/index.js` 42.69 kB（gzip 9.29 kB）+ d.ts（新增 Ellipsis / EllipsisVertical） |
| react | `dist/index.js` 36.54 kB（gzip 6.85 kB）、`dist/visible-ui.css` 40.49 kB（gzip 5.43 kB）+ d.ts |
| native | `dist/index.js` 5.84 kB（gzip 1.69 kB）+ d.ts |
| docs | `dist/assets/index-*.css` 74.35 kB（gzip 10.47 kB）、入口 JS 526.02 kB（gzip 162.24 kB）+ 25 个按页面懒加载分包（已按 700 kB 警告线上调） |

### 4.3 文档、E2E、axe 与视觉基线

- 文档新增 4 页：`components/popover`、`components/menu`、`components/accordion`、`components/table`，均含实时示例、状态、Props、无障碍与键盘、Do / Don't；侧栏 22 → 26 链接；概览更新为 21 组件 / 197 令牌 / 128 对比度；Table 页含状态筛选实时表格与 3 个状态样例（基础、空状态、caption + 行表头）。
- `pnpm test:e2e` → **96 passed（1.8m）**：
  - `docs.spec.ts` **8 条**：26 路由全覆盖与固定章节、侧栏搜索 26 链接（过滤 / 空态 / 清空）等。
  - `interactions.spec.ts` **19 条**（+4）：Popover（应用、取消还原、Esc 焦点归还）、Menu（点击动作、禁用项跳过、键盘 Enter/Esc）、Accordion（单开切换、禁用、方向键/Home/End 跳过禁用项、Space 展开）、Table（按状态筛选行数 4→1→3→4 与底部计数）。
  - `a11y.spec.ts` **57 条**（+10）：26 路由 × Light/Dark 共 52 次 axe + Dialog / Select / Tooltip / Popover / Menu 打开态 5 次，critical/serious = 0。
  - `visual.spec.ts` **12 条用例 / 28 张基线**（+1 用例 / +4 基线）：新增 `popover-open.png`、`menu-open.png`、`accordion-light.png`、`table-light.png`，其余基线因侧栏与概览计数变化全部重新生成；人工核对 Popover / Menu / Accordion / Table 打开与默认态。

### 4.4 过程中发现并修复的问题

- **Accordion 键盘漫游**：Base UI 1.10 Accordion 只提供 Tab 与 Enter/Space，没有触发器之间的方向键 roving。VisibleUI 在 `Accordion` 根容器补充 ArrowUp/Down/Left/Right、Home/End 焦点移动，自动跳过禁用项，并保留用户传入的 `onKeyDown`（已记入 §8 v1.1）。
- **Accordion 值类型**：Base UI 1.10 的 `AccordionValue<Value> = Value[]` 恒为数组；文档示例与单测改为 `defaultValue={["tokens"]}`，Props 说明同步。
- **Table 宽表可访问性**：新增 `wrapperLabel?: string`，传入后滚动容器成为 `role="region"` + `aria-label` + `tabIndex=0` 的可聚焦区域（已记入 §8 v1.1）。
- **axe `scrollable-region-focusable`**：Accordion 页 Props 表因首列不换行产生横向溢出被 axe 标记；`PropsTable` 容器改为可聚焦 `role="region"` 并允许首列换行（§8 v1.2）。
- **测试代码细节**：Accordion 交互测试的面板文本同时出现在代码块里，改为限定在 `.docs-demo__preview` 内断言；新增图标 `Ellipsis` / `EllipsisVertical` 供菜单触发器使用（§8 v1.2）。

### 4.5 最终计数与已知未验证项

- 最终：`pnpm test` 98（tokens 6、icons 5、react 83、native 4）；`check:contrast` 128；`test:e2e` 96（docs 8、interactions 19、axe 57、visual 12 用例 / 28 基线）；`pnpm build` 全绿。
- 未验证项沿用 v0.1：Native 主题未在 Expo/RN 真机渲染；E2E 仅 Chrome 159（macOS）；Safari/Firefox 未测；包未发布 npm；许可证待定；v0.2 明确不含菜单子层级/复选菜单项、表格排序/分页/虚拟滚动、Toast/DatePicker/图表、RN 组件。

## 5. 风险与假设

- Popover 与 Menu 在 jsdom 中的定位/焦点依赖 ResizeObserver 等补丁（`test/setup.ts` 已有）；行为以单测 + 真实 Chrome E2E 双重验证。
- Accordion 高度过渡依赖 `--accordion-panel-height`，在无动画环境下应直接展开/收起；reduced-motion 下停用过渡。
- 不扩大 v0.2 边界：菜单子层级、表格排序分页等留给后续版本。
- 延续既有基线策略：视觉基线在 macOS + Chrome 159 生成，严格像素阈值。

## 8. Change Log

- **v1.0** 2026-12-22 — 主人指令「forge」；基于 Shape 补足的缺口确定 v0.2 浮层与结构切片（Popover / Menu / Accordion / Table）。
- **v1.1** 2026-12-22 — L2 · M1 任务 3（Accordion）：Base UI 1.10 Accordion 无触发器间方向键漫游 → 在 VisibleUI `Accordion` 根补充 Arrow/Home/End roving 焦点并跳过禁用项；同步补入该任务验收与文档。
- **v1.1** 2026-12-22 — L1 · M1 任务 4（Table）：`Table` 增加 `wrapperLabel`，让横向滚动包裹容器可成为可聚焦 `region`（修正宽表键盘滚动可达性）。
- **v1.2** 2026-12-22 — L1 · M2 任务 1（文档页）：docs `PropsTable` 容器加 `role="region"` / `tabIndex=0` 并允许首列换行，消除 Accordion 页 axe `scrollable-region-focusable`；icons 增加 `Ellipsis` / `EllipsisVertical`。
- **v1.3** 2026-12-22 — Review 修复：Accordion 自建 roving 兑现 `loopFocus`/`orientation`（Base UI 1.10 按新版 APG 标弃用，文档注明这是 VisibleUI 刻意增强）；Popover/Menu portal `data-mode` 改为响应式跟踪（共享 `usePortalMode`）；Menu 禁用项文档改为 `aria-disabled` 非原生 `disabled`；Accordion value 类型改 `string[]`；新增 1 条单测（react 83 / total 98）。
