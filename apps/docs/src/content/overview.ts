const en = {
  metaTitle: "VisibleUI",
  metaDescription:
    "One theme with Light and Dark modes, driven by a single DTCG token source for accessible React 19 components.",
  heroEyebrow: "REACT COMPONENT LIBRARY · V0.5",
  heroTitle: "VisibleUI",
  heroLead: (componentCount: number) =>
    `One theme, two modes; one DTCG token source powering ${componentCount} accessible React 19 components —`,
  heroLeadSub: "defined once from CSS and TypeScript to React Native, visible everywhere.",
  badgeTheme: "Visible unified theme",
  badgeMode: "Light / Dark",
  badgeReact: "React 19",
  badgePrimitives: "Base UI behavior layer",
  badgeDtcg: "DTCG 2025.10",
  quickStartAction: "Quick start",
  browseComponentsAction: "Browse components",
  stats: (tokenCount: number, componentCount: number) => [
    { value: String(tokenCount), label: "Token leaves" },
    { value: String(componentCount), label: "Core components" },
    { value: "128", label: "Contrast checks" },
    { value: "2", label: "Modes Light / Dark" },
  ],
  principlesTitle: "Design conventions",
  principles: [
    {
      title: "Square corners and hairlines",
      body: "All radii are 0 and no shadows are used; hierarchy comes from three background layers — canvas, surface and raised — plus 1px borders.",
    },
    {
      title: "Single token source",
      body: "One DTCG JSON projects to CSS variables, TypeScript, the RN theme and a manifest; component CSS never contains raw color values.",
    },
    {
      title: "Light / Dark modes",
      body: "The same semantic tokens provide Light and Dark values, switched via data-mode; there are no theme presets.",
    },
    {
      title: "Accessibility and quality gates",
      body: "Focus, keyboard and ARIA behavior come from Base UI primitives; releases pass contrast checks, component unit tests, axe and screenshot baselines.",
    },
  ],
  getStartedTitle: "Get started",
  getStartedDescription:
    "Follow the steps to install and add your first component, or browse components by domain.",
  nextSteps: (componentCount: number) => [
    {
      slug: "start/quick-start",
      title: "Quick start",
      desc: "Environment and installation, styles, first component, Light / Dark modes, on-demand imports and copy overrides.",
    },
    {
      slug: "start/components",
      title: "Component index",
      desc: `${componentCount} components with entries and summaries grouped by domain.`,
    },
  ],
  starText: "Enjoying VisibleUI or finding it useful? A Star on GitHub helps a lot.",
  starAction: "Star on GitHub",
};

const zh: typeof en = {
  metaTitle: "VisibleUI",
  metaDescription: "一个主题、两种模式；一份 DTCG 令牌，驱动可访问的 React 19 组件。",
  heroEyebrow: "REACT COMPONENT LIBRARY · V0.5",
  heroTitle: "VisibleUI",
  heroLead: (componentCount: number) =>
    `一个主题，两种模式；一份 DTCG 令牌，驱动 ${componentCount} 个可访问的 React 19 组件——`,
  heroLeadSub: "从 CSS、TypeScript 到 React Native，一处定义，处处可见。",
  badgeTheme: "Visible 统一主题",
  badgeMode: "Light / Dark",
  badgeReact: "React 19",
  badgePrimitives: "Base UI 行为层",
  badgeDtcg: "DTCG 2025.10",
  quickStartAction: "快速开始",
  browseComponentsAction: "浏览组件",
  stats: (tokenCount: number, componentCount: number) => [
    { value: String(tokenCount), label: "令牌叶子" },
    { value: String(componentCount), label: "核心组件" },
    { value: "128", label: "对比度校验" },
    { value: "2", label: "模式 Light / Dark" },
  ],
  principlesTitle: "设计约定",
  principles: [
    {
      title: "直角与发丝线",
      body: "圆角统一为 0，不使用阴影；层次由纸面 / 表面 / 浮起三层底色与 1px 边框表达。",
    },
    {
      title: "单一令牌源",
      body: "一份 DTCG JSON 投影出 CSS 变量、TypeScript、RN 主题与清单；组件 CSS 不出现任何裸色值。",
    },
    {
      title: "Light / Dark 两种模式",
      body: "同一套语义令牌提供 Light 与 Dark 两种取值，通过 data-mode 切换；不设主题预设。",
    },
    {
      title: "无障碍与质量门禁",
      body: "焦点、键盘与 ARIA 由 Base UI 原语提供；发布前通过对比度检查、组件单测、axe 与截图基线验证。",
    },
  ],
  getStartedTitle: "开始使用",
  getStartedDescription: "按顺序完成安装与第一个组件，或直接按领域查找组件。",
  nextSteps: (componentCount: number) => [
    {
      slug: "start/quick-start",
      title: "快速开始",
      desc: "环境与安装、样式引入、第一个组件、Light / Dark 模式、按需导入与文案覆写。",
    },
    {
      slug: "start/components",
      title: "组件索引",
      desc: `${componentCount} 个组件按领域分组的入口与摘要。`,
    },
  ],
  starText: "喜欢 VisibleUI 或者它帮到了你？欢迎在 GitHub 点一个 Star。",
  starAction: "去 GitHub 点 Star",
};

export const overviewCopy = { en, "zh-CN": zh };
