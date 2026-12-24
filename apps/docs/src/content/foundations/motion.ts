const en = {
  metaTitle: "Motion",
  metaDescription: "140–320ms durations, three easing curves and reduced-motion support.",
  eyebrow: "FOUNDATIONS · MOTION",
  title: "Motion",
  lead: "140–320ms durations and three easing curves, with respect for reduced-motion preferences.",
  durations: [
    { key: "instant", label: "Instant", usage: "Use when state changes need no transition" },
    { key: "fast", label: "Fast", usage: "Hover, press, focus ring and color transitions" },
    { key: "base", label: "Base", usage: "Dropdowns, popovers and dialog enter/exit" },
    { key: "slow", label: "Slow", usage: "Larger layout expansion or page-level transitions" },
  ],
  durationsTitle: "Durations",
  durationsDescription:
    "motion.duration.* tokens control transition and animation durations uniformly.",
  easings: [
    { key: "out", usage: "Enter, exit and movement; preferred default" },
    { key: "standard", usage: "Micro-interactions such as color, border and background" },
    { key: "inOut", usage: "On-screen back-and-forth, expand and collapse" },
  ],
  easingsTitle: "Easing",
  easingsDescription:
    "Three cubic-bezier curves cover entry, micro-interactions and round trips. Each curve card plots live from the token value.",
  easeCurveAriaLabel: (key: string) => `motion.ease.${key} curve`,
  demoTitle: "Transition demo",
  demoDescription:
    "Hover or keyboard-focus the cards to feel the three durations. VisibleUI components use the same rhythm across all styles: 140ms for color changes, 220ms for overlays, 320ms for large layout.",
  reducedMotionBefore: "Under ",
  reducedMotionAfter:
    ", the library shortens transitions to 0.01ms and disables loading spinner animations.",
  rulesTitle: "Usage rules",
  dos: [
    "Transition only opacity, transform and color to avoid layout jank.",
    "Overlays use fade-in plus movement of 4px or less, within 220ms; no scaling or bounce.",
    "Provide fallbacks for reduced-motion preferences and keep loading states readable with aria-busy.",
  ],
  donts: [
    "Don't use bounce, scaling or entrance animations longer than 320ms.",
    "Don't block actions with motion or make users wait for animations to finish.",
    "Don't make motion the only carrier of critical information.",
  ],
};

const zh: typeof en = {
  metaTitle: "动效",
  metaDescription: "140–320ms 时长、三条缓动曲线与减少动效支持。",
  eyebrow: "FOUNDATIONS · MOTION",
  title: "动效",
  lead: "140–320ms 的时长与三条缓动曲线，并尊重减少动效偏好。",
  durations: [
    { key: "instant", label: "即时", usage: "状态切换不需要过渡时使用" },
    { key: "fast", label: "快速", usage: "悬停、按下、焦点环与颜色过渡" },
    { key: "base", label: "基础", usage: "下拉、气泡与对话框进出场" },
    { key: "slow", label: "较慢", usage: "较大布局展开或页面级过渡" },
  ],
  durationsTitle: "时长",
  durationsDescription: "令牌 motion.duration.* 统一控制过渡与动画时长。",
  easings: [
    { key: "out", usage: "进入、退出与位移；默认优先" },
    { key: "standard", usage: "颜色、边框与背景等微交互" },
    { key: "inOut", usage: "屏内往返、展开与收起" },
  ],
  easingsTitle: "缓动",
  easingsDescription: "三条 cubic-bezier 曲线覆盖进入、微交互与往返。曲线卡片按令牌值实时绘制。",
  easeCurveAriaLabel: (key: string) => `motion.ease.${key} 曲线`,
  demoTitle: "过渡示例",
  demoDescription:
    "把指针悬停或键盘聚焦在卡片上，感受三档时长。VisibleUI 组件在全部样式中使用同样的节奏：140ms 换色、220ms 浮层、320ms 大布局。",
  reducedMotionBefore: "在 ",
  reducedMotionAfter: " 下，组件库把过渡缩短至 0.01ms 并停用加载旋转动画。",
  rulesTitle: "使用规则",
  dos: [
    "只过渡 opacity、transform 与颜色，避免触发布局抖动。",
    "浮层用淡入 + 4px 以内位移，时长不超过 220ms；不做缩放或回弹。",
    "为减少动效偏好提供降级，加载态保留可读的 aria-busy。",
  ],
  donts: [
    "不做弹跳、缩放或超过 320ms 的入场动画。",
    "不用动效阻塞操作，或让用户等待动画结束才能继续。",
    "不让动效成为唯一的关键信息载体。",
  ],
};

export const motionCopy = { en, "zh-CN": zh };
