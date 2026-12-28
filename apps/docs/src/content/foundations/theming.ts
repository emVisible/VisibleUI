const brandCss = `/* Ledger brand overrides — scoped by mode so Light and Dark are both contrast-checked. */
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
<div data-density="compact" data-shape="soft">…</div>`;

const en = {
  metaTitle: "Theming",
  metaDescription:
    "Theme Contract v1: keep Visible as the default and opt into brand, density, shape and shadow through public CSS variables.",
  eyebrow: "FOUNDATIONS · THEMING",
  title: "Theming",
  lead: "Visible stays the default theme. Theme Contract v1 adds a small, public override layer — brand variables, density, shape and optional shadow — without theme presets or a runtime style engine.",
  contractTitle: "Theme Contract v1",
  contractBody:
    "Every colour, font, space, radius, shadow and motion value comes from @visible-ui/tokens. Components read semantic variables; you override those variables in ordinary CSS. Precedence is component-level --vis-<component>-* variables, then public semantic variables, then the DTCG defaults.",
  layers: [
    {
      name: "Defaults (Visible)",
      detail: "0 radius, no shadow, warm paper / warm black, muted slate-violet accent, Light & Dark via data-mode. Never changes unless you opt in.",
    },
    {
      name: "Brand overrides",
      detail: "Accent family, focus ring and chart series 1–5. Scope by [data-mode=\"light\"] / [data-mode=\"dark\"] and verify contrast; the Ledger example below is checked by the contrast gate.",
    },
    {
      name: "Density — data-density",
      detail: "\"comfortable\" (default, unchanged) or \"compact\". Compact tightens control heights, field paddings and table cells for data-dense products.",
    },
    {
      name: "Shape — data-shape",
      detail: "\"sharp\" (default, 0 radius) or \"soft\" (radius tokens become 2 / 4 / 6 / 8 / 10px). Components using --vis-radius-* follow automatically.",
    },
    {
      name: "Shadow — opt-in variables",
      detail: "--vis-shadow-raised (Card) and --vis-shadow-overlay (Dialog, Drawer, Menu, Popover, Tooltip, Select, Combobox, Toast) default to var(--vis-shadow-none).",
    },
  ],
  demoTitle: "Ledger — brand + compact + soft + shadow",
  demoDescription:
    "One wrapper demonstrates all four opt-ins together in the current mode. Switch Light / Dark in the header to see both contrast-checked palettes; nothing here edits component CSS.",
  demoCardTitle: "Quarterly ledger",
  demoCardBody: "The same components, re-themed through public variables only.",
  demoFieldLabel: "Workspace slug",
  demoFieldValue: "acme-docs",
  demoCheckboxLabel: "Auto-approve invoices",
  demoSwitchLabel: "Weekly digest",
  demoPrimary: "Save changes",
  demoSecondary: "Preview",
  demoGhost: "Cancel",
  demoBadge: "Reconciled",
  demoCompactTitle: "Density comparison",
  demoComfortableLabel: "comfortable (default)",
  demoCompactLabel: "compact",
  demoShapeTitle: "Shape and shadow",
  demoSharpLabel: "sharp (default)",
  demoSoftLabel: "soft",
  brandTitle: "Copy the Ledger overrides",
  brandDescription:
    "Paste these variables into your stylesheet (or scope them to a product container), then add data-density / data-shape only where needed. The fixture lives in packages/tokens/test/fixtures/ledger-brand.json and runs through the same contrast pairs as Visible.",
  brandCodeFilename: "ledger-theme.css",
  densityTitle: "Density",
  densityDescription:
    "Put data-density=\"compact\" on any ancestor. The default comfortable layout is untouched; explicit DataTable density=\"comfortable\" wins over an ancestor compact setting.",
  densityList: [
    "Covered controls: Button, IconButton, TextField, TextArea, Select, Combobox, NumberField, Checkbox, Switch, Tabs, Table and DataTable.",
    "Compact values are derived from shared component variables: controls drop by 4px (sm 28, md 32, lg 36), paddings tighten by 2–4px, table cells use 6–8px vertical padding.",
    "DataTable prop precedence: density=\"compact\" or density=\"comfortable\" on the component overrides the surrounding density; omit it to inherit.",
  ],
  shapeTitle: "Shape, shadow and boundaries",
  shapeDescription:
    "data-shape=\"soft\" maps the radius scale without changing any colour. Shadow is never on by default; set --vis-shadow-raised / --vis-shadow-overlay only when your brand needs elevation.",
  shapeList: [
    "Radius scale — sharp: xs 0 · sm 0 · md 0 · lg 0 · xl 0; soft: 2 · 4 · 6 · 8 · 10px. --vis-radius-full stays 9999px for dots.",
    "Shadow defaults — --vis-shadow-raised and --vis-shadow-overlay both resolve to var(--vis-shadow-none) until you override them.",
    "Boundaries — variable names are a semver-stable public contract; contrast for custom brand values is your responsibility (the gate checks Visible and the Ledger fixture: 194 + 194 pairs). Portals carry data-mode, data-density and data-shape from the trigger subtree; put brand variables on html/body or use portalContainer to theme portaled content. No theme presets, no runtime CSS-in-JS, no RTL claim; LTR only.",
  ],
  contractDocNote:
    "Authoritative contract and variable catalogue: docs/theme-contract.md · contrast fixture: packages/tokens/test/fixtures/ledger-brand.json.",
};

