const en = {
  metaTitle: "Colors",
  metaDescription: "Light / Dark semantic colors, the primitive palette and WCAG 2.2 contrast gates.",
  eyebrow: "FOUNDATIONS · COLOR",
  title: "Colors",
  lead: "Semantic colors switch with Light / Dark, and key pairs pass WCAG 2.2 contrast gates.",
  groups: [
    { label: "Background", prefix: "bg" },
    { label: "Foreground", prefix: "fg" },
    { label: "Border", prefix: "border" },
    { label: "Accent", prefix: "accent" },
    { label: "Focus", prefix: "focus" },
    { label: "Status", prefix: "status" },
  ],
  semanticTitle: (mode: "light" | "dark") =>
    `Semantic colors · ${mode === "light" ? "Light" : "Dark"}`,
  semanticDescription:
    "The swatches below read the current mode's --vis-* variables directly: warm paper and warm black align, gray-violet accents, and olive / ochre / brick red express status. Toggle the mode switch in the top-right to see how the semantic mapping changes with the mode.",
  primitiveTitle: "Primitive palette",
  primitiveDescription:
    "Primitives are the raw material for the semantic layer and do not change with mode (neutral / violet / green / amber / red). Product code and component CSS should always use semantic colors rather than consuming primitives directly.",
  primitiveAriaLabel: "Primitive palette",
  contrastTitle: "Contrast gates",
  contrastDescription:
    "Gates use the WCAG 2.2 contrast formula (compositing alpha first): text ≥ 4.5:1, non-text and focus rings ≥ 3:1. APCA is not a gate standard for now. The table below is computed live from manifest values in the current mode.",
  contrastPairs: [
    { label: "Body / canvas", fg: "fg.primary", bg: "bg.canvas", threshold: 4.5 },
    { label: "Body / surface", fg: "fg.primary", bg: "bg.surface", threshold: 4.5 },
    { label: "Body / raised", fg: "fg.primary", bg: "bg.raised", threshold: 4.5 },
    { label: "Secondary text / raised", fg: "fg.secondary", bg: "bg.raised", threshold: 4.5 },
    { label: "Metadata / surface", fg: "fg.tertiary", bg: "bg.surface", threshold: 4.5 },
    { label: "Accent text / canvas", fg: "accent.fg", bg: "bg.canvas", threshold: 4.5 },
    { label: "On-accent text / accent solid", fg: "accent.on", bg: "accent.default", threshold: 4.5 },
    { label: "Danger text / danger soft", fg: "status.dangerFg", bg: "status.dangerSoft", threshold: 4.5 },
    { label: "Success text / success soft", fg: "status.successFg", bg: "status.successSoft", threshold: 4.5 },
    { label: "Tooltip text / ink", fg: "fg.inverse", bg: "fg.primary", threshold: 4.5 },
    { label: "Focus ring / raised", fg: "focus.ring", bg: "bg.raised", threshold: 3 },
    { label: "Control border / canvas", fg: "border.control", bg: "bg.canvas", threshold: 3 },
  ],
  contrastHeaders: {
    pair: "Pair",
    foreground: "Foreground",
    background: "Background",
    contrast: "Contrast",
    gate: "Gate",
  },
  pass: "Pass",
  fail: "Fail",
  contrastCaptionBefore:
    "The full gate covers 128 pairs (text, inverse and non-text pairs) and runs via ",
  contrastCaptionAfter: ".",
};

const zh: typeof en = {
  metaTitle: "颜色",
  metaDescription: "Light / Dark 语义色、primitive 色板与 WCAG 2.2 对比度门禁。",
  eyebrow: "FOUNDATIONS · COLOR",
  title: "颜色",
  lead: "语义色随 Light / Dark 切换，关键配对都经过 WCAG 2.2 对比度门禁。",
  groups: [
    { label: "背景", prefix: "bg" },
    { label: "前景", prefix: "fg" },
    { label: "边框", prefix: "border" },
    { label: "强调", prefix: "accent" },
    { label: "焦点", prefix: "focus" },
    { label: "状态", prefix: "status" },
  ],
  semanticTitle: (mode: "light" | "dark") =>
    `当前模式语义色 · ${mode === "light" ? "Light" : "Dark"}`,
  semanticDescription:
    "以下色块直接读取当前模式下的 --vis-* 变量：暖纸与暖黑对齐，灰紫强调，橄榄 / 赭石 / 砖红表达状态。切换右上角的模式开关，可以看到语义映射如何随模式变化。",
  primitiveTitle: "Primitive 色板",
  primitiveDescription:
    "Primitive 是语义层的原料，不随模式变化（neutral / violet / green / amber / red）。业务代码与组件 CSS 应始终使用语义色，而不是直接消费 primitive。",
  primitiveAriaLabel: "Primitive 色板",
  contrastTitle: "对比度门禁",
  contrastDescription:
    "门禁使用 WCAG 2.2 对比度公式（先按 alpha 合成），文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1。APCA 暂不作为门禁标准。下表为当前模式下由清单值实时计算的结果。",
  contrastPairs: [
    { label: "正文 / 画布", fg: "fg.primary", bg: "bg.canvas", threshold: 4.5 },
    { label: "正文 / 表面", fg: "fg.primary", bg: "bg.surface", threshold: 4.5 },
    { label: "正文 / 浮起层", fg: "fg.primary", bg: "bg.raised", threshold: 4.5 },
    { label: "次要文字 / 浮起层", fg: "fg.secondary", bg: "bg.raised", threshold: 4.5 },
    { label: "元信息 / 表面", fg: "fg.tertiary", bg: "bg.surface", threshold: 4.5 },
    { label: "强调文字 / 画布", fg: "accent.fg", bg: "bg.canvas", threshold: 4.5 },
    { label: "强调实底文字 / 强调实底", fg: "accent.on", bg: "accent.default", threshold: 4.5 },
    { label: "危险文字 / 危险浅底", fg: "status.dangerFg", bg: "status.dangerSoft", threshold: 4.5 },
    { label: "成功文字 / 成功浅底", fg: "status.successFg", bg: "status.successSoft", threshold: 4.5 },
    { label: "提示气泡文字 / 墨底", fg: "fg.inverse", bg: "fg.primary", threshold: 4.5 },
    { label: "焦点环 / 浮起层", fg: "focus.ring", bg: "bg.raised", threshold: 3 },
    { label: "控件边框 / 画布", fg: "border.control", bg: "bg.canvas", threshold: 3 },
  ],
  contrastHeaders: {
    pair: "组合",
    foreground: "前景",
    background: "背景",
    contrast: "对比度",
    gate: "门禁",
  },
  pass: "通过",
  fail: "未通过",
  contrastCaptionBefore: "完整门禁覆盖 128 组配对（含文本、反色、非文本配对），通过 ",
  contrastCaptionAfter: " 执行。",
};

export const colorsCopy = { en, "zh-CN": zh };
