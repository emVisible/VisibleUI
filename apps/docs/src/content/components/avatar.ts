import type { P0Copy } from "./p0-types";

const en: P0Copy = {
  metaTitle: "Avatar",
  metaDescription: "Compact identity mark: image, initials or custom fallback with explicit alt semantics.",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "Avatar",
  lead: "Compact identity mark showing a square image, derived initials or custom fallback; falls back automatically when the image fails to load.",
  specimenCaption: "Image, initials and custom fallback across sm / md / lg sizes.",
  demoTitle: "Playground",
  demoDescription: "Image avatars use alt text; initial avatars derive their label from `name` and shorten to the first and last initials.",
  demoLabel: "Avatar examples",
  code: `<Avatar src="/ada.png" alt="Ada Lovelace" size="lg" />
<Avatar name="Grace Hopper" size="md" />`,
  statesTitle: "States",
  stateLabels: ["Small", "Medium", "Large", "Broken image"],
  demo: { imageAlt: "Portrait of Ada Lovelace", name: "Ada Lovelace", name2: "Grace Hopper", broken: "Broken image", fallbackName: "Custom fallback" },
  propsTitle: "Props", propsCaption: "Avatar props",
  props: [
    { name: "src / alt", type: "string", description: "Image source and accessible name; alt=\"\" marks the avatar decorative." },
    { name: "name", type: "string", description: "Derives up to two initials and the default accessible name." },
    { name: "fallback", type: "ReactNode", description: "Custom fallback content used when no image or the image fails." },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "24 / 32 / 40px square frame." },
    { name: "…rest", type: "HTMLAttributes<HTMLSpanElement>", description: "Forwarded to the outer span." },
  ],
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    "With an image, the inner <img> uses alt (or name when alt is omitted); a missing/broken image swaps to initials.",
    "Without alt or name the avatar is decorative: aria-hidden and not announced.",
    "Initials are uppercase and square-cornered to match VisibleUI geometry; the accessible name comes from the full name, not the initials.",
    "Avatar is non-interactive; wrap it in a button or link when it opens a profile.",
  ],
  dos: ["Use alt for informative avatars and alt=\"\" for purely decorative ones.", "Use name for initials fallback so the accessible name is complete.", "Wrap in a button or link when it navigates."],
  donts: ["Don't rely on initials for screen readers when the full name is available.", "Don't use as a status indicator — pair with Badge.", "Don't load unbounded external images without fallback."],
};
const zh: P0Copy = {
  metaTitle: "Avatar",
  metaDescription: "紧凑身份标识：图片、首字母或自定义回退，支持明确的 alt 语义。",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "Avatar",
  lead: "紧凑的身份标识：显示方形图片、自动生成的首字母或自定义回退；图片加载失败时自动回退。",
  specimenCaption: "图片、首字母与自定义回退，覆盖 sm / md / lg 三档尺寸。",
  demoTitle: "实时示例",
  demoDescription: "图片头像使用 alt 文本；首字母头像由 name 生成可访问名称，并取首尾字母缩写。",
  demoLabel: "Avatar 示例",
  code: `<Avatar src="/ada.png" alt="Ada Lovelace 头像" size="lg" />
<Avatar name="Grace Hopper" size="md" />`,
  statesTitle: "状态",
  stateLabels: ["小", "中", "大", "图片失败"],
  demo: { imageAlt: "Ada Lovelace 头像", name: "Ada Lovelace", name2: "Grace Hopper", broken: "图片加载失败", fallbackName: "自定义回退" },
  propsTitle: "Props", propsCaption: "Avatar 参数",
  props: [
    { name: "src / alt", type: "string", description: "图片地址与无障碍名称；alt=\"\" 表示装饰性头像。" },
    { name: "name", type: "string", description: "用于生成首字母缩写与默认可访问名称。" },
    { name: "fallback", type: "ReactNode", description: "无图片或图片失败时显示的自定义内容。" },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "24 / 32 / 40px 方形尺寸。" },
    { name: "…rest", type: "HTMLAttributes<HTMLSpanElement>", description: "透传到外层 span。" },
  ],
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "有图片时内部 <img> 使用 alt（未提供时使用 name）；图片缺失/失败会切换到首字母。",
    "未提供 alt 与 name 时视为装饰性头像：aria-hidden，不进入读屏。",
    "首字母大写、0 圆角，与 VisibleUI 几何一致；可访问名称来自完整姓名而非缩写。",
    "Avatar 本身不可交互；需要打开个人资料时外包 button 或链接。",
  ],
  dos: ["信息性头像提供 alt，纯装饰头像设 alt=\"\"。", "使用 name 生成首字母时确保完整可访问名称。", "可跳转时外层使用按钮或链接。"],
  donts: ["有完整姓名时不要让读屏只读首字母。", "不要用 Avatar 表达状态——搭配 Badge。", "不要无回退地加载不可控外链图片。"],
};
export const avatarCopy = { en, "zh-CN": zh };
