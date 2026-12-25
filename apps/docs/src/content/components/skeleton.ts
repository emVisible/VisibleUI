const en = {
  metaTitle: "Skeleton",
  metaDescription: "Loading placeholders with single-block and multi-line text pulses.",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "Skeleton",
  lead: "Loading placeholders with single-block and multi-line text pulses.",
  demoTitle: "Playground",
  demoDescription:
    "Toggle \"Loading\" to see skeletons swap with real content, along with aria-busy and screen-reader status.",
  switchLoading: "Loading",
  code: `<div role="status" aria-busy={loading} aria-live="polite">
  {loading ? (
    <>
      <span className="vis-visually-hidden">Loading token pipeline description</span>
      <Skeleton width={40} height={40} />
      <Skeleton lines={3} />
    </>
  ) : (
    <RealContent />
  )}
</div>`,
  demoHiddenLoading: "Loading token pipeline description",
  demoTitleText: "Token pipeline",
  demoBodyBefore:
    "One DTCG JSON generates CSS variables, TypeScript, the RN theme and a manifest.",
  demoBodyBeforeCode: "After editing tokens, run ",
  demoBodyAfterCode: " and all outputs update together.",
  liveLoading: "Loading (skeleton placeholder)",
  liveLoaded: "Real content loaded",
  statesTitle: "States",
  stateSingleLineLabel: "Single line · 60%",
  stateMediaBlockLabel: "Media block · 160 × 96",
  stateSquareLabel: "Square · 40 × 40",
  stateText3Label: "Text · 3 lines",
  stateText2Label: "Text · 2 lines (last 40%)",
  stateTextCustomLabel: "Text · Custom line height 16px",
  propsTitle: "Props",
  propsCaption: "Skeleton props",
  propsWidthDesc:
    "CSS width; numbers are treated as px. In lines mode each line defaults to 100%.",
  propsHeightDesc:
    "CSS height; numbers are treated as px. Overrides the default line height in lines mode.",
  propsLinesDesc:
    "When greater than 0, renders stacked text lines instead of a single block.",
  propsLastLineWidthDesc:
    "Width of the last line when lines > 1, mimicking a natural paragraph ending.",
  propsRestDesc:
    "Root span styles and remaining attributes are forwarded; the component always outputs aria-hidden=\"true\".",
  a11yTitle: "Accessibility",
  a11yItems: [
    "Skeleton always outputs aria-hidden=\"true\" so screen readers skip purely decorative placeholders.",
    "The loading area uses role=\"status\" + aria-busy=\"true\" + aria-live=\"polite\", with visually hidden copy inside the skeleton (such as \"Loading token pipeline description\").",
    "After loading, remove aria-busy and the skeletons and swap in real content; failed requests should show an error and retry rather than an endless skeleton.",
    "The pulse animation uses an opacity keyframe (1.6s) without gradients; under prefers-reduced-motion the animation stops and the static block remains legible.",
    "Match skeleton dimensions closely to the final content layout to reduce jump on load; never fill with fake text or stale data.",
  ],
  dos: [
    "Placehold with block sizes and line counts close to the final content (40×40 square, 2–3 lines of text, shorter last line).",
    "Declare role=\"status\", aria-busy and visually hidden loading copy on the container.",
    "When loading takes more than a few seconds, add a progress note or cancel entry to avoid endless waiting.",
  ],
  donts: [
    "Don't use gradient sweeps, bouncing or high-contrast flashing; keep a low-contrast, gentle pulse.",
    "Don't put real or invented data inside skeletons — replace them directly with real content when loaded.",
    "Don't use large skeletons inside buttons or inputs; Button already has a loading state.",
  ],
};

const zh: typeof en = {
  metaTitle: "Skeleton",
  metaDescription: "加载占位组件，支持单块与多行文本脉冲。",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "Skeleton",
  lead: "加载占位组件，支持单块与多行文本脉冲。",
  demoTitle: "实时示例",
  demoDescription:
    "切换「加载中」，观察骨架与真实内容之间的切换、aria-busy 与读屏状态。",
  switchLoading: "加载中",
  code: `<div role="status" aria-busy={loading} aria-live="polite">
  {loading ? (
    <>
      <span className="vis-visually-hidden">正在加载令牌管线说明</span>
      <Skeleton width={40} height={40} />
      <Skeleton lines={3} />
    </>
  ) : (
    <RealContent />
  )}
</div>`,
  demoHiddenLoading: "正在加载令牌管线说明",
  demoTitleText: "令牌管线",
  demoBodyBefore: "一份 DTCG JSON 生成 CSS 变量、TypeScript、RN 主题与清单。",
  demoBodyBeforeCode: "修改令牌后运行 ",
  demoBodyAfterCode: "，所有产物同步更新。",
  liveLoading: "加载中（骨架占位）",
  liveLoaded: "已载入真实内容",
  statesTitle: "状态",
  stateSingleLineLabel: "单行 · 60%",
  stateMediaBlockLabel: "媒体块 · 160 × 96",
  stateSquareLabel: "方片 · 40 × 40",
  stateText3Label: "文本 · 3 行",
  stateText2Label: "文本 · 2 行（末行 40%）",
  stateTextCustomLabel: "文本 · 自定义行高 16px",
  propsTitle: "Props",
  propsCaption: "Skeleton props",
  propsWidthDesc: "CSS 宽度；数字按 px 处理。lines 模式下每行默认 100%。",
  propsHeightDesc: "CSS 高度；数字按 px 处理。设置后覆盖 lines 的默认行高。",
  propsLinesDesc: "大于 0 时渲染堆叠的文本行，而不是单个方块。",
  propsLastLineWidthDesc: "lines > 1 时最后一行的宽度，模拟段落自然收尾。",
  propsRestDesc: "根 span 的样式与其余属性透传；组件固定输出 aria-hidden=\"true\"。",
  a11yTitle: "无障碍",
  a11yItems: [
    "Skeleton 固定输出 aria-hidden=\"true\"，读屏跳过纯装饰的占位块。",
    "加载区域使用 role=\"status\" + aria-busy=\"true\" + aria-live=\"polite\"，并在骨架内提供视觉隐藏文案（如「正在加载令牌管线说明」）。",
    "载入完成后移除 aria-busy 与骨架，替换为真实内容；失败的请求应显示错误与重试，而不是无限骨架。",
    "脉冲动画使用 opacity 关键帧（1.6s），不依赖渐变；prefers-reduced-motion 下停用动画，静态色块仍清晰可辨。",
    "骨架尺寸尽量贴近真实内容布局，减少载入完成时的跳动；不要用假文字或过期数据填充。",
  ],
  dos: [
    "用与最终内容相近的块尺寸和行数占位（方片 40×40、2–3 行文本、末行缩短）。",
    "在容器上声明 role=\"status\"、aria-busy 与视觉隐藏的加载文案。",
    "加载超过数秒时补充进度说明或取消入口，避免无限等待。",
  ],
  donts: [
    "不要用渐变扫光、弹跳或高对比闪烁；保持低对比的平缓脉冲。",
    "不要在骨架里放真实或编造的数据——载入后直接替换为真实内容。",
    "不要在按钮或输入框内部使用大块骨架；按钮已有 loading 态。",
  ],
};

export const skeletonCopy = { en, "zh-CN": zh };
