const en = {
  metaTitle: "Typography",
  metaDescription: "Serif, sans and mono stacks plus size, leading and weight scales.",
  eyebrow: "FOUNDATIONS · TYPOGRAPHY",
  title: "Typography",
  lead: "Three font stacks with built-in fallbacks: serif for headings, sans for interfaces, mono for code and data.",
  stacksTitle: "Three font stacks",
  stacksDescription:
    "Font families are defined by font.family.* tokens; apps work with the fallback stacks without installing fonts, and improve automatically when the matching fonts are installed.",
  stacks: [
    {
      key: "serif",
      label: "Serif · display and doc headings",
      token: "font.family.serif",
      cssVar: "--vis-font-family-serif",
      sample: "Make the important things clear.",
      note: "Docs h1/h2, Card and Dialog headings (500 weight)",
    },
    {
      key: "sans",
      label: "Sans · interface and body",
      token: "font.family.sans",
      cssVar: "--vis-font-family-sans",
      sample: "A clearly visible sample of interface body text.",
      note: "Components, forms, body copy, navigation and buttons",
    },
    {
      key: "mono",
      label: "Mono · code and data",
      token: "font.family.mono",
      cssVar: "--vis-font-family-mono",
      sample: "const mode = 'visible';",
      note: "Tokens, code, labels, shortcuts and values",
    },
  ],
  sizesTitle: "Type scale",
  sizesDescription:
    "Eleven sizes from 11px to 48px: dense interface areas mostly use 13–15px, while headings use 20 / 24 / 32 / 40 / 48px paired with the serif 500 stack.",
  sizesHeaders: { token: "Token", size: "Size", sample: "Sample" },
  sizeSample: "Visible and clear",
  specsTitle: "Weight, leading and tracking",
  specsDescription:
    "Weights keep three steps — 400 / 500 / 600 — with headings at 500 by default. Leading runs from tight headings to relaxed body text; tracking is used only to tighten headings and widen small monospace labels.",
  weightTitle: "Weight",
  trackingTitle: "Tracking",
  leadingTitle: "Leading",
  weights: [
    { key: "regular", value: "400", sample: "Body 400" },
    { key: "medium", value: "500", sample: "Headings, controls and emphasis 500" },
    { key: "semibold", value: "600", sample: "Alert titles 600" },
  ],
  tracking: [
    { key: "tight", label: "tracking.tight", sample: "Tight tracking for headings" },
    { key: "normal", label: "tracking.normal", sample: "Default body tracking" },
    { key: "wide", label: "tracking.wide", sample: "Uppercase and monospace labels" },
  ],
  leading: [
    {
      key: "tight",
      label: "leading.tight",
      sample: "Tight leading for display headings and large figures",
    },
    {
      key: "snug",
      label: "leading.snug",
      sample: "Leading for cards, dialogs and control labels",
    },
    {
      key: "normal",
      label: "leading.normal",
      sample: "Default leading for interface body and supporting text",
    },
    {
      key: "relaxed",
      label: "leading.relaxed",
      sample: "Relaxed leading for reading paragraphs and longer explanations",
    },
  ],
  rulesTitle: "Usage rules",
  dos: [
    "Use serif 500 with tight tracking for page titles and display lines.",
    "Body copy and controls mostly use 14px / 13px with 1.5–1.6 leading; headings use 1.1–1.3 leading.",
    "Always use the mono stack for code, token names, values, labels and shortcuts.",
  ],
  donts: [
    "Set long body paragraphs in serif; readability drops noticeably at small sizes.",
    "Mix four or more type sizes on one screen, breaking information hierarchy.",
    "Rely on bold weights above 700 or all caps as the only way to distinguish content.",
  ],
};

const zh: typeof en = {
  metaTitle: "字体排印",
  metaDescription: "衬线、无衬线与等宽三套字体栈，以及字号、行高与字重阶梯。",
  eyebrow: "FOUNDATIONS · TYPOGRAPHY",
  title: "字体排印",
  lead: "三套内置回退的字体栈：衬线用于标题、无衬线用于界面、等宽用于代码与数据。",
  stacksTitle: "字体三栈",
  stacksDescription:
    "字体族由令牌 font.family.* 定义；应用无需安装字体即可按回退栈工作，安装对应字体后自动提升表现。",
  stacks: [
    {
      key: "serif",
      label: "衬线 · 展示与文档标题",
      token: "font.family.serif",
      cssVar: "--vis-font-family-serif",
      sample: "把重要的事说清楚。",
      note: "文档 h1/h2、Card 与 Dialog 标题（500 字重）",
    },
    {
      key: "sans",
      label: "无衬线 · 界面与正文",
      token: "font.family.sans",
      cssVar: "--vis-font-family-sans",
      sample: "清晰可见的界面正文示例。",
      note: "组件、表单、正文、导航与按钮",
    },
    {
      key: "mono",
      label: "等宽 · 代码与数据",
      token: "font.family.mono",
      cssVar: "--vis-font-family-mono",
      sample: "const mode = 'visible';",
      note: "令牌、代码、标签、快捷键与数值",
    },
  ],
  sizesTitle: "字号阶梯",
  sizesDescription:
    "十一个字号从 11px 到 48px：界面密集区以 13–15px 为主，标题使用 20 / 24 / 32 / 40 / 48px 并与衬线 500 栈搭配。",
  sizesHeaders: { token: "令牌", size: "字号", sample: "示例" },
  sizeSample: "可见 Visible 清晰",
  specsTitle: "字重、行高与字距",
  specsDescription:
    "字重保留 400 / 500 / 600 三档，标题默认 500。行高覆盖紧凑标题到舒展正文；字距仅在标题收紧与等宽小标签展宽时使用。",
  weightTitle: "字重",
  trackingTitle: "字距",
  leadingTitle: "行高",
  weights: [
    { key: "regular", value: "400", sample: "正文 400" },
    { key: "medium", value: "500", sample: "标题、控件与强调 500" },
    { key: "semibold", value: "600", sample: "提示标题 600" },
  ],
  tracking: [
    { key: "tight", label: "tracking.tight", sample: "标题收紧字距" },
    { key: "normal", label: "tracking.normal", sample: "正文默认字距" },
    { key: "wide", label: "tracking.wide", sample: "大写与等宽标签" },
  ],
  leading: [
    {
      key: "tight",
      label: "leading.tight",
      sample: "展示标题与数字大字的紧凑行高",
    },
    {
      key: "snug",
      label: "leading.snug",
      sample: "卡片、对话框与控件标签的行高",
    },
    {
      key: "normal",
      label: "leading.normal",
      sample: "界面正文与说明文字的默认行高",
    },
    {
      key: "relaxed",
      label: "leading.relaxed",
      sample: "阅读型段落与较长说明的舒展行高",
    },
  ],
  rulesTitle: "使用规则",
  dos: [
    "页面标题与展示句使用衬线 500 + 收紧字距。",
    "正文与控件以 14px / 13px 为主，行高 1.5–1.6；标题行高 1.1–1.3。",
    "代码、令牌名、数值、标签与快捷键一律使用等宽栈。",
  ],
  donts: [
    "用衬线排长段中文正文，小字号下可读性明显下降。",
    "在同一屏混用四种以上字号层级，破坏信息主次。",
    "依赖 700 以上粗体或全大写作为唯一区分手段。",
  ],
};

export const typographyCopy = { en, "zh-CN": zh };
