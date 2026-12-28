import type { StylePromptFacts, FactToken } from "../../stylePromptFacts";

function colorsLine(facts: StylePromptFacts): string {
  return facts.colors.light
    .map((entry, index) => `${entry.cssVar} ${entry.value} → ${facts.colors.dark[index].value}`)
    .join("; ");
}

function tokenList(entries: FactToken[], separator = "; "): string {
  return entries.map((entry) => `${entry.cssVar}=${entry.value}`).join(separator);
}

function sizeList(facts: StylePromptFacts): string {
  return facts.fontSizes.map((entry) => entry.value).join(" / ");
}

function spaceList(facts: StylePromptFacts): string {
  return facts.space.map((entry) => entry.value).join(" / ");
}

function radiusList(facts: StylePromptFacts): string {
  return facts.radiusTokens.map((entry) => `${entry.token}=${entry.value}`).join(", ");
}

function easingList(facts: StylePromptFacts): string {
  return tokenList(facts.motionEases, ", ");
}

function durationList(facts: StylePromptFacts): string {
  return facts.motionDurations.map((entry) => `${entry.token} ${entry.value}`).join(", ");
}

function componentList(facts: StylePromptFacts): string {
  return facts.components
    .map((component) => `${component.name} (${component.subpath})`)
    .join(" · ");
}

function statusRolesLine(): string {
  return "status.successFg/Soft/Border, status.warning*, status.danger*, status.info*";
}

