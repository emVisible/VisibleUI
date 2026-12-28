const en = {
  metaTitle: "Icons",
  metaDescription:
    "Visible Icons: 72 owned line icons on a 24px grid with a 1.5px stroke, 0 radius and the VisibleMark glyph.",
  eyebrow: "FOUNDATIONS · ICONS",
  title: "Icons",
  lead: "Visible Icons is a fully owned line set: 72 icons drawn on a 24px grid with a 1.5px stroke, square caps and zero radius, plus the VisibleMark glyph.",
  specsTitle: "Geometry",
  specsDescription:
    "One 24×24 master covers every icon. The 20×20 live area keeps a 2px safe margin, axis-aligned edges land on whole pixels at 24px, and round or diagonal shapes receive a 0.25–0.5px optical correction.",
  specs: [
    { label: "Grid", value: "24 × 24", note: "20 × 20 live area · 2px safe margin" },
    { label: "Stroke", value: "1.5 px", note: "Centered · butt caps · miter joins" },
    { label: "Radius", value: "0", note: "Square corners · 45° diagonals first" },
    { label: "Library", value: "72 + 1", note: "Line icons + VisibleMark · MIT" },
  ],
  usageTitle: "Usage",
  usageDescription:
    "Import named icons from @visible-ui/icons. Icons inherit currentColor and default to 24px; pass size for 16, 20, 24 or 32. Decorative icons stay aria-hidden, while an aria-label or aria-labelledby exposes the icon with role=\"img\".",
  usageCode: `import { Search, CircleCheck, Trash } from "@visible-ui/icons";

export function Actions() {
  return (
    <>
      <Search size={20} />
      <CircleCheck size={20} aria-label="Saved" />
      <Trash size={16} />
    </>
  );
}`,
  a11yTitle: "Accessibility",
  a11yPoints: [
    "Icons are decorative by default (aria-hidden). Pass aria-label or aria-labelledby when the icon is the only label; it becomes role=\"img\".",
    "Icon-only controls use IconButton or another control with an accessible name and a touch target of at least 40px.",
    "Icons inherit currentColor. Keep meaningful icons at body or stronger text contrast (4.5:1 recommended; WCAG 1.4.11 requires 3:1).",
    "RTL: metadata marks directional icons (arrows, chevrons, panels, undo) as mirror; runtime mirroring is not enabled yet.",
  ],
  rawTitle: "Raw SVG and manifest",
  rawDescription:
    "Every icon also ships as a raw SVG file and as metadata in manifest.json for non-React consumers, tooling and search. aliases only exist for renamed icons (Trash2 → Trash, MousePointer2 → MousePointer).",
  rawCode: `import searchSvg from "@visible-ui/icons/svg/search.svg?raw";
import manifest from "@visible-ui/icons/manifest.json";

console.log(manifest.icons.length); // 72
console.log(manifest.icons[0].title.en);`,
  browserTitle: "Icon browser",
  browserDescription:
    "Search by name, tag or use case, filter by category, switch the preview size and open an icon for its description, metadata and copy-ready React or SVG snippets.",
  searchLabel: "Search icons",
  searchPlaceholder: "Search 72 icons by name, tag or use case…",
  searchClear: "Clear search",
  categoryFilterLabel: "Filter by category",
  categoryAll: "All",
  categoryLabels: {
    navigation: "Navigation",
    action: "Action",
    status: "Status",
    object: "Object",
    file: "File",
    people: "People",
    time: "Time",
    device: "Device",
    appearance: "Appearance",
  } as Record<string, string>,
  sizeLabel: "Preview size",
  countLabel: (shown: number, total: number) => `${shown} / ${total} icons`,
  emptyLabel: (query: string) => `No icons match “${query}”. Try “search”, “arrow” or “搜索”.`,
  gridLabel: "Visible Icons",
  openIconLabel: (name: string, title: string) => `${name} — ${title}`,
  detail: {
    close: "Close details",
    description: "Description",
    tags: "Tags",
    category: "Category",
    direction: "Direction",
    version: "Introduced",
    source: "Source name",
    aliases: "Aliases",
    copyReact: "Copy React",
    copySvg: "Copy SVG",
    copied: "Copied",
    copyFailed: "Copy failed",
    none: "—",
    directions: { neutral: "Neutral", mirror: "Mirror in RTL" } as Record<string, string>,
  },
  rulesTitle: "Rules of use",
  dos: [
    "Use Visible Icons for interface actions, status and navigation; keep sizes to 16 / 20 / 24 / 32.",
    "Give icon-only buttons an accessible name and a 40px or larger target.",
    "Pair icons with text labels for destructive or ambiguous actions.",
  ],
  donts: [
    "Don't mix icons from other libraries into the same surface; the 1.5px square grammar is the system.",
    "Don't recolor icons with low-contrast decorative colors or add fills, shadows or stroke overrides.",
    "Don't stretch, rotate or place brand logos in the 24px icon grid.",
  ],
};

