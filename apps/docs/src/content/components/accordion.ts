const en = {
  metaTitle: "Accordion",
  metaDescription: "Collapsible panels for FAQs and grouped explanations.",
  eyebrow: "COMPONENTS · DISCLOSURE",
  title: "Accordion",
  lead: "Collapsible panels for FAQs and grouped explanations.",
  code: `<Accordion defaultValue={["tokens"]}>
  <AccordionItem value="tokens">
    <AccordionHeader>
      <AccordionTrigger>Where do tokens come from?</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      The single source of truth is DTCG JSON; the build script generates CSS / TS / RN / manifest.
    </AccordionPanel>
  </AccordionItem>
</Accordion>`,
  demoTitle: "Playground",
  demoDescription:
    "Only one item is open by default; click a question, or focus it and use ↑ ↓ to move and Enter / Space to toggle. The fourth item demonstrates the disabled state.",
  demoItems: [
    {
      value: "tokens",
      question: "Where do tokens come from?",
      answer:
        "The single source of truth is packages/tokens/tokens/visible.tokens.json (DTCG 2025.10 compatible); build scripts generate CSS variables, TypeScript, RN themes, and a manifest.",
      disabled: false,
    },
    {
      value: "theme",
      question: "What themes are available?",
      answer:
        "There is only one theme, Visible; Light and Dark modes switch via data-mode, with no multiple theme presets.",
      disabled: false,
    },
    {
      value: "shape",
      question: "Why are all components square-cornered?",
      answer:
        "All radius tokens are 0 and shadow.none is the only shadow; hierarchy comes from bg.canvas / bg.surface / bg.raised and 1px borders.",
      disabled: false,
    },
    {
      value: "nested",
      question: "Are nested panels supported?",
      answer: "Nested panels are not supported in the current version and will be evaluated based on demand.",
      disabled: true,
    },
  ],
  statesTitle: "States",
  stateDefaultLabel: "Collapsed by default",
  stateDefaultText:
    'The trigger has aria-expanded="false" and the panel is not mounted; only the question row renders.',
  stateOpenLabel: "Expanded",
  stateOpenText:
    "Panel height transitions from 0 to --accordion-panel-height (220ms ease-out), and the chevron rotates 180° and turns muted purple.",
  stateMultipleLabel: "Single / multiple",
  stateMultipleText:
    'Single item open by default; pass multiple with defaultValue={["a", "b"]} to allow several items open at once.',
  stateDisabledLabel: "Disabled item",
  stateDisabledText:
    "Pass disabled to AccordionItem: the trigger uses native disabled, color drops to fg.disabled, and arrow keys skip it.",
  propsTitle: "Props",
  propsCaption: "Accordion props",
  propsMultipleDesc:
    "Whether multiple items may be open at once; false by default (opening a new item closes the old one).",
  propsValueDesc:
    "Uncontrolled or controlled array of open item values (Base UI 1.10 AccordionValue is always an array).",
  propsRootDesc:
    "VisibleUI's own roving arrow-key mapping (vertical ↑↓ / horizontal ←→), whole-accordion disabled state, whether focus loops at the ends, and whether collapsed panels stay in the DOM. Base UI 1.10 deprecates loopFocus / orientation under the new APG; this roving behavior is a deliberate VisibleUI enhancement.",
  propsRootKey: "Accordion · orientation / disabled / loopFocus / keepMounted",
  propsRootType: "Base UI Root props",
  propsRootDefault: "vertical / false / true / false",
  propsItemDesc: "Unique value of the item, and whether the item is disabled.",
  propsHeaderDesc:
    "The header container renders h3 by default; use render={<h2 />} to adjust outline level.",
  propsTriggerDesc:
    "Overrides the right-side decorative icon (default ChevronDown, 16px, auto-rotates).",
  propsPanelDesc:
    "Whether content DOM is kept when collapsed; panel height transitions with --accordion-panel-height.",
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    "AccordionHeader renders h3 by default; choose the level based on the page outline (switch to h2 etc. via render) without skipping levels.",
    "The trigger is a native <button> with aria-expanded and aria-controls; the panel is associated with the trigger via aria-labelledby.",
    "On top of the default Tab behavior in Base UI 1.10 / the new APG, VisibleUI deliberately adds roving focus between triggers: use ↑ ↓ or ← → according to orientation to move to the adjacent enabled item, and Home / End to jump to the ends; loopFocus=false disables wrapping, and disabled items are skipped automatically.",
    "Enter / Space toggles the current item; disabled items use native disabled, cannot be activated, and are skipped in arrow-key navigation.",
    "Panel height transitions use --accordion-panel-height and 220ms ease-out; under prefers-reduced-motion, transitions are disabled and panels open instantly.",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "Enter or leave the accordion triggers" },
    { keys: ["↑", "↓"], action: "Move to the previous / next enabled item" },
    { keys: ["Home", "End"], action: "Jump to the first / last enabled item" },
    { keys: ["Enter", "Space"], action: "Expand / collapse the current item" },
  ],
  dos: [
    "Use for FAQs, supplementary explanations, advanced settings, and other content users can read on demand.",
    "Write each question as a complete, scannable short question or topic sentence.",
    "Open only the most relevant item by default, or leave defaultValue empty so users choose.",
  ],
  donts: [
    "Don't collapse critical flows or error messages users must read.",
    "Don't nest multiple Accordion levels on the same page; use Tabs or a separate page instead.",
    "Don't use Accordion as a navigation menu; it reveals content, not a list of actions.",
  ],
};

