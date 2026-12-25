import type { P0Copy } from "./p0-types";

const en: P0Copy = {
  metaTitle: "Breadcrumb",
  metaDescription: "Hierarchical navigation trail with aria-current, custom separators and router-link rendering.",
  eyebrow: "COMPONENTS · NAVIGATION",
  title: "Breadcrumb",
  lead: "Hierarchical navigation trail: a labelled nav landmark, ordered list, current-page marker and router-friendly links with custom separators.",
  specimenCaption: "Four-level trail ending in the current page.",
  demoTitle: "Playground",
  demoDescription: "Ancestors are links; the final crumb is marked aria-current=page and is not focusable.",
  demoLabel: "Breadcrumb example",
  code: `<Breadcrumb>
  <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbLink current>Settings</BreadcrumbLink></BreadcrumbItem>
</Breadcrumb>`,
  statesTitle: "States",
  stateLabels: ["Default", "Custom separator", "Router render", "Current only"],
  demo: { home: "Home", library: "Workspace", component: "Billing", current: "Invoice settings" },
  propsTitle: "Props", propsCaption: "Breadcrumb props",
  props: [
    { name: "label", type: "string", description: "Accessible name for the nav landmark; defaults to provider copy." },
    { name: "BreadcrumbLink · href / current", type: "string / boolean", description: "Anchor target, or aria-current=page for the current crumb." },
    { name: "BreadcrumbLink · render", type: "ReactElement", description: "Custom link element (router Link) receiving merged props." },
    { name: "BreadcrumbSeparator · children", type: "ReactNode", default: '"/"', description: "Decorative separator, aria-hidden." },
    { name: "…rest", type: "HTMLAttributes", description: "Forwarded on nav, list items and links." },
  ],
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    "Wraps the trail in a nav landmark with an accessible name (Breadcrumb in English by default, localized via provider copy).",
    "The last crumb uses aria-current=\"page\" and renders as text, not a link.",
    "Separators are aria-hidden and excluded from the tab order.",
    "Links remain ordinary anchors (or the provided router element), keeping browser focus and context-menu behaviour.",
  ],
  dos: ["Keep trails short and representative of the hierarchy.", "Use sentence case and link ancestor pages only.", "Pass your router link via render to avoid full reloads."],
  donts: ["Don't use for step-by-step wizards — use Tabs or a dedicated stepper.", "Don't make the current page a link.", "Don't use icon-only crumbs without labels."],
};
const zh: P0Copy = {
  metaTitle: "Breadcrumb",
  metaDescription: "层级导航路径：aria-current、自定义分隔符与路由链接渲染。",
  eyebrow: "COMPONENTS · NAVIGATION",
  title: "Breadcrumb",
  lead: "层级导航路径：带名称的 nav 地标、有序列表、当前页标记，以及对路由友好的链接与自定义分隔符。",
  specimenCaption: "四级路径，最后一项为当前页。",
  demoTitle: "实时示例",
  demoDescription: "祖先项是链接；最后一项标记 aria-current=page 且不可聚焦。",
  demoLabel: "Breadcrumb 示例",
  code: `<Breadcrumb>
  <BreadcrumbItem><BreadcrumbLink href="/">首页</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbLink current>设置</BreadcrumbLink></BreadcrumbItem>
</Breadcrumb>`,
  statesTitle: "状态",
  stateLabels: ["默认", "自定义分隔符", "路由渲染", "仅当前页"],
  demo: { home: "首页", library: "工作区", component: "计费", current: "发票设置" },
  propsTitle: "Props", propsCaption: "Breadcrumb 参数",
  props: [
    { name: "label", type: "string", description: "导航地标名称；默认来自 Provider 文案。" },
    { name: "BreadcrumbLink · href / current", type: "string / boolean", description: "链接目标，或当前页 aria-current=page。" },
    { name: "BreadcrumbLink · render", type: "ReactElement", description: "自定义链接元素（路由 Link），接收合并后的 props。" },
    { name: "BreadcrumbSeparator · children", type: "ReactNode", default: '"/"', description: "装饰性分隔符，aria-hidden。" },
    { name: "…rest", type: "HTMLAttributes", description: "透传到 nav、列表项与链接。" },
  ],
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "外层为有名称的 nav 地标（中文「面包屑导航」，英文 Breadcrumb）。",
    "最后一项使用 aria-current=\"page\" 并以文本渲染，不是链接。",
    "分隔符标记 aria-hidden，不进入 Tab 顺序。",
    "链接保持普通 a 元素（或通过 render 提供路由元素），保留浏览器焦点与右键行为。",
  ],
  dos: ["路径保持简短并反映真实层级。", "使用句式大小写，只为祖先页面提供链接。", "通过 render 传入路由链接避免整页刷新。"],
  donts: ["不要用它做分步向导——改用 Tabs 或专门步骤条。", "不要把当前页也做成链接。", "不要使用没有文字标签的纯图标路径。"],
};
export const breadcrumbCopy = { en, "zh-CN": zh };
