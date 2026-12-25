const en = {
  metaTitle: "Separator",
  metaDescription: "1px hairline divider for content or toolbar groups.",
  eyebrow: "COMPONENTS · LAYOUT",
  title: "Separator",
  lead: "1px hairline divider for content or toolbar groups.",
  code: `<Separator />

<Separator orientation="vertical" />

<Separator decorative />`,
  demoTitle: "Playground",
  demoDescription: "Switch orientation to compare a horizontal content rule with a vertical toolbar group.",
  demoBuiltLabel: "Tokens built",
  demoBuiltCaption: "197 token leaves were generated into CSS, TS, the RN theme and a manifest.",
  demoDocs: "Docs",
  demoTokens: "Tokens",
  demoComponents: "Components",
  statesTitle: "States",
  stateHorizontalLabel: "horizontal · semantic separator",
  stateHorizontalBefore: "Build output",
  stateHorizontalAfter: "Contrast gate",
  stateVerticalLabel: "vertical · toolbar",
  stateDecorativeLabel: "decorative · visual only",
  stateDecorativeBefore: "Screen readers ignore this rule",
  stateDecorativeAfter: "role=none + aria-hidden",
  stateCardLabel: "Divider inside a card",
  stateCardBefore: "Copy above",
  stateCardAfter: "Supporting copy below",
  propsTitle: "Props",
  propsCaption: "Separator props",
  propsOrientationDesc: "Horizontal is 1px tall and fills the container; vertical is 1px wide and stretches to the parent height.",
  propsDecorativeDesc: "When true, sets role=\"none\" and aria-hidden=\"true\" so assistive technology skips it.",
  propsRestDesc: "Style class and remaining attributes are forwarded to the root div.",
  a11yTitle: "Accessibility",
  a11yItems: [
    "Renders role=\"separator\" and aria-orientation by default, so screen readers announce the division.",
    "For purely visual spacing (such as card decoration), pass decorative: role=\"none\" + aria-hidden=\"true\".",
    "Separators are not focusable and do not respond to clicks; never use a line for an interactive control.",
    "Uses border.default (clearer than border.subtle) and stays visible on canvas, surface and raised backgrounds.",
    "Vertical separators have no fixed height and stretch to the parent via align-self: stretch; give the parent a definite height (such as a 32px toolbar).",
  ],
  dos: [
    "Use Separator to divide content within one region or to group toolbar actions.",
    "Keep the default semantic separator when the division is meaningful; pass decorative when it is visual only.",
    "Place vertical separators inside a horizontal container with a definite height (toolbar, button group).",
  ],
  donts: [
    "Don't stack separators into a table or card grid — borders own that job.",
    "Don't add extra rules where headings and whitespace already group content clearly.",
    "Don't rely on a line as the only way to communicate critical information; it only supports structure.",
  ],
};

const zh: typeof en = {
  metaTitle: "Separator",
  metaDescription: "1px 发丝分隔线，用于划分内容或工具栏分组。",
  eyebrow: "COMPONENTS · LAYOUT",
  title: "Separator",
  lead: "1px 发丝分隔线，用于划分内容或工具栏分组。",
  code: `<Separator />

<Separator orientation="vertical" />

<Separator decorative />`,
  demoTitle: "实时示例",
  demoDescription: "切换方向，观察水平内容分隔与垂直工具栏分组。",
  demoBuiltLabel: "令牌构建完成",
  demoBuiltCaption: "197 个令牌叶子已生成 CSS、TS、RN 主题与清单。",
  demoDocs: "文档",
  demoTokens: "令牌",
  demoComponents: "组件",
  statesTitle: "状态",
  stateHorizontalLabel: "horizontal · 语义分隔符",
  stateHorizontalBefore: "构建产物",
  stateHorizontalAfter: "对比度门禁",
  stateVerticalLabel: "vertical · 工具栏",
  stateDecorativeLabel: "decorative · 仅装饰",
  stateDecorativeBefore: "读屏会忽略这条线",
  stateDecorativeAfter: "role=none + aria-hidden",
  stateCardLabel: "卡片内分隔",
  stateCardBefore: "上面的说明文字",
  stateCardAfter: "下面的补充文字",
  propsTitle: "Props",
  propsCaption: "Separator props",
  propsOrientationDesc: "水平为 1px 高、撑满容器；垂直为 1px 宽、随父容器高度拉伸。",
  propsDecorativeDesc: "为 true 时设置 role=\"none\" 与 aria-hidden=\"true\"，读屏忽略。",
  propsRestDesc: "根 div 的样式类与其余属性透传。",
  a11yTitle: "无障碍",
  a11yItems: [
    "默认渲染 role=\"separator\" 与 aria-orientation，读屏会在内容之间播报分隔。",
    "纯视觉用途（如卡片内的留白装饰）传 decorative：role=\"none\" + aria-hidden=\"true\"。",
    "分隔符不可聚焦、不响应点击；不要把需要操作的功能做成分隔线。",
    "颜色使用 border.default（比 border.subtle 更清晰），在画布、表面与浮起层上均可辨认。",
    "垂直分隔符不设置固定高度，由 align-self: stretch 跟随父容器行高；父容器需有明确高度（如 32px 工具栏）。",
  ],
  dos: [
    "用 Separator 划分同一区域内的内容层级，或工具栏里的分组。",
    "结构上有意义时保留默认语义分隔符；只是装饰时传 decorative。",
    "垂直分隔符放在有明确高度的横向容器里（工具栏、按钮组）。",
  ],
  donts: [
    "不要用分隔线堆叠出表格或卡片栅格——那是边框的职责。",
    "不要在已经用标题与留白清晰分组的区域再加多余分隔线。",
    "不要依赖分隔线表达唯一的关键信息；它只辅助结构。",
  ],
};

export const separatorCopy = { en, "zh-CN": zh };
