const en = {
  metaTitle: "ScrollArea",
  metaDescription: "Tokenized scroll area with native scrolling and a square hairline thumb.",
  eyebrow: "COMPONENTS · LAYOUT",
  title: "ScrollArea",
  lead: "Tokenized scroll area: native scrolling stays inside while the component draws a square hairline thumb.",
  demoTitle: "Playground",
  demoDescription:
    "Switch the scroll axis: vertical list, horizontal panels and a two-axis matrix share the same container and thumb styling. The thumb fades out after a short idle period and returns as soon as you scroll.",
  code: `<ScrollArea className="panel" axis="vertical" tabIndex={0} aria-label="Recent updates">
  <ol>…</ol>
</ScrollArea>

/* Override component variables locally */
.my-rail .vis-scroll-area {
  --vis-scroll-area-thumb: var(--vis-color-accent-default);
}`,
  rows: [
    "Button · Primary action and loading",
    "TextField · Label, help and error",
    "Select · Single-select list",
    "Combobox · Search and multi-select",
    "NumberField · Steppers and ranges",
    "Checkbox · Checkbox and indeterminate",
    "Switch · Binary settings",
    "Tabs · Underlined tabs",
    "Dialog · Modal dialog",
  ],
  panels: ["01 · Tokens", "02 · Components", "03 · Docs", "04 · Artifacts", "05 · Acceptance"],
  axisLabel: "axis",
  axisOptions: {
    vertical: "vertical",
    horizontal: "horizontal",
    both: "both",
  },
  ariaVertical: "Vertical scroll example",
  ariaHorizontal: "Horizontal scroll example",
  ariaBoth: "Both-axis scroll example",
  panelCaption: "Scroll horizontally to view the next column",
  statesTitle: "States",
  stateDefaultLabel: "Default · Vertical",
  ariaStateDefault: "Default vertical scroll",
  stateAccentLabel: "Accent thumb · Variable override",
  ariaStateAccent: "Accent thumb example",
  stateNoOverflowLabel: "No overflow · No thumb shown",
  ariaStateNoOverflow: "No overflow example",
  stateNoOverflowRow1: "Only one line of content",
  stateNoOverflowRow2: "No thumb is shown",
  stateInContainerLabel: "Scroll inside container · DOM order preserved",
  ariaStateInContainer: "In-container scroll example",
  stateInContainerRow1: "Initial visible area",
  stateInContainerRow2: "Scroll down further",
  stateInContainerRow3: "Focus stays on the container",
  stateInContainerRow4: "Last item",
  propsTitle: "Props",
  propsCaption: "ScrollArea props",
  propsAxisDesc:
    "Scroll direction; also determines whether vertical, horizontal or both scroll tracks are shown.",
  propsScrollbarDesc:
    "Whether to draw scrollbar tracks; hidden hides the thumb while preserving native scrolling and keyboard access.",
  propsAutoHideDesc:
    "Fade the drawn scrollbar out after a short idle period; scrolling, dragging or content changes show it again. Default true.",
  propsAutoHideDelayDesc:
    "Idle time in milliseconds before the scrollbar fades out when autoHide is enabled. Default 1200.",
  propsViewportClassNameDesc: "Optional class name added to the inner scroll viewport.",
  propsViewportAttrsDesc:
    "Forwarded to the inner scroll viewport; role defaults to region when aria-label or aria-labelledby is provided, and onScroll fires after native scrolling.",
  propsRestDesc:
    "Root container style class, dimensions and data attributes are forwarded; ref points to the root container.",
  a11yTitle: "Accessibility",
  a11yItems: [
    "The inner viewport keeps native overflow scrolling: wheel, trackpad, touch and keyboard scrolling behave as usual; the native scrollbar is hidden and the visual thumb is drawn by the component with aria-hidden.",
    "By default the thumb fades out after 1.2s without scrolling and returns on the next scroll, drag or rail click; pass autoHide={false} to keep it visible, or tune autoHideDelay.",
    "When a standalone scroll area receives tabIndex={0} and aria-label (or aria-labelledby), the viewport automatically becomes a named region landmark that can be focused and scrolled with arrow keys, PageUp/PageDown and Home/End.",
    "The default thumb uses border.strong, hover/drag uses accent.default and accent.active, the track is a fixed 8px and the thumb a 4px square; both remain distinguishable on bg.canvas, bg.surface and bg.raised.",
    "The thumb supports pointer dragging and click-to-track positioning using setPointerCapture; ResizeObserver and MutationObserver recalculate length when content changes.",
    "--vis-scroll-area-* variables can override the thumb and track locally; don't remove the viewport's focus-visible outline.",
  ],
  dos: [
    "Use ScrollArea to constrain the height of sidebars, code areas, lists or panels so scrolling stays local.",
    "Give standalone scroll areas tabIndex={0} and an accessible name so they become named scroll regions.",
    "For semantic emphasis, override only --vis-scroll-area-* variables rather than copying the internal rail / thumb structure.",
  ],
  donts: [
    "Don't wrap the page's main scroll in another fixed-height container and create double vertical scrolling.",
    "Don't use rounded, shadowed or gradient thumbs; scrollbars follow the square hairline language.",
    "Don't use overflow: hidden to crop content instead of scrolling — users need a visible scroll position cue.",
  ],
};