const zh: typeof en = {
  metaTitle: "主题",
  metaDescription:
    "Theme Contract v1：保留 Visible 默认主题，通过公开 CSS 变量按需启用品牌覆盖、密度、形状与阴影。",
  eyebrow: "FOUNDATIONS · THEMING",
  title: "主题",
  lead: "Visible 仍是唯一默认主题。Theme Contract v1 提供一小份公开覆盖层——品牌变量、密度、形状与可选阴影——不引入多主题预设，也没有运行时样式引擎。",
  contractTitle: "主题契约 v1",
  contractBody:
    "颜色、字体、间距、圆角、阴影与动效都来自 @visible-ui/tokens。组件读取语义变量，你在普通 CSS 里覆盖这些变量即可。优先级：组件级 --vis-<component>-* 变量 → 公开语义变量 → DTCG 默认值。",
  layers: [
    {
      name: "默认（Visible）",
      detail: "0 圆角、无阴影、暖纸 / 暖黑、灰紫强调色，Light / Dark 由 data-mode 切换；不显式启用就永远保持原样。",
    },
    {
      name: "品牌覆盖",
      detail: "强调色族、焦点环与图表系列 1–5。按 [data-mode=\"light\"] / [data-mode=\"dark\"] 分别声明并验证对比度；下方 Ledger 示例已纳入对比度门禁。",
    },
    {
      name: "密度 — data-density",
      detail: "\"comfortable\"（默认，保持现状）或 \"compact\"。compact 收紧控件高度、字段内边距与表格单元格，适合数据密集型产品。",
    },
    {
      name: "形状 — data-shape",
      detail: "\"sharp\"（默认，0 圆角）或 \"soft\"（圆角令牌变为 2 / 4 / 6 / 8 / 10px）。使用 --vis-radius-* 的组件自动跟随。",
    },
    {
      name: "阴影 — 可选变量",
      detail: "--vis-shadow-raised（Card）与 --vis-shadow-overlay（Dialog、Drawer、Menu、Popover、Tooltip、Select、Combobox、Toast）默认为 var(--vis-shadow-none)。",
    },
  ],
  demoTitle: "Ledger — 品牌 + compact + soft + 阴影",
  demoDescription:
    "同一个容器同时演示四项可选能力（跟随当前 Light / Dark）。在页头切换模式即可对照两套通过对比度的色板；这里没有改组件 CSS。",
  demoCardTitle: "季度账本",
  demoCardBody: "同一批组件，仅通过公开变量换肤。",
  demoFieldLabel: "工作区短名",
  demoFieldValue: "acme-docs",
  demoCheckboxLabel: "自动通过发票",
  demoSwitchLabel: "每周摘要",
  demoPrimary: "保存更改",
  demoSecondary: "预览",
  demoGhost: "取消",
  demoBadge: "已对账",
  demoCompactTitle: "密度对照",
  demoComfortableLabel: "comfortable（默认）",
  demoCompactLabel: "compact",
  demoShapeTitle: "形状与阴影",
  demoSharpLabel: "sharp（默认）",
  demoSoftLabel: "soft",
  brandTitle: "复制 Ledger 覆盖",
  brandDescription:
    "把下列变量粘贴进你的样式表（或限定在产品容器内），再按需给容器加 data-density / data-shape。样例位于 packages/tokens/test/fixtures/ledger-brand.json，与 Visible 跑同一套对比度配对。",
  brandCodeFilename: "ledger-theme.css",
  densityTitle: "密度",
  densityDescription:
    "在任意祖先元素设置 data-density=\"compact\"。默认 comfortable 布局不变；DataTable 显式写 density=\"comfortable\" 时优先于祖先的 compact。",
  densityList: [
    "覆盖控件：Button、IconButton、TextField、TextArea、Select、Combobox、NumberField、Checkbox、Switch、Tabs、Table 与 DataTable。",
    "compact 数值从共享组件变量派生：控件高度降低 4px（sm 28、md 32、lg 36），内边距收紧 2–4px，表格单元格纵向内边距为 6–8px。",
    "DataTable 优先级：组件上的 density=\"compact\" 或 \"comfortable\" 覆盖祖先密度；省略则继承。",
  ],
  shapeTitle: "形状、阴影与边界",
  shapeDescription:
    "data-shape=\"soft\" 只映射圆角刻度，不改任何颜色。阴影默认关闭；只有品牌确实需要层级时才覆盖 --vis-shadow-raised / --vis-shadow-overlay。",
  shapeList: [
    "圆角刻度 — sharp：xs 0 · sm 0 · md 0 · lg 0 · xl 0；soft：2 · 4 · 6 · 8 · 10px；--vis-radius-full 仍为 9999px（圆点）。",
    "阴影默认 — --vis-shadow-raised 与 --vis-shadow-overlay 在覆盖前均等于 var(--vis-shadow-none)。",
    "边界 — 变量名是 semver 稳定的公共契约；自定义品牌值的对比度由使用方负责（门禁覆盖 Visible 与 Ledger 样例：194 + 194 组）。Portal 会从触发子树携带 data-mode、data-density、data-shape；品牌变量请定义在 html/body，或用 portalContainer 让浮层留在主题子树内。不做多主题预设、不做运行时 CSS-in-JS、不宣称 RTL；仅 LTR。",
  ],
  contractDocNote:
    "权威契约与变量目录：docs/theme-contract.md · 对比度样例：packages/tokens/test/fixtures/ledger-brand.json。",
};

export const themingCopy = { en, "zh-CN": zh };
export const themingBrandCss = brandCss;