const zh: typeof en = {
  metaTitle: "Accordion",
  metaDescription: "折叠面板，用于 FAQ 与分组说明。",
  eyebrow: "COMPONENTS · DISCLOSURE",
  title: "Accordion",
  lead: "折叠面板，用于 FAQ 与分组说明。",
  code: `<Accordion defaultValue={["tokens"]}>
  <AccordionItem value="tokens">
    <AccordionHeader>
      <AccordionTrigger>令牌从哪里来？</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      唯一事实源是 DTCG JSON，构建脚本生成 CSS / TS / RN / 清单。
    </AccordionPanel>
  </AccordionItem>
</Accordion>`,
  demoTitle: "实时示例",
  demoDescription:
    "默认只展开一项；点击问题或聚焦后用 ↑ ↓ 移动、Enter / Space 切换。第四项演示禁用状态。",
  demoItems: [
    {
      value: "tokens",
      question: "令牌从哪里来？",
      answer:
        "唯一事实源是 packages/tokens/tokens/visible.tokens.json（DTCG 2025.10 兼容）；构建脚本生成 CSS 变量、TypeScript、RN 主题与清单。",
      disabled: false,
    },
    {
      value: "theme",
      question: "有哪些主题？",
      answer:
        "只有 Visible 一个主题，Light / Dark 两种模式通过 data-mode 切换，不设多主题预设。",
      disabled: false,
    },
    {
      value: "shape",
      question: "为什么所有组件都是直角？",
      answer:
        "圆角令牌全部为 0，阴影只有 shadow.none，层次由 bg.canvas / bg.surface / bg.raised 与 1px 边框表达。",
      disabled: false,
    },
    {
      value: "nested",
      question: "支持嵌套子面板吗？",
      answer: "当前版本暂不支持嵌套，后续按需求评估。",
      disabled: true,
    },
  ],
  statesTitle: "状态",
  stateDefaultLabel: "默认收起",
  stateDefaultText:
    '触发器 aria-expanded="false"，面板不挂载；只渲染问题行。',
  stateOpenLabel: "展开",
  stateOpenText:
    "面板高度从 0 过渡到 --accordion-panel-height（220ms ease-out），箭头旋转 180° 并转灰紫。",
  stateMultipleLabel: "单项 / 多项",
  stateMultipleText:
    '默认单项展开；传入 multiple 与 defaultValue={["a", "b"]} 可同时展开多项。',
  stateDisabledLabel: "禁用项",
  stateDisabledText:
    "AccordionItem 传 disabled：触发器 native disabled、颜色降为 fg.disabled，方向键跳过。",
  propsTitle: "Props",
  propsCaption: "Accordion props",
  propsMultipleDesc: "是否允许同时展开多项；默认 false（打开新项会收起旧项）。",
  propsValueDesc:
    "非受控或受控的展开项数组（Base UI 1.10 的 AccordionValue 始终为数组）。",
  propsRootDesc:
    "VisibleUI 自建 roving 的方向键映射（vertical ↑↓ / horizontal ←→）、整体禁用、首尾是否循环焦点、是否保留收起面板的 DOM。Base UI 1.10 按新版 APG 将 loopFocus / orientation 标为弃用；这里的 roving 是 VisibleUI 的刻意增强。",
  propsRootKey: "Accordion · orientation / disabled / loopFocus / keepMounted",
  propsRootType: "Base UI Root 属性",
  propsRootDefault: "vertical / false / true / false",
  propsItemDesc: "项的唯一值，以及是否禁用该项。",
  propsHeaderDesc: "标题容器默认渲染 h3；可通过 render={<h2 />} 调整大纲层级。",
  propsTriggerDesc: "覆盖右侧装饰图标（默认 ChevronDown，16px，自动旋转）。",
  propsPanelDesc: "收起时是否保留内容 DOM；面板高度使用 --accordion-panel-height 过渡。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "AccordionHeader 默认渲染 h3；请按页面大纲选择层级（通过 render 改成 h2 等），不要跳级。",
    "触发器是原生 <button>，带 aria-expanded 与 aria-controls；面板通过 aria-labelledby 关联触发器。",
    "在 Base UI 1.10 / 新版 APG 的默认 Tab 行为之上，VisibleUI 刻意补充触发器间 roving 焦点：按 orientation 用 ↑ ↓ 或 ← → 移到相邻启用项，Home / End 到首尾；loopFocus=false 时首尾不循环，并自动跳过禁用项。",
    "Enter / Space 切换当前项；禁用项使用 native disabled，不被激活也不进入方向键序列。",
    "面板高度过渡使用 --accordion-panel-height 与 220ms ease-out；prefers-reduced-motion 下停用过渡，直接展开。",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "进入 / 离开折叠面板的触发器" },
    { keys: ["↑", "↓"], action: "移动到上一个 / 下一个启用项" },
    { keys: ["Home", "End"], action: "跳到第一个 / 最后一个启用项" },
    { keys: ["Enter", "Space"], action: "展开 / 收起当前项" },
  ],
  dos: [
    "用于 FAQ、补充说明、高级设置等用户可以按需阅读的内容。",
    "问题写成一句完整、可扫读的短问句或主题句。",
    "默认只展开最相关的一项，或用 defaultValue 留空让用户自己选择。",
  ],
  donts: [
    "不要把关键流程或必须阅读的错误信息折叠起来。",
    "不要在同一页面嵌套多层 Accordion；需要时改用 Tabs 或独立页面。",
    "不要用 Accordion 代替导航菜单；它是内容披露，不是动作列表。",
  ],
};

export const accordionCopy = { en, "zh-CN": zh };
