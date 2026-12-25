import type { P0Copy } from "./p0-types";

const en: P0Copy = {
  metaTitle: "EmptyState",
  metaDescription: "Structured placeholder for empty collections with icon, title, description and actions.",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "EmptyState",
  lead: "Structured empty placeholder with a decorative icon, heading, supporting copy and an optional action area for lists, tables and search results.",
  specimenCaption: "Icon, title, description and one primary recovery action.",
  demoTitle: "Playground",
  demoDescription: "Trigger the action to show the post-creation state; reset returns to the empty state.",
  demoLabel: "EmptyState example",
  code: `<EmptyState
  icon={<Search size={22} />}
  title="No invoices yet"
  description="Create your first invoice to get started."
  action={<Button>New invoice</Button>}
/>`,
  statesTitle: "States",
  stateLabels: ["With action", "Title only", "Custom icon", "After action"],
  demo: { title: "No invoices yet", description: "Create your first invoice to get started.", action: "New invoice", createdTitle: "Invoice created", createdDescription: "Your draft is ready to edit and send.", reset: "Reset" },
  propsTitle: "Props", propsCaption: "EmptyState props",
  props: [
    { name: "title", type: "ReactNode", description: "Required heading text." },
    { name: "description / icon", type: "ReactNode", description: "Supporting copy and decorative icon (aria-hidden wrapper)." },
    { name: "action", type: "ReactNode", description: "Primary or secondary actions rendered under the copy." },
    { name: "headingLevel", type: "1–6", default: "2", description: "Heading element level for the document outline." },
    { name: "children", type: "ReactNode", description: "Extra action content appended beside `action`." },
  ],
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    "The title renders as a real heading at the chosen level; pick a level that fits the surrounding page outline.",
    "The icon wrapper is aria-hidden so decorative glyphs are not announced.",
    "Actions are real Buttons or links inside the action area, keeping normal focus order after the description.",
    "When the state replaces a loading region, announce the change with a live region owned by the caller.",
  ],
  dos: ["Explain why the area is empty and what the user can do next.", "Keep one primary action when possible.", "Match the heading level to the page structure."],
  donts: ["Don't use as a generic marketing hero.", "Don't include multiple competing primary buttons.", "Don't rely on the icon alone to communicate the state."],
};
const zh: P0Copy = {
  metaTitle: "EmptyState",
  metaDescription: "空状态占位：图标、标题、说明与操作区，适用于列表、表格与搜索结果。",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "EmptyState",
  lead: "结构化空状态：装饰图标、标题、辅助说明与可选操作区，用于列表、表格与搜索结果。",
  specimenCaption: "图标、标题、说明与一个主要恢复操作。",
  demoTitle: "实时示例",
  demoDescription: "触发操作查看创建后的状态；重置可回到空状态。",
  demoLabel: "EmptyState 示例",
  code: `<EmptyState
  icon={<Search size={22} />}
  title="还没有发票"
  description="创建第一张发票开始使用。"
  action={<Button>新建发票</Button>}
/>`,
  statesTitle: "状态",
  stateLabels: ["带操作", "仅标题", "自定义图标", "操作之后"],
  demo: { title: "还没有发票", description: "创建第一张发票开始使用。", action: "新建发票", createdTitle: "发票已创建", createdDescription: "草稿已就绪，可继续编辑与发送。", reset: "重置" },
  propsTitle: "Props", propsCaption: "EmptyState 参数",
  props: [
    { name: "title", type: "ReactNode", description: "必填标题。" },
    { name: "description / icon", type: "ReactNode", description: "辅助说明与装饰图标（aria-hidden 容器）。" },
    { name: "action", type: "ReactNode", description: "说明下方的主要或次要操作。" },
    { name: "headingLevel", type: "1–6", default: "2", description: "标题元素层级，配合页面大纲。" },
    { name: "children", type: "ReactNode", description: "追加到 `action` 旁的额外操作内容。" },
  ],
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "标题按指定层级渲染为真实标题，选择与所在页面大纲一致的层级。",
    "图标容器标记 aria-hidden，装饰性图形不会被朗读。",
    "操作区使用真实按钮或链接，焦点顺序保持在说明之后。",
    "空状态替换加载区域时，由调用方用 live region 播报变化。",
  ],
  dos: ["说明为什么为空以及下一步能做什么。", "尽量只保留一个主要操作。", "标题层级与页面结构一致。"],
  donts: ["不要把它当作营销 hero 区。", "不要放多个互相竞争的主按钮。", "不要只靠图标传达状态。"],
};
export const emptyStateCopy = { en, "zh-CN": zh };