const zh: typeof en = {
  metaTitle: "图标",
  metaDescription:
    "Visible Icons：72 个自有线性图标，24 网格、1.5px 描边、0 圆角，以及 VisibleMark 品牌标记。",
  eyebrow: "FOUNDATIONS · ICONS",
  title: "图标",
  lead: "Visible Icons 是一套完全自有的线性图标：72 个图标画在 24 网格上，使用 1.5px 描边、方端帽与 0 圆角，另有 VisibleMark 品牌标记。",
  specsTitle: "几何规范",
  specsDescription:
    "全部图标共用 24×24 画布与 20×20 live area（2px 安全边距）；横竖线外边缘落在 24px 的整数像素上，圆与斜线做 0.25–0.5px 光学补偿。",
  specs: [
    { label: "网格", value: "24 × 24", note: "20 × 20 live area · 2px 安全边距" },
    { label: "描边", value: "1.5 px", note: "居中 · butt 端帽 · miter 连接" },
    { label: "圆角", value: "0", note: "直角 · 45° 斜线优先" },
    { label: "图标库", value: "72 + 1", note: "线性图标 + VisibleMark · MIT" },
  ],
  usageTitle: "用法",
  usageDescription:
    "从 @visible-ui/icons 按名导入。图标继承 currentColor，默认 24px；通过 size 使用 16、20、24 或 32。装饰性图标保持 aria-hidden，传入 aria-label 或 aria-labelledby 时自动暴露为 role=\"img\"。",
  usageCode: `import { Search, CircleCheck, Trash } from "@visible-ui/icons";

export function Actions() {
  return (
    <>
      <Search size={20} />
      <CircleCheck size={20} aria-label="已保存" />
      <Trash size={16} />
    </>
  );
}`,
  a11yTitle: "无障碍",
  a11yPoints: [
    "图标默认是装饰性的（aria-hidden）。当图标是唯一标签时传入 aria-label 或 aria-labelledby，它会渲染为 role=\"img\"。",
    "纯图标按钮使用 IconButton 或其它带可访问名称的控件，点击目标不小于 40px。",
    "图标继承 currentColor；有意义的图标保持正文或更强对比度（建议 4.5:1；WCAG 1.4.11 下限为 3:1）。",
    "RTL：元数据把方向性图标（箭头、chevron、侧栏、撤销）标为 mirror；运行时镜像尚未启用。",
  ],
  rawTitle: "原始 SVG 与 manifest",
  rawDescription:
    "每个图标同时提供原始 SVG 文件与 manifest.json 元数据，供非 React 消费者、工具与搜索使用。aliases 只用于改名兼容（Trash2 → Trash、MousePointer2 → MousePointer）。",
  rawCode: `import searchSvg from "@visible-ui/icons/svg/search.svg?raw";
import manifest from "@visible-ui/icons/manifest.json";

console.log(manifest.icons.length); // 72
console.log(manifest.icons[0].title["zh-CN"]);`,
  browserTitle: "图标浏览器",
  browserDescription:
    "按名称、标签或用途搜索，按分类筛选，切换预览尺寸；点击图标查看说明、元数据，并复制 React 或 SVG 片段。",
  searchLabel: "搜索图标",
  searchPlaceholder: "搜索 72 个图标：名称、标签或用途…",
  searchClear: "清除搜索",
  categoryFilterLabel: "按分类筛选",
  categoryAll: "全部",
  categoryLabels: {
    navigation: "导航",
    action: "操作",
    status: "状态",
    object: "对象",
    file: "文件",
    people: "用户与消息",
    time: "时间",
    device: "设备",
    appearance: "外观",
  } as Record<string, string>,
  sizeLabel: "预览尺寸",
  countLabel: (shown: number, total: number) => `${shown} / ${total} 个图标`,
  emptyLabel: (query: string) => `没有匹配「${query}」的图标。试试「search」「arrow」或「搜索」。`,
  gridLabel: "Visible Icons 图标",
  openIconLabel: (name: string, title: string) => `${name} — ${title}`,
  detail: {
    close: "关闭详情",
    description: "说明",
    tags: "标签",
    category: "分类",
    direction: "方向",
    version: "引入版本",
    source: "源名称",
    aliases: "旧别名",
    copyReact: "复制 React",
    copySvg: "复制 SVG",
    copied: "已复制",
    copyFailed: "复制失败",
    none: "—",
    directions: { neutral: "无方向", mirror: "RTL 镜像" } as Record<string, string>,
  },
  rulesTitle: "使用规则",
  dos: [
    "界面操作、状态与导航使用 Visible Icons；尺寸保持在 16 / 20 / 24 / 32。",
    "纯图标按钮必须提供可访问名称，点击目标不小于 40px。",
    "危险或含义不明的操作，图标要与文字标签搭配。",
  ],
  donts: [
    "不要在同一界面混用其他图标库；1.5px 的方形几何就是系统语言。",
    "不要用低对比装饰色给图标上色，也不要加填充、阴影或改描边。",
    "不要把品牌 logo 放进 24px 图标网格里拉伸或旋转。",
  ],
};

export const iconsCopy = { en, "zh-CN": zh };