const en = {
  metaTitle: "Style prompt",
  metaDescription:
    "A copyable prompt that keeps AI-built components and screens aligned with VisibleUI's visual language, contracts and merge checklist.",
  eyebrow: "GETTING STARTED · STYLE PROMPT",
  title: "Style prompt",
  lead: "A copyable prompt for AI coding tools: use VisibleUI's visual language, contracts and merge rules to build components or screens the library does not provide yet.",
  howTitle: "How to use it",
  howSteps: [
    {
      title: "Copy a prompt",
      body: "Use the full prompt inside the VisibleUI repository or when a change must be merge-ready; use the compact prompt in chat tools or consumer apps.",
    },
    {
      title: "Describe the missing UI",
      body: "Name the component or screen, its states, data and keyboard or accessibility expectations. Existing components are reused first; the prompt covers the rest.",
    },
    {
      title: "Verify before merge",
      body: "Ask the AI to follow the delivery checklist, run pnpm check and report failures. Review and merge yourself; nothing pushes automatically.",
    },
  ],
  promptTabsLabel: "Prompt versions",
  fullTab: "Full",
  compactTab: "Compact",
  fullTitle: "Full prompt",
  fullDescription:
    "For adding missing components or screens inside VisibleUI and delivering a merge-ready change.",
  compactTitle: "Compact prompt",
  compactDescription:
    "For pasting into any coding chat or consumer app so new UI follows VisibleUI.",
  fullFilename: "visible-ui-style-prompt.md",
  compactFilename: "visible-ui-style-prompt.compact.md",
  coverageTitle: "What it specifies",
  coverageDescription:
    "The prompt stays compact by stating hard rules and pointing back to the authoritative pages for the rest.",
  coverage: [
    {
      title: "Visual grammar",
      body: "Square corners, hairline borders, flat warm paper / warm black surfaces, a slate-violet accent, serif / sans / mono roles, focus and motion.",
    },
    {
      title: "Tokens and CSS",
      body: "Only --vis-* variables and semantic colors, @layer vis-components, component-scoped --vis-<component>-* variables and reduced motion.",
    },
    {
      title: "Components and copy",
      body: "Base UI behavior, \"use client\" and forwardRef, states with keyboard and ARIA, Provider message keys in both locales, patterns and tone.",
    },
    {
      title: "Merge checklist",
      body: "The file map for components, exports, tests and bilingual docs, generated-file rules and pnpm check before finishing.",
    },
  ],
  boundaryTitle: "Authority and limits",
  boundaryText:
    "This prompt is an entry point for AI, not a second source of truth. When anything conflicts, the token source, Contracts page and component docs win. It asks the AI for a reviewable, merge-ready change; it never pushes or merges, and a single pilot cannot guarantee every model or request.",
  relatedTitle: "Related pages",
  related: [
    {
      slug: "foundations/contracts",
      title: "Contracts",
      desc: "White-box composition, CSS layers, variables, copy keys and RSC boundaries.",
    },
    {
      slug: "foundations/tokens",
      title: "Tokens",
      desc: "DTCG source, generated outputs and the complete token catalog.",
    },
    {
      slug: "overview",
      title: "Introduction & component index",
      desc: "Every existing component grouped by domain with live previews — check what already exists.",
    },
  ],
  fullPrompt: (facts: StylePromptFacts) => `# VisibleUI Style Prompt

## 1. Role and scope
You are implementing UI for a product that follows VisibleUI, a sharp editorial React 19 design system. Apply every rule below to visual, interaction and code decisions — especially when VisibleUI does not already provide the component you need. First reuse the existing components listed in section 4; build something new only when the inventory truly lacks it. If the target repository is VisibleUI itself, follow section 6 to make the change merge-ready. Otherwise consume the published packages and do not edit library source.

## 2. Visual grammar (non-negotiable)
- One theme named Visible with Light and Dark modes. Both modes share the same semantic tokens; switch them with data-mode="light" | "dark". Never invent theme presets, skins or separate dark palettes.
- Square and flat: every radius token is 0 (${radiusList(facts)}; do not use --vis-radius-full in components), no shadows, blur or gradients. Hierarchy comes from the three flat background steps — bg.canvas → bg.surface → bg.raised — plus 1px hairline borders using semantic border tokens.
- Color roles: warm paper in Light and warm black in Dark; the muted slate-violet accent is only for primary actions, selection and emphasis; status tones use the olive / ochre / brick semantic tokens (${statusRolesLine()}). Never use saturated blues or purples, pure black or white surfaces, or raw color values.
  Key semantic values (Light → Dark): ${colorsLine(facts)}
- Focus is an accent-colored ${facts.focusWidth} outline with a ${facts.focusOffset} offset on :focus-visible only. Never remove focus styling without an equivalent.
- Type: serif 500 for display and headings; sans for UI and body; mono for code, data, IDs, badges and uppercase micro labels with wide tracking. Use weights ${facts.weights.join(" / ")} only. Font families: ${tokenList(facts.fontFamilies)}. Sizes: ${sizeList(facts)}. Leading scale: ${facts.leading.join(" / ")}. Weights: ${facts.weights.join(" / ")}.
- Layout and density: 4px spacing scale (${spaceList(facts)}); control heights are 32 / 36 / 40px for sm / md / lg across buttons, inputs, selects and tabs — reuse existing component variables instead of inventing sizes. Active navigation and selected options use a 2px inset accent bar, tabs a 2px accent underline and alerts a 3px left tone rule.
- Motion: durations ${durationList(facts)}; easing tokens ${easingList(facts)}. Animate only color, border-color, background-color, opacity and transform; never add a JavaScript animation library. Respect @media (prefers-reduced-motion: reduce) and collapse transitions to 0.01ms.

## 3. Tokens and CSS contract
- Every color, space, radius, shadow, font and motion value comes from --vis-* CSS variables. Component CSS must never contain #hex, rgb() or hsl() literals; never edit generated token files under packages/tokens/generated. Add or change tokens only in packages/tokens/tokens/visible.tokens.json and regenerate.
- Add component CSS to packages/react/src/styles/visible-ui.css inside @layer vis-components. Use .vis-<name> for the root and .vis-<name>__<part> for slots; declare --vis-<component>-* variables with defaults on the component root and consume them internally so consumers can override locally without touching the theme.
- Drive states from data-* attributes, ARIA and :hover / :active / :focus-visible / :disabled. Do not toggle visual states with inline JS styles and do not use !important. Keep transitions inside the reduced-motion rule already in the stylesheet. Component variable defaults preserve the current look; do not add new theme presets.

## 4. Component, state and accessibility contract
Existing components — reuse them before building anything new (import from @visible-ui/react/<subpath>, for example @visible-ui/react/button; subpath after each name):
${componentList(facts)}

- Behavior comes from @base-ui/react primitives where they exist (Dialog, Drawer, Menu, Popover, Tabs, Select, Combobox, Tooltip, Checkbox, Switch, Accordion, Field/Fieldset, NumberField). Do not hand-roll focus traps, roving focus, typeahead or ARIA relationships; do not leak Base UI internals into public props. Portaled layers must inherit the nearest ancestor data-mode through the existing portal-mode mechanism.
- Every client component module starts with "use client". Use forwardRef on roots and parts that accept refs, export a typed Props interface, document defaults with JSDoc, forward native attributes and merge className through the repository utility. Export compound subparts explicitly with stable slot classes.
- Cover applicable states: default, hover, active, focus-visible, disabled, loading (aria-busy), invalid (aria-invalid with describedby), selected, open, empty and error. Give every control an accessible name (especially icon-only actions), support the expected keyboard model, and keep axe critical or serious violations at zero.
- Never hardcode component-owned copy, placeholders or aria-labels. Add keys to VisibleUIMessages and provide values in both enUS and zhCN; consume them through VisibleUIProvider (useMessage / useMessages). Precedence is component local props > Provider messages > resolved locale pack > en-US defaults. Use useLocale() for formatting such as NumberField. Current locales are LTR only. Use @visible-ui/icons (Visible Icons: 72 owned 24px line icons, 1.5px stroke, 0 radius) and do not mix other icon libraries; icons are aria-hidden by default, pass aria-label or aria-labelledby when semantic, and icon-only buttons require an aria-label.

## 5. Patterns and voice
- Compose patterns from existing pieces: forms use Field / Fieldset / FieldError with native validation and external errors; destructive confirmation reuses Dialog with role="alertdialog" (never a second confirm modal API); undo uses a Toast action; data tables keep Table semantic and wrap it with DataTable for toolbar, search, filters, sorting, pagination, selection and density; overlays use Dialog, Drawer, Menu, Popover or Tooltip. Do not add form-state, animation or heavy UI libraries.
- Copy is concise, literal and action-oriented: sentence case in English and short direct sentences in Chinese; button labels are verbs; errors state the cause and the next step; empty, loading and error states stay honest and actionable. Never ship fake data, placeholder text as UI, silent fallbacks or marketing filler. Announce async status through a polite live region. Follow the task patterns documented on the Patterns page and keep one interactive implementation for both locales.

## 6. Delivery and merge map (when working inside the VisibleUI repository)
- Component: packages/react/src/components/<Name>.tsx. Styles: packages/react/src/styles/visible-ui.css. Public exports: packages/react/src/index.ts and the ./<kebab> subpath in packages/react/package.json (the Vite build discovers component files automatically). New copy keys: packages/react/src/provider.tsx plus packages/react/src/locales/en-US.ts and packages/react/src/locales/zh-CN.ts. Tests: packages/react/test/<name>.test.tsx.
- Docs page: apps/docs/src/pages/components/<Name>Page.tsx with bilingual typed copy in apps/docs/src/content/components/<name>.ts (en and zh-CN with identical shape, metaTitle and metaDescription, and the standard sections: live demo, states, Props, accessibility and keyboard, Do / Don't). Register the page in apps/docs/src/nav.ts, apps/docs/src/i18n/nav.ts, apps/docs/src/routes.ts, apps/docs/src/App.tsx and apps/docs/tests/helpers.ts. Sync docs/architecture.md, README.md and CHANGELOG.md, and add a changeset when applicable.
- If a requirement conflicts with these rules, or needs a new dependency or public API change, stop and ask instead of bending the contract.
- Verify before finishing: run focused tests while iterating, then pnpm build, pnpm typecheck, pnpm test, pnpm docs:generate and finally the full pnpm check. Never hand-edit generated files (packages/tokens/generated, apps/docs/public/llms*, dist). Do not push or merge; report exactly which files changed and which commands passed or failed.

## 7. Self-check before finishing
Tick every item and fix failures before reporting:
- [ ] 0 radius, no shadow, blur or gradient; flat surface steps plus 1px hairline borders.
- [ ] Only --vis-* tokens for color, space, radius, type and motion; no raw colors.
- [ ] Component-scoped --vis-<component>-* variables declared and used.
- [ ] Applicable states implemented; keyboard, focus-visible and ARIA verified; axe critical or serious = 0.
- [ ] Component copy lives in VisibleUIMessages with enUS and zhCN values and follows the override order.
- [ ] "use client", forwardRef, exported prop types and compound subparts are in place.
- [ ] Subpath export added; tests, bilingual docs page and registrations updated.
- [ ] Generated outputs regenerated rather than hand-edited; pnpm check passes or failures are reported honestly.`,
  compactPrompt: () => `Follow the VisibleUI style when building UI that the library does not provide. Reuse existing @visible-ui/react components first; inside the VisibleUI repository, also follow CONTRIBUTING.md and docs/architecture.md and make the change merge-ready.
- One Visible theme with Light / Dark via data-mode and the same semantic tokens; never add presets.
- Square and flat: 0 radius, no shadows or gradients, 1px hairline borders, canvas -> surface -> raised surfaces; warm paper and warm black; muted slate-violet accent only for actions and selection; olive, ochre and brick status tones.
- Typography: serif 500 for headings, sans for UI and body, mono for code, data and micro labels; 4px spacing; 32 / 36 / 40px controls.
- Tokens only: --vis-* variables for color, space, type, radius and motion; never raw colors or magic values.
- Focus: 2px outline with a 2px offset on :focus-visible only. Motion: 140 / 220 / 320ms; respect prefers-reduced-motion; no JavaScript animation library.
- Behavior from @base-ui/react primitives; "use client", forwardRef and typed Props; compound parts with stable .vis-* classes and data-* states.
- Cover hover, active, focus-visible, disabled, loading, invalid, empty and error states where relevant; accessible names, keyboard and ARIA; zero axe critical or serious issues.
- Never hardcode UI copy: use VisibleUIProvider message keys with both en-US and zh-CN packs; component props still override Provider messages.
- Do not add runtime dependencies or change the theme or public API without asking. Before finishing run pnpm check, fix failures, and report files changed and commands run. Never push or merge.`,
};

