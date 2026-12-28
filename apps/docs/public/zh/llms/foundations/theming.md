# 主题

Visible 仍是唯一默认主题。Theme Contract v1 提供一小份公开覆盖层——品牌变量、密度、形状与可选阴影——不引入多主题预设，也没有运行时样式引擎。

## 主题契约 v1

颜色、字体、间距、圆角、阴影与动效都来自 @visible-ui/tokens。组件读取语义变量，你在普通 CSS 里覆盖这些变量即可。优先级：组件级 --vis-<component>-* 变量 → 公开语义变量 → DTCG 默认值。

### 默认（Visible）

0 圆角、无阴影、暖纸 / 暖黑、灰紫强调色，Light / Dark 由 data-mode 切换；不显式启用就永远保持原样。

### 品牌覆盖

强调色族、焦点环与图表系列 1–5。按 [data-mode="light"] / [data-mode="dark"] 分别声明并验证对比度；下方 Ledger 示例已纳入对比度门禁。

### 密度 — data-density

"comfortable"（默认，保持现状）或 "compact"。compact 收紧控件高度、字段内边距与表格单元格，适合数据密集型产品。

### 形状 — data-shape

"sharp"（默认，0 圆角）或 "soft"（圆角令牌变为 2 / 4 / 6 / 8 / 10px）。使用 --vis-radius-* 的组件自动跟随。

### 阴影 — 可选变量

--vis-shadow-raised（Card）与 --vis-shadow-overlay（Dialog、Drawer、Menu、Popover、Tooltip、Select、Combobox、Toast）默认为 var(--vis-shadow-none)。

## Ledger — 品牌 + compact + soft + 阴影

同一个容器同时演示四项可选能力（跟随当前 Light / Dark）。在页头切换模式即可对照两套通过对比度的色板；这里没有改组件 CSS。

保存更改预览取消已对账

工作区短名

### 季度账本

同一批组件，仅通过公开变量换肤。

自动通过发票

每周摘要

同一批组件，仅通过公开变量换肤。

## 复制 Ledger 覆盖

把下列变量粘贴进你的样式表（或限定在产品容器内），再按需给容器加 data-density / data-shape。样例位于 packages/tokens/test/fixtures/ledger-brand.json，与 Visible 跑同一套对比度配对。

**ledger-theme.css**

```
/* Ledger brand overrides — scoped by mode so Light and Dark are both contrast-checked. */
[data-mode="light"] {
  --vis-color-accent-default: #2457C5;
  --vis-color-accent-hover: #1D49A8;
  --vis-color-accent-active: #163B89;
  --vis-color-accent-soft: #EAF0FB;
  --vis-color-accent-soft-hover: #DCE7F8;
  --vis-color-accent-border: #A9C0EA;
  --vis-color-accent-fg: #1A459F;
  --vis-color-accent-on: #FFFFFF;
  --vis-color-focus-ring: #2457C5;
  --vis-color-chart-series-1: #2457C5;
  --vis-color-chart-series-2: #0F766E;
  --vis-color-chart-series-3: #9A5B13;
  --vis-color-chart-series-4: #B42318;
  --vis-color-chart-series-5: #475467;
  --vis-shadow-raised: 0 12px 32px rgba(15, 23, 42, 0.10);
  --vis-shadow-overlay: 0 16px 40px rgba(15, 23, 42, 0.18);
}

[data-mode="dark"] {
  --vis-color-accent-default: #7CA2FF;
  --vis-color-accent-hover: #99B7FF;
  --vis-color-accent-active: #B5CBFF;
  --vis-color-accent-soft: #16213A;
  --vis-color-accent-soft-hover: #1E2C4B;
  --vis-color-accent-border: #3D5A9A;
  --vis-color-accent-fg: #B9CDFF;
  --vis-color-accent-on: #071127;
  --vis-color-focus-ring: #8FB0FF;
  --vis-color-chart-series-1: #7EA6FF;
  --vis-color-chart-series-2: #4FD1C5;
  --vis-color-chart-series-3: #E3B341;
  --vis-color-chart-series-4: #F97066;
  --vis-color-chart-series-5: #A7B4C8;
  --vis-shadow-raised: 0 12px 32px rgba(0, 0, 0, 0.45);
  --vis-shadow-overlay: 0 16px 44px rgba(0, 0, 0, 0.60);
}

/* Opt-in density / shape on any wrapper; default comfort + sharp stay unchanged. */
<div data-density="compact" data-shape="soft">…</div>
```

## 密度

在任意祖先元素设置 data-density="compact"。默认 comfortable 布局不变；DataTable 显式写 density="comfortable" 时优先于祖先的 compact。

comfortable（默认）

保存更改预览

工作区短名

compact

保存更改预览

工作区短名

- 覆盖控件：Button、IconButton、TextField、TextArea、Select、Combobox、NumberField、Checkbox、Switch、Tabs、Table 与 DataTable。
- compact 数值从共享组件变量派生：控件高度降低 4px（sm 28、md 32、lg 36），内边距收紧 2–4px，表格单元格纵向内边距为 6–8px。
- DataTable 优先级：组件上的 density="compact" 或 "comfortable" 覆盖祖先密度；省略则继承。

## 形状、阴影与边界

data-shape="soft" 只映射圆角刻度，不改任何颜色。阴影默认关闭；只有品牌确实需要层级时才覆盖 --vis-shadow-raised / --vis-shadow-overlay。

sharp（默认）

### 季度账本

同一批组件，仅通过公开变量换肤。

保存更改已对账

soft

### 季度账本

同一批组件，仅通过公开变量换肤。

保存更改已对账

- 圆角刻度 — sharp：xs 0 · sm 0 · md 0 · lg 0 · xl 0；soft：2 · 4 · 6 · 8 · 10px；--vis-radius-full 仍为 9999px（圆点）。
- 阴影默认 — --vis-shadow-raised 与 --vis-shadow-overlay 在覆盖前均等于 var(--vis-shadow-none)。
- 边界 — 变量名是 semver 稳定的公共契约；自定义品牌值的对比度由使用方负责（门禁覆盖 Visible 与 Ledger 样例：194 + 194 组）。Portal 会从触发子树携带 data-mode、data-density、data-shape；品牌变量请定义在 html/body，或用 portalContainer 让浮层留在主题子树内。不做多主题预设、不做运行时 CSS-in-JS、不宣称 RTL；仅 LTR。

权威契约与变量目录：docs/theme-contract.md · 对比度样例：packages/tokens/test/fixtures/ledger-brand.json。

---

[返回文档索引](/zh/llms.txt)
