import type { P0Copy } from "./p0-types";

const en: P0Copy = {
  metaTitle: "RadioGroup",
  metaDescription: "Single-choice control group with roving focus, Field semantics and an optional RadioCard variant.",
  eyebrow: "COMPONENTS · FORMS",
  title: "RadioGroup",
  lead: "Mutually exclusive options built on Base UI RadioGroup, with Field label/description/error wiring and an optional RadioCard surface.",
  specimenCaption: "Horizontal options and RadioCard billing choices in one plate.",
  demoTitle: "Playground",
  demoDescription: "Pick a plan; arrow keys move between options and the label toggles selection.",
  demoLabel: "RadioGroup example",
  code: `<RadioGroup label="Plan" value={plan} onValueChange={setPlan}>
  <RadioGroupItem value="free" label="Free" />
  <RadioGroupItem value="team" label="Team" />
</RadioGroup>`,
  statesTitle: "States",
  stateLabels: ["Default", "RadioCard", "Disabled", "Error"],
  demo: {
    plan: "Plan", planHelp: "Change this later in billing.", free: "Free", freeHelp: "For personal projects",
    team: "Team", teamHelp: "Shared workspaces and roles", enterprise: "Enterprise", enterpriseHelp: "SSO and audit logs",
    selectedPrefix: "Selected: ", monthly: "Monthly", monthlyHelp: "Flexible, cancel anytime", yearly: "Yearly", yearlyHelp: "Save 20% with annual billing",
    error: "Choose a plan to continue.",
  },
  propsTitle: "Props", propsCaption: "RadioGroup props",
  props: [
    { name: "label / description / error", type: "ReactNode", description: "Field wrapper copy; error replaces description and sets aria-invalid." },
    { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Layout direction of the group." },
    { name: "value / defaultValue / onValueChange", type: "string / string / function", description: "Controlled or uncontrolled selection." },
    { name: "disabled / required", type: "boolean", default: "false", description: "Disables all items or marks the group required." },
    { name: "RadioGroupItem · label / description", type: "ReactNode", description: "Visible label and helper text; label is the accessible name." },
    { name: "RadioCard · label / description / children", type: "ReactNode", description: "Card variant with the same Radio primitive and checked styling." },
  ],
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    "role=radiogroup with label and optional description/error wired through aria-labelledby / aria-describedby.",
    "Arrow keys move and select the next/previous option, like native radio groups.",
    "The visible label toggles selection on pointer click; disabled options stay out of the tab order.",
    "Selected state is conveyed by a filled square and inner mark, never colour alone.",
  ],
  dos: ["Use RadioGroup for two to five mutually exclusive choices.", "Keep labels short and put explanation in description.", "Use RadioCard when each option needs a short benefit line."],
  donts: ["Don't use it for on/off settings — use Switch.", "Don't use it for independent choices — use Checkbox.", "Don't remove the visible label in favour of placeholder-only text."],
};

const zh: P0Copy = {
  metaTitle: "RadioGroup",
  metaDescription: "单选组：方向键漫游焦点、Field 语义，并提供可选的 RadioCard 卡片形态。",
  eyebrow: "COMPONENTS · FORMS",
  title: "RadioGroup",
  lead: "基于 Base UI RadioGroup 的互斥选项组，接入 Field 标签/描述/错误，并提供可选的 RadioCard 卡片形态。",
  specimenCaption: "同一画板展示横向选项与 RadioCard 计费方式。",
  demoTitle: "实时示例",
  demoDescription: "选择方案；方向键在选项间移动，点击标签也可切换。",
  demoLabel: "RadioGroup 示例",
  code: `<RadioGroup label="方案" value={plan} onValueChange={setPlan}>
  <RadioGroupItem value="free" label="免费版" />
  <RadioGroupItem value="team" label="团队版" />
</RadioGroup>`,
  statesTitle: "状态",
  stateLabels: ["默认", "RadioCard", "禁用", "错误"],
  demo: {
    plan: "方案", planHelp: "之后可在计费中修改。", free: "免费版", freeHelp: "个人项目使用",
    team: "团队版", teamHelp: "共享工作区与角色", enterprise: "企业版", enterpriseHelp: "SSO 与审计日志",
    selectedPrefix: "当前选择：", monthly: "按月", monthlyHelp: "灵活，随时取消", yearly: "按年", yearlyHelp: "年付节省 20%",
    error: "请选择一个方案后继续。",
  },
  propsTitle: "Props", propsCaption: "RadioGroup 参数",
  props: [
    { name: "label / description / error", type: "ReactNode", description: "Field 外壳文案；error 会替换 description 并设置 aria-invalid。" },
    { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "组的排列方向。" },
    { name: "value / defaultValue / onValueChange", type: "string / string / function", description: "受控或非受控选择值。" },
    { name: "disabled / required", type: "boolean", default: "false", description: "禁用全部选项或标记必填。" },
    { name: "RadioGroupItem · label / description", type: "ReactNode", description: "可见标签与说明；标签即无障碍名称。" },
    { name: "RadioCard · label / description / children", type: "ReactNode", description: "卡片形态，复用同一 Radio 原语与选中态样式。" },
  ],
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "role=radiogroup，标签与可选描述/错误通过 aria-labelledby / aria-describedby 关联。",
    "方向键移动并选中相邻选项，行为与原生单选组一致。",
    "点击可见标签可切换选择；禁用选项不进入 Tab 顺序。",
    "选中状态由实心方块与内部标记表达，不只依赖颜色。",
  ],
  dos: ["两到五个互斥选择时使用 RadioGroup。", "标签保持简短，解释放到 description。", "每个选项需要一句收益说明时使用 RadioCard。"],
  donts: ["开/关型设置不要用它——改用 Switch。", "相互独立的多选不要用它——改用 Checkbox。", "不要省掉可见标签只留占位文案。"],
};
export const radioGroupCopy = { en, "zh-CN": zh };