const zh: typeof en = {
  metaTitle: "风格提示词",
  metaDescription:
    "一段可复制的风格提示词：让 AI 补出的组件与界面保持 VisibleUI 的视觉语言、契约与合入规格。",
  eyebrow: "GETTING STARTED · STYLE PROMPT",
  title: "风格提示词",
  lead: "一段写给 AI 的可复制提示词：把 VisibleUI 的视觉语言、组件契约与合入规格交给编码 AI，用于补齐组件库尚未提供的组件与界面。",
  howTitle: "怎么用",
  howSteps: [
    {
      title: "复制提示词",
      body: "在 VisibleUI 仓库内补组件、要求可直接合入时用完整版；在对话式工具或外部应用里快速沿用风格时用精简版。",
    },
    {
      title: "描述缺少的界面",
      body: "说清组件或页面的用途、状态、数据与键盘/无障碍预期。已有组件优先复用，其余规则由提示词约束。",
    },
    {
      title: "验证后再合入",
      body: "要求 AI 按交付与自检清单执行并运行 pnpm check，如实报告失败；由你审核后合并，不会自动推送。",
    },
  ],
  promptTabsLabel: "提示词版本",
  fullTab: "完整版",
  compactTab: "精简版",
  fullTitle: "完整提示词",
  fullDescription: "用于在 VisibleUI 仓库内补齐缺失组件或页面，并产出可直接合入 main 的改动。",
  compactTitle: "精简提示词",
  compactDescription: "用于附加在任意对话式编码请求后，让外部应用或局部 UI 沿用 VisibleUI 风格。",
  fullFilename: "visible-ui-style-prompt.md",
  compactFilename: "visible-ui-style-prompt.compact.md",
  coverageTitle: "它约定了什么",
  coverageDescription: "提示词保持简短：只写硬规则，其余指向权威页面，不复制整本文档。",
  coverage: [
    {
      title: "视觉语法",
      body: "直角、发丝线、暖纸/暖黑平面层级、灰紫强调；衬线/无衬线/等宽分工；焦点与动效。",
    },
    {
      title: "令牌与样式",
      body: "只用 --vis-* 变量与语义色，@layer vis-components，组件级 --vis-<component>-* 变量与 reduced-motion。",
    },
    {
      title: "组件与文案",
      body: "Base UI 行为、\"use client\" 与 forwardRef、状态与键盘/ARIA、Provider 双语消息键、Patterns 与文案调性。",
    },
    {
      title: "合入规格",
      body: "组件、导出、测试与双语文档的文件地图，生成物规则，以及完成前运行 pnpm check。",
    },
  ],
  boundaryTitle: "权威与边界",
  boundaryText:
    "提示词是给 AI 的入口，不是第二份权威规范；冲突时以令牌源、契约页与组件文档为准。它要求 AI 产出可评审、可合入的改动，但不会自动 push 或合并；单次试点也不能保证任意模型或需求都一次成型。",
  relatedTitle: "相关页面",
  related: [
    {
      slug: "foundations/contracts",
      title: "契约",
      desc: "白盒组合、CSS 层与变量、文案键与 RSC 边界。",
    },
    {
      slug: "foundations/tokens",
      title: "令牌",
      desc: "DTCG 单一令牌源、生成管线与完整令牌目录。",
    },
    {
      slug: "overview",
      title: "简介与组件索引",
      desc: "按领域浏览全部已有组件与实时预览——先看已经有什么。",
    },
  ],
  fullPrompt: (facts: StylePromptFacts) => `# VisibleUI 风格提示词

## 1. 角色与适用范围
你在为使用 VisibleUI 的产品实现界面。VisibleUI 是锐利编辑风的 React 19 设计系统；以下规则是每个视觉、交互与代码决定的硬约束，尤其是 VisibleUI 还没有提供你需要的组件时。先复用第 4 节列出的现有组件，确认真缺再新建。如果目标仓库就是 VisibleUI 本身，按第 6 节做到可合入 main；否则只消费已发布的包，不改库源码。

## 2. 视觉语法（不可交换）
- 唯一主题 Visible，只有 Light / Dark 两种模式；两者共用同一套语义令牌，通过 data-mode="light" | "dark" 切换。不要发明主题预设、皮肤或单独的深色色值。
- 直角、平面：所有圆角为 0（${radiusList(facts)}；组件不要用 --vis-radius-full），不用阴影、模糊或渐变；层次只靠 bg.canvas → bg.surface → bg.raised 三层平面底色加 1px 发丝边框（使用语义 border 令牌）。
- 色彩角色：Light 用暖纸、Dark 用暖黑；灰紫色强调只用于主操作、选中与强调；状态色使用橄榄/赭黄/砖红语义令牌（${statusRolesLine()}）。不要用高饱和蓝紫、纯黑纯白表面或裸色。
  关键语义色（Light → Dark）：${colorsLine(facts)}
- 焦点：仅 :focus-visible 显示 ${facts.focusWidth} 强调色 outline 与 ${facts.focusOffset} offset；不得无替代地移除焦点样式。
- 字体：衬线 500 用于展示与标题，无衬线用于 UI 与正文，等宽用于代码、数据、ID、徽标与带字距的大写小标签；字重只用 ${facts.weights.join(" / ")}。字体族：${tokenList(facts.fontFamilies)}。字号：${sizeList(facts)}。行高刻度：${facts.leading.join(" / ")}。字重：${facts.weights.join(" / ")}。
- 布局与密度：4px 间距刻度（${spaceList(facts)}）；按钮、输入、选择器与标签页共用 32 / 36 / 40px 的 sm / md / lg 高度，优先复用现有组件变量；当前导航与选中项用 2px 内嵌强调条，标签页用 2px 强调下划线，Alert 用 3px 左侧色条。
- 动效：时长 ${durationList(facts)}；缓动令牌 ${easingList(facts)}。只过渡颜色、边框色、背景色、透明度与位移；不引入 JS 动画库；遵守 @media (prefers-reduced-motion: reduce)，过渡收敛到 0.01ms。

## 3. 令牌与 CSS 契约
- 所有颜色、间距、圆角、阴影、字体与动效值都取自 --vis-* CSS 变量；组件 CSS 不得出现 #hex、rgb() 或 hsl() 裸色；不要手改 packages/tokens/generated 下的生成文件。新增或修改令牌只改 packages/tokens/tokens/visible.tokens.json 并重新生成。
- 组件样式加在 packages/react/src/styles/visible-ui.css 的 @layer vis-components 内；根类名 .vis-<name>，部件 .vis-<name>__<part>；在组件根声明带默认值的 --vis-<component>-* 变量供内部消费，让消费者无需改主题即可局部覆盖。
- 状态由 data-* 属性、ARIA 与 :hover / :active / :focus-visible / :disabled 响应；不要用内联 JS 样式切换视觉状态，不使用 !important；过渡遵循样式表已有的 reduced-motion 规则。组件变量默认值保持现有观感；不新增主题预设。

## 4. 组件、状态与无障碍契约
当前已有组件——先复用再新建（通过 @visible-ui/react/<subpath> 导入，例如 @visible-ui/react/button；括号内为子路径）：
${componentList(facts)}

- 行为优先基于 @base-ui/react 原语（Dialog、Drawer、Menu、Popover、Tabs、Select、Combobox、Tooltip、Checkbox、Switch、Accordion、Field/Fieldset、NumberField）；不要手写焦点陷阱、漫游焦点、typeahead 或 ARIA 关联；不要让 Base UI 私有细节泄漏到公开 Props；Portal 浮层必须通过现有 portal-mode 机制继承最近祖先的 data-mode。
- 使用 hooks、context、ref 或客户端 API 的组件模块顶部写 "use client"；接收 ref 的根与部件用 forwardRef，导出带类型的 Props 接口并用 JSDoc 标注默认值，透传原生属性并通过仓库工具合并 className；复合组件显式导出子部件与稳定的槽位类名。
- 按需覆盖状态：默认、hover、active、focus-visible、disabled、loading（aria-busy）、invalid（aria-invalid 配 describedby）、selected、open、空态与错误态；每个控件尤其图标按钮都要有可访问名称；支持应有的键盘模型；axe critical/serious 必须为 0。
- 组件自有文案、占位符与 aria-label 不得硬编码：在 VisibleUIMessages 增加键，并同时提供 enUS 与 zhCN 语言包值，通过 VisibleUIProvider（useMessage / useMessages）读取；优先级为组件局部 props > Provider messages > 当前 locale 语言包 > en-US 默认；格式化用 useLocale()（如 NumberField）；当前语言仅支持 LTR。图标只取 @visible-ui/icons（Visible Icons：72 个自有 24px 线性图标，1.5px 描边、0 圆角），不混用其他图标库；图标默认 aria-hidden，有语义时传 aria-label 或 aria-labelledby，图标按钮必须有 aria-label。

## 5. Patterns 与文案调性
- 用现有部件组合 Pattern：表单用 Field / Fieldset / FieldError 配合原生校验与外部错误；破坏性确认复用 Dialog 加 role="alertdialog"（不做第二套确认弹窗 API）；撤销用 Toast action；数据表保持 Table 纯语义，由 DataTable 组合工具栏、搜索、筛选、排序、分页、选择与密度；浮层用 Dialog、Drawer、Menu、Popover 或 Tooltip；不加表单状态库、动画库或重型 UI 依赖。
- 文案简洁、直接、可执行：英文用 Sentence case，中文用短句；按钮是动词；错误说明原因与下一步；空态、加载与错误状态真实可操作；不投放假数据、占位文案作 UI、静默降级或营销套话；异步状态通过 polite live region 播报。真实任务参考 Patterns 页的组合；两种语言共用同一份交互实现与逻辑。

## 6. 交付与合入规格（仅在 VisibleUI 仓库内工作时）
- 组件：packages/react/src/components/<Name>.tsx；样式：packages/react/src/styles/visible-ui.css；公开导出：packages/react/src/index.ts 与 packages/react/package.json 中的 ./<kebab> 子路径（Vite 构建自动发现组件文件）；新增文案键：packages/react/src/provider.tsx 以及 packages/react/src/locales/en-US.ts、packages/react/src/locales/zh-CN.ts；测试：packages/react/test/<name>.test.tsx。
- 文档页：apps/docs/src/pages/components/<Name>Page.tsx，配套双语 typed 文案 apps/docs/src/content/components/<name>.ts（en 与 zh-CN 同形，含 metaTitle、metaDescription 与标准章节：实时示例、状态、Props、无障碍与键盘、Do / Don't）；在 apps/docs/src/nav.ts、apps/docs/src/i18n/nav.ts、apps/docs/src/routes.ts、apps/docs/src/App.tsx 与 apps/docs/tests/helpers.ts 注册；同步 docs/architecture.md、README.md、CHANGELOG.md，适用时加 changeset。
- 如果需求与这些规则冲突，或需要新增依赖、改动公共 API，先停下询问，不要弯曲契约。
- 完成前验证：开发中跑定向测试，随后 pnpm build、pnpm typecheck、pnpm test、pnpm docs:generate，最后跑完整 pnpm check；不要手改生成物（packages/tokens/generated、apps/docs/public/llms*、dist）；不要 push 或合并，如实报告改动文件与各命令通过或失败情况。

## 7. 完成前自检
逐项核对，未过先修再报告：
- [ ] 0 圆角、无阴影/模糊/渐变；三层平面 + 1px 发丝边框。
- [ ] 颜色、间距、圆角、字体与动效全部走 --vis-* 令牌，无裸色。
- [ ] 已声明并使用 --vis-<component>-* 组件变量。
- [ ] 适用状态齐全；键盘、focus-visible 与 ARIA 已验证；axe critical/serious 为 0。
- [ ] 组件文案进入 VisibleUIMessages 并补齐 enUS + zhCN，遵守覆盖顺序。
- [ ] 已加 "use client"、forwardRef、导出 Props 类型与复合子部件。
- [ ] 已加子路径导出、测试、双语文档页与注册。
- [ ] 已重新生成生成物（非手改）；pnpm check 通过或如实报告失败。`,
  compactPrompt: () => `在 VisibleUI 尚未提供所需组件或界面时，按下面的规则做 UI：先复用已有 @visible-ui/react 组件；如果你在 VisibleUI 仓库内工作，同时遵循 CONTRIBUTING.md 与 docs/architecture.md，并做到可合入。
- 唯一主题 Visible，用 data-mode 切换 Light / Dark 且共用语义令牌；不新增预设。
- 直角、平面：0 圆角、无阴影/渐变、1px 发丝边框，canvas → surface → raised 三层底色；暖纸/暖黑；灰紫强调只用于主操作与选中；橄榄/赭黄/砖红表达状态。
- 排印：衬线 500 用于标题，无衬线用于 UI/正文，等宽用于代码/数据/小标签；4px 间距；控件高度 32 / 36 / 40px。
- 只用 --vis-* 令牌，不写裸色或魔法值；颜色、间距、圆角、字体、动效都走变量。
- 焦点：仅 :focus-visible 用 2px outline + 2px offset；动效 140 / 220 / 320ms，尊重 prefers-reduced-motion，不引入 JS 动画库。
- 行为基于 @base-ui/react 原语；组件写 "use client"、forwardRef 与带类型的 Props；复合部件用稳定 .vis-* 类名与 data-* 状态。
- 按需覆盖 hover、active、focus-visible、disabled、loading、invalid、empty、error 等状态；可访问名称、键盘与 ARIA 齐全；axe critical/serious 为 0。
- 不硬编码界面文案：走 VisibleUIProvider 的消息键（en-US 与 zh-CN 语言包），组件局部 props 仍优先。
- 未经询问不加运行时依赖、不改主题或公共 API。完成前运行 pnpm check、修复失败，并报告改动文件与命令；不要 push 或合并。`,
};

export const stylePromptCopy = { en, "zh-CN": zh };
