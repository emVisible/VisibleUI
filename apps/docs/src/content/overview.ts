const en = {
  metaTitle: "VisibleUI",
  metaDescription:
    "One theme with Light and Dark modes, driven by a single DTCG token source for accessible React 19 components.",
  heroEyebrow: "REACT COMPONENT LIBRARY · V0.7",
  heroTitle: "VisibleUI",
  heroLead: "A sharp, minimal modern UI component library.",
  badgeTheme: "Visible unified theme",
  badgeMode: "Light / Dark",
  badgeReact: "React 19",
  badgePrimitives: "Base UI behavior layer",
  badgeDtcg: "DTCG 2025.10",
  quickStartAction: "Quick start",
  browseComponentsAction: "Browse components",
  manifest: (tokenCount: number, componentCount: number) => [
    {
      value: String(tokenCount),
      label: "Token leaves",
      title: "Single token source",
      body: "One DTCG JSON projects CSS variables, TypeScript, the RN theme and a manifest; component CSS never writes raw colors.",
    },
    {
      value: String(componentCount),
      label: "Core components",
      title: "Square corners & hairlines",
      body: "Zero radius and no shadows: hierarchy comes from the canvas, surface and raised layers plus 1px hairlines.",
    },
    {
      value: "388",
      label: "Contrast pairs",
      title: "Accessible by default",
      body: "Focus, keyboard and ARIA come from Base UI primitives, guarded by contrast, axe and visual baselines.",
    },
    {
      value: "2",
      label: "Modes Light / Dark",
      title: "One theme, two modes",
      body: "Light and Dark share one set of semantic tokens, switched with data-mode; no theme presets.",
    },
  ],
  indexTitle: "Component index",
  indexDescription: (componentCount: number) =>
    `${componentCount} components with live previews, grouped by domain.`,
  quickStart: {
    title: "Quick start",
    desc: "Install, import styles, render the first component and switch modes.",
  },
  starText: "Enjoying VisibleUI or finding it useful? A Star on GitHub helps a lot.",
  starAction: "Star on GitHub",
};

const zh: typeof en = {
  metaTitle: "VisibleUI",
  metaDescription: "一个主题、两种模式；一份 DTCG 令牌，驱动可访问的 React 19 组件。",
  heroEyebrow: "REACT COMPONENT LIBRARY · V0.7",
  heroTitle: "VisibleUI",
  heroLead: "简约锐利的现代 UI 组件库。",
  badgeTheme: "Visible 统一主题",
  badgeMode: "Light / Dark",
  badgeReact: "React 19",
  badgePrimitives: "Base UI 行为层",
  badgeDtcg: "DTCG 2025.10",
  quickStartAction: "快速开始",
  browseComponentsAction: "浏览组件",
  manifest: (tokenCount: number, componentCount: number) => [
    {
      value: String(tokenCount),
      label: "令牌叶子",
      title: "单一令牌源",
      body: "一份 DTCG JSON 投影出 CSS 变量、TypeScript、RN 主题与清单；组件不写裸色。",
    },
    {
      value: String(componentCount),
      label: "核心组件",
      title: "直角与发丝线",
      body: "0 圆角、无阴影；层级只由三层底色与 1px 发丝线表达。",
    },
    {
      value: "388",
      label: "对比度配对",
      title: "无障碍默认",
      body: "焦点、键盘与 ARIA 来自 Base UI 原语；对比度与 axe 守住每个组件。",
    },
    {
      value: "2",
      label: "模式 Light / Dark",
      title: "一套主题，两种模式",
      body: "Light / Dark 共用同一套语义令牌，用 data-mode 切换；不设主题预设。",
    },
  ],
  indexTitle: "组件索引",
  indexDescription: (componentCount: number) => `全部 ${componentCount} 个组件，带实时预览并按领域分组。`,
  quickStart: {
    title: "快速开始",
    desc: "安装、引入样式、渲染第一个组件并切换模式。",
  },
  starText: "喜欢 VisibleUI 或者它帮到了你？欢迎在 GitHub 点一个 Star。",
  starAction: "去 GitHub 点 Star",
};

export const overviewCopy = { en, "zh-CN": zh };
