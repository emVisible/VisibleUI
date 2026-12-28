const en = {
  metaTitle: "Tokens",
  metaDescription:
    "A single DTCG token source projected to CSS variables, TypeScript, the React Native theme and a manifest.",
  eyebrow: "FOUNDATIONS · TOKENS",
  title: "Tokens",
  lead: "A single DTCG token source that build scripts project into CSS variables, TypeScript, the React Native theme and a manifest.",
  commands: `pnpm build:tokens     # generate CSS variables / TS / RN theme / manifest
pnpm check:contrast   # WCAG 2.2 contrast gate
pnpm test             # tokens + react + native unit tests
pnpm build            # build all packages and the docs site
pnpm test:e2e         # Playwright / axe / screenshot baselines`,
  nativeSnippet: `import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;          // same semantic tokens as Web
theme.spacing[4];               // 16 (number)
theme.radius.md;                // 0 (square, number)
theme.typography.family.sans;   // string[], for RN per-platform fallback
theme.motion.duration.base;     // 220 (ms)`,
  pipelineTitle: "Generation pipeline",
  pipelineDescription:
    "A zero-dependency build script resolves aliases, expands semantic colors and emits four outputs; any token change flows from here to every platform. All radii are 0 and the only shadow is shadow.none—hierarchy comes from bg.canvas / bg.surface / bg.raised and 1px borders. Focus geometry (focus.width / focus.offset) and layer.* tokens mean dimensions beyond color, typography, spacing and motion are no longer scattered magic numbers.",
  sourceTag: "SOURCE",
  sourceFile: "visible.tokens.json",
  sourceMeta: "DTCG 2025.10 · primitive + semantic (Light / Dark)",
  outputs: [
    { file: "tokens.css", desc: "CSS variables and data-mode selectors" },
    { file: "tokens.ts", desc: "primitives / semanticColors / scales / manifest" },
    {
      file: "native.ts · native.json",
      desc: "React Native theme (colors, spacing, radii, typography, motion)",
    },
    { file: "manifest.json", desc: "Full token manifest consumed by docs and tools" },
  ],
  commandsTitle: "Common commands",
  terminalFilename: "Terminal",
  nativeTitle: "React Native theme",
  nativeDescription:
    "The same JSON generates the React Native theme and 14 Preview components in @visible-ui/native (plus the /theme provider); @visible-ui/charts/native is also Preview. Sizes, weights, leading and durations are converted to numbers, while font families stay as fallback arrays.",
  catalogTitle: "Token catalog",
  catalogDescription:
    "Shows the current mode's semantic colors plus all primitive / scale tokens by default. Type a keyword to filter by path, CSS variable, value or description.",
  filterAriaLabel: "Filter tokens",
  filterPlaceholder: "Filter by path, variable or value…",
  clearAriaLabel: "Clear filter",
  resultCount: (filtered: number, available: number, mode: "light" | "dark") =>
    `${filtered} / ${available} tokens · current mode ${mode}`,
  empty: (query: string) => `No tokens match "${query}".`,
  tableAriaLabel: "Token catalog table",
  tableHeaders: {
    path: "Token path",
    cssVar: "CSS variable",
    value: "Current value",
    type: "Type",
  },
};

const zh: typeof en = {
  metaTitle: "令牌",
  metaDescription: "DTCG 单一令牌源、生成管线与完整令牌目录。",
  eyebrow: "FOUNDATIONS · TOKENS",
  title: "令牌",
  lead: "DTCG 单一令牌源，构建脚本把它投影为 CSS 变量、TypeScript、React Native 主题与清单。",
  commands: `pnpm build:tokens     # 生成 CSS 变量 / TS / RN 主题 / 清单
pnpm check:contrast   # WCAG 2.2 对比度门禁
pnpm test             # tokens + react + native 单测
pnpm build            # 构建全部包与文档站
pnpm test:e2e         # Playwright / axe / 截图基线`,
  nativeSnippet: `import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;          // 与 Web 同一语义令牌
theme.spacing[4];               // 16（number）
theme.radius.md;                // 0（直角，number）
theme.typography.family.sans;   // string[]，供 RN 按平台回退
theme.motion.duration.base;     // 220（ms）`,
  pipelineTitle: "生成管线",
  pipelineDescription:
    "零依赖构建脚本解析别名、展开语义色并输出四类产物；任何一处令牌修改都从这里流向全部平台。圆角全部为 0，阴影只有 shadow.none——层次由 bg.canvas / bg.surface / bg.raised 与 1px 边框表达。另有 focus.width / focus.offset 焦点几何与 layer.* 层级令牌，颜色 / 字体 / 间距 / 动效之外的尺寸也不再散落魔法数字。",
  sourceTag: "SOURCE",
  sourceFile: "visible.tokens.json",
  sourceMeta: "DTCG 2025.10 · primitive + semantic (Light / Dark)",
  outputs: [
    { file: "tokens.css", desc: "CSS 变量与 data-mode 模式选择器" },
    { file: "tokens.ts", desc: "primitives / semanticColors / scales / manifest" },
    {
      file: "native.ts · native.json",
      desc: "React Native 主题（颜色、间距、圆角、字体、动效）",
    },
    { file: "manifest.json", desc: "全量令牌清单，供文档与工具消费" },
  ],
  commandsTitle: "常用命令",
  terminalFilename: "终端",
  nativeTitle: "React Native 主题",
  nativeDescription:
    "同一份 JSON 生成 @visible-ui/native 的 React Native 主题与 14 个 Preview 组件（含 /theme Provider）；@visible-ui/charts/native 同样为 Preview。尺寸、字重、行高与时长已转换为数值，字体族保留为可回退数组。",
  catalogTitle: "令牌目录",
  catalogDescription:
    "默认展示当前模式的语义色与全部 primitive / 尺度令牌。输入关键词可筛选路径、CSS 变量、值或说明。",
  filterAriaLabel: "筛选令牌",
  filterPlaceholder: "筛选路径、变量或值…",
  clearAriaLabel: "清空筛选",
  resultCount: (filtered: number, available: number, mode: "light" | "dark") =>
    `${filtered} / ${available} 条 · 当前模式 ${mode}`,
  empty: (query: string) => `没有匹配「${query}」的令牌。`,
  tableAriaLabel: "令牌目录表格",
  tableHeaders: {
    path: "Token 路径",
    cssVar: "CSS 变量",
    value: "当前值",
    type: "类型",
  },
};

export const tokensCopy = { en, "zh-CN": zh };