const zh: typeof en = {
  metaTitle: "ScrollArea",
  metaDescription: "令牌化滚动区域：内部保留原生滚动，由组件绘制直角发丝滑块。",
  eyebrow: "COMPONENTS · LAYOUT",
  title: "ScrollArea",
  lead: "令牌化滚动区域：内部保留原生滚动，由组件绘制直角发丝滑块。",
  demoTitle: "实时示例",
  demoDescription:
    "切换滚动轴：纵向列表、横向面板与双向矩阵共用同一容器与滑块样式。滑块在短暂静止后淡出，再次滚动时立即出现。",
  code: `<ScrollArea className="panel" axis="vertical" tabIndex={0} aria-label="最近更新">
  <ol>…</ol>
</ScrollArea>

/* 组件变量可局部覆盖 */
.my-rail .vis-scroll-area {
  --vis-scroll-area-thumb: var(--vis-color-accent-default);
}`,
  rows: [
    "Button · 主操作与加载态",
    "TextField · 标签、说明与错误",
    "Select · 单选列表",
    "Combobox · 搜索与多选",
    "NumberField · 步进与范围",
    "Checkbox · 复选与不确定态",
    "Switch · 二元设置",
    "Tabs · 下划线标签页",
    "Dialog · 模态对话框",
  ],
  panels: ["01 · 令牌", "02 · 组件", "03 · 文档", "04 · 产物", "05 · 验收"],
  axisLabel: "axis",
  axisOptions: {
    vertical: "vertical",
    horizontal: "horizontal",
    both: "both",
  },
  ariaVertical: "纵向滚动示例",
  ariaHorizontal: "横向滚动示例",
  ariaBoth: "双向滚动示例",
  panelCaption: "横向滚动查看下一列",
  statesTitle: "状态",
  stateDefaultLabel: "默认 · 纵向",
  ariaStateDefault: "默认纵向滚动",
  stateAccentLabel: "强调色滑块 · 变量覆写",
  ariaStateAccent: "强调色滑块示例",
  stateNoOverflowLabel: "未溢出 · 不出现滑块",
  ariaStateNoOverflow: "未溢出示例",
  stateNoOverflowRow1: "只有一行内容",
  stateNoOverflowRow2: "不显示滑块",
  stateInContainerLabel: "容器内滚动 · 内容保持 DOM 顺序",
  ariaStateInContainer: "容器内滚动示例",
  stateInContainerRow1: "初始可见区",
  stateInContainerRow2: "继续向下滚动",
  stateInContainerRow3: "焦点留在容器上",
  stateInContainerRow4: "末项",
  propsTitle: "Props",
  propsCaption: "ScrollArea props",
  propsAxisDesc: "滚动方向；同时决定显示纵向、横向或两条滚动轨道。",
  propsScrollbarDesc:
    "是否绘制滚动条轨道；hidden 隐藏滑块但保留原生滚动与键盘可达性。",
  propsAutoHideDesc:
    "静止一段时间后淡出滑块；滚动、拖动或内容变化时重新显示。默认开启。",
  propsAutoHideDelayDesc:
    "启用 autoHide 时，滑块淡出前的静止时长（毫秒）。默认 1200。",
  propsViewportClassNameDesc: "可选，附加到内部滚动 viewport 的类名。",
  propsViewportAttrsDesc:
    "转发到内部滚动 viewport；传入 aria-label 或 aria-labelledby 时 role 默认为 region，onScroll 在原生滚动后触发。",
  propsRestDesc:
    "根容器样式类、尺寸与数据属性透传；ref 指向根容器。",
  a11yTitle: "无障碍",
  a11yItems: [
    "内部 viewport 保留原生 overflow 滚动：滚轮、触控板、触摸与键盘滚动行为不变；原生滚动条被隐藏，视觉滑块由组件绘制并标记 aria-hidden。",
    "默认在 1.2 秒没有滚动后透明淡出滑块，下一次滚动、拖动或点击轨道立即出现；可用 autoHide={false} 保持常显，或用 autoHideDelay 调整静止时长。",
    "独立滚动区传入 tabIndex={0} 与 aria-label（或 aria-labelledby）时，viewport 自动成为带名称的 region 地标，键盘可聚焦后用方向键、PageUp/PageDown、Home/End 滚动。",
    "默认滑块使用 border.strong，悬停/拖动为 accent.default 与 accent.active，槽位固定 8px、滑块 4px 直角；位于 bg.canvas、bg.surface 与 bg.raised 上均可辨认。",
    "滑块支持指针拖动与点击轨道定位，使用 setPointerCapture 保持拖动；ResizeObserver 与 MutationObserver 在内容变化后重新计算长度。",
    "--vis-scroll-area-* 变量可局部覆写滑块与槽位；不要移除 viewport 的 focus-visible 轮廓。",
  ],
  dos: [
    "用 ScrollArea 约束侧栏、代码区、列表或面板的高度，让滚动发生在局部。",
    "为键盘可达的独立滚动区补 tabIndex={0} 与可访问名称，让它成为有名称的滚动 region。",
    "需要语义强调时只覆写 --vis-scroll-area-* 变量，不复制组件内部的 rail / thumb 结构。",
  ],
  donts: [
    "不要在页面主滚动上再包一层固定高度容器，形成双重纵向滚动。",
    "不要用圆角、阴影或渐变滑块；滚动条遵循直角发丝语言。",
    "不要用 overflow: hidden 裁掉内容来替代滚动——用户需要可见的滚动位置提示。",
  ],
};

export const scrollAreaCopy = { en, "zh-CN": zh };
