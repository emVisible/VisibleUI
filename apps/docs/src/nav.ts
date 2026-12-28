export interface NavItem {
  slug: string;
  label: string;
  keywords: string;
  summary?: string;
}

export interface NavGroup {
  title: string;
  /** Sidebar layout: items per row. @default 1 */
  columns?: 1 | 2;
  items: NavItem[];
}

const gettingStarted: NavItem[] = [
  {
    slug: "overview",
    label: "简介",
    keywords: "introduction intro 简介 概览 介绍 开始 index 特性",
    summary: "VisibleUI 是什么、核心数据与设计约定。",
  },
  {
    slug: "start/quick-start",
    label: "快速开始",
    keywords: "quick start 快速开始 安装 installation install 环境 node pnpm react 样式 css 包结构 next rsc 用法 usage 主题 模式 data-mode provider 文案 react native 按需导入",
    summary: "环境、安装、样式引入、第一个组件、模式、按需导入与文案覆写。",
  },
  {
    slug: "start/desktop",
    label: "桌面端",
    keywords: "desktop electron tauri windows linux macos 桌面 webview 壳 平台矩阵 平台支持",
    summary: "用 Electron / Tauri 壳承载 Web 组件：接入步骤、安全基线、平台支持矩阵与验证状态。",
  },
  {
    slug: "start/style-prompt",
    label: "风格提示词",
    keywords:
      "风格 提示词 prompt ai vibe coding 规范 沿用 style 指南 merge 合入 main 设计 提示词",
    summary: "把 VisibleUI 的视觉语法、组件契约与合入规格交给 AI 的完整/精简提示词。",
  },
];

const foundations: NavItem[] = [
  {
    slug: "foundations/colors",
    label: "颜色",
    keywords: "colors color 色板 语义色 对比度 contrast light dark",
    summary: "语义色随模式切换，primitive 色板与对比度门禁。",
  },
  {
    slug: "foundations/typography",
    label: "字体排印",
    keywords: "typography font 字体 字号 行高 字重 serif sans mono",
    summary: "衬线、无衬线、等宽三栈与字号/行高/字重阶梯。",
  },
  {
    slug: "foundations/icons",
    label: "图标",
    keywords: "icons icon svg 图标 图标库 visible icons 符号 symbol 线性 stroke",
    summary: "Visible Icons：72 个自有线性图标，24 网格、1.5px 描边、0 圆角，以及 VisibleMark。",
  },
  {
    slug: "foundations/motion",
    label: "动效",
    keywords: "motion animation duration easing 动画 过渡 时长 缓动",
    summary: "时长、缓动曲线与减少动效原则。",
  },
  {
    slug: "foundations/tokens",
    label: "令牌",
    keywords: "tokens dtcg variables css 变量 manifest 生成 管线",
    summary: "DTCG 单一令牌源、生成管线与完整令牌目录。",
  },
  {
    slug: "foundations/contracts",
    label: "契约",
    keywords: "contracts architecture layer slots 契约 白盒 组合 变量 文案 i18n rsc 导出",
    summary: "白盒组合、CSS 级联层/组件变量、文案覆写、按需导入与 RSC 边界。",
  },
  {
    slug: "foundations/theming",
    label: "主题",
    keywords: "theming theme brand density data-density data-shape shadow accent 品牌 密度 圆角 阴影 主题 换肤",
    summary: "Theme Contract v1：Visible 默认、品牌覆盖变量、compact 密度、soft 形状与可选阴影。",
  },
];

const actions: NavItem[] = [
  {
    slug: "components/button",
    label: "Button",
    keywords: "按钮 主操作 次要 幽灵 危险 加载 button action",
    summary: "触发操作。四种变体、三档高度、加载态与图标位。",
  },
  {
    slug: "components/icon-button",
    label: "IconButton",
    keywords: "图标按钮 icon button 方形 工具条 可访问名称",
    summary: "只有图标的方形操作按钮，必须提供可访问名称。",
  },
];

const forms: NavItem[] = [
  {
    slug: "components/checkbox",
    label: "Checkbox",
    keywords: "复选框 checkbox 勾选 不确定 indeterminate 多选",
    summary: "复选与不确定态，点击标签即可切换。",
  },
  {
    slug: "components/combobox",
    label: "Combobox",
    keywords: "combobox autocomplete 组合框 搜索 多选 异步 chips 标签 输入",
    summary: "可搜索的单选/多选组合框，支持异步 loading/错误、标签与清空。",
  },
  {
    slug: "components/field",
    label: "Field",
    keywords: "field fieldset 表单 字段 底座 校验 错误 描述 fieldset legend",
    summary: "可组合表单底座：Field/Fieldset/FieldLabel/FieldControl 与服务端错误、表单库集成。",
  },
  {
    slug: "components/number-field",
    label: "NumberField",
    keywords: "number field 数字 步进 数值 格式化 输入 表单 预算 席位",
    summary: "数字步进输入框，支持 min/max、键盘/格式化与 Field 集成。",
  },
  {
    slug: "components/radio-group",
    label: "RadioGroup",
    keywords: "radio radiogroup 单选 选择 选项 表单 卡片",
    summary: "互斥单选组，方向键切换、Field 语义与可选 RadioCard。",
  },
  {
    slug: "components/select",
    label: "Select",
    keywords: "下拉选择 select combobox 选项 列表 表单",
    summary: "下拉单选，支持键盘、类型查找与空状态。",
  },
  {
    slug: "components/slider",
    label: "Slider",
    keywords: "slider 滑块 范围 range 数值 拖动 表单",
    summary: "单值或范围滑块，键盘步进、拖动与数值读数。",
  },
  {
    slug: "components/switch",
    label: "Switch",
    keywords: "开关 switch 切换 设置 二元 启用",
    summary: "即时生效的二元设置开关。",
  },
  {
    slug: "components/text-area",
    label: "TextArea",
    keywords: "多行文本 textarea 表单 文本域 描述",
    summary: "多行文本输入，沿用输入框的字段外壳与校验语义。",
  },
  {
    slug: "components/text-field",
    label: "TextField",
    keywords: "输入框 input 表单 文本 字段 错误 前后缀",
    summary: "单行输入，带标签、说明、错误与前后缀。",
  },
];

const dataDisplay: NavItem[] = [
  {
    slug: "components/badge",
    label: "Badge",
    keywords: "徽标 标签 badge 状态 色调 方点 等宽",
    summary: "等宽标签，六种语义色调与方点/图标位。",
  },
  {
    slug: "components/avatar",
    label: "Avatar",
    keywords: "avatar 头像 首字母 图片 回退 身份",
    summary: "头像：图片、首字母或自定义回退，支持明确的 alt 语义。",
  },
  {
    slug: "components/chart",
    label: "Chart",
    keywords: "chart charts 图表 折线 面积 柱状 环形 sparkline line area bar donut skia 性能 可视化",
    summary: "两级图表 API：基础预设与可组合高级原语；Web SVG/Canvas 与 React Native Skia v3。",
  },
  {
    slug: "components/code-block",
    label: "CodeBlock",
    keywords: "code codeblock 代码 代码块 高亮 highlight 复制 copy 语法",
    summary: "带语法高亮、复制按钮与复制反馈的代码块。",
  },
  {
    slug: "components/data-table",
    label: "DataTable",
    keywords: "datatable data table 数据表 排序 筛选 分页 选择 密度 组合 工具栏",
    summary: "数据表组合层：搜索、筛选、排序、分页、选择、密度与空/载/错状态。",
  },
  {
    slug: "components/kbd",
    label: "Kbd",
    keywords: "键盘 快捷键 按键 kbd keycap shortcut 键帽",
    summary: "键帽样式，用于快捷键与按键序列。",
  },
  {
    slug: "components/table",
    label: "Table",
    keywords: "表格 table 数据 列表 行 列 caption numeric",
    summary: "语义化数据表格，发丝网格与等宽数字列。",
  },
];

const feedbackLayout: NavItem[] = [
  {
    slug: "components/alert",
    label: "Alert",
    keywords: "提示 警告 通知 alert banner 反馈 关闭",
    summary: "页内反馈条，四种色调、动作区与关闭按钮。",
  },
  {
    slug: "components/empty-state",
    label: "EmptyState",
    keywords: "empty 空状态 占位 无数据 空列表 反馈",
    summary: "结构化空状态：图标、标题、说明与操作区。",
  },
  {
    slug: "components/progress",
    label: "Progress",
    keywords: "progress 进度 进度条 加载 完成 indeterminate",
    summary: "确定/不确定进度条：标签、百分比与语义色调。",
  },
  {
    slug: "components/card",
    label: "Card",
    keywords: "卡片 card 容器 面板 标题 页脚",
    summary: "内容容器，组合标题、正文与操作区。",
  },
  {
    slug: "components/scroll-area",
    label: "ScrollArea",
    keywords: "scroll scrollbar 滚动 滚动条 滚动区域 overflow scrollarea 滑块",
    summary: "令牌化滚动容器：直角细滑块、纵向/横向/双向与可变轨道变量。",
  },
  {
    slug: "components/separator",
    label: "Separator",
    keywords: "分隔线 分割线 divider rule hairline 布局",
    summary: "1px 发丝分隔线，水平或垂直。",
  },
  {
    slug: "components/skeleton",
    label: "Skeleton",
    keywords: "骨架屏 加载 loading placeholder skeleton 占位",
    summary: "加载占位，支持方块与文本行。",
  },
  {
    slug: "components/toast",
    label: "Toast",
    keywords: "toast 通知 提示 反馈 live region 撤销 队列 promise",
    summary: "全局 Toast 队列：aria-live、自动关闭、撤销 action 与 promise。",
  },
];

const navigationDisclosure: NavItem[] = [
  {
    slug: "components/breadcrumb",
    label: "Breadcrumb",
    keywords: "breadcrumb 面包屑 路径 层级 导航 当前页",
    summary: "层级导航路径：aria-current、自定义分隔符与路由链接。",
  },
  {
    slug: "components/accordion",
    label: "Accordion",
    keywords: "折叠 手风琴 faq accordion 展开 收起",
    summary: "发丝线折叠面板，方向键移动、单项或多项展开。",
  },
  {
    slug: "components/link",
    label: "Link",
    keywords: "链接 文本 行内 external 外链 anchor 下划线",
    summary: "行内文本链接，支持外链图标与读屏提示。",
  },
  {
    slug: "components/nav-list",
    label: "NavList",
    keywords: "nav navigation 导航 侧栏 sidebar 目录 列表 navlist 分组",
    summary: "分组导航列表：编号组标题与引导线、双列索引、当前项强调条与可选 meta。",
  },
  {
    slug: "components/tabs",
    label: "Tabs",
    keywords: "标签页 tabs 切换 面板 选项卡 键盘 下划线",
    summary: "下划线标签页，方向键移动焦点并自动激活。",
  },
  {
    slug: "components/pagination",
    label: "Pagination",
    keywords: "pagination 分页 页码 上一页 下一页 省略号",
    summary: "分页导航：受控/非受控页码、省略号与本地化标签。",
  },
];

const overlays: NavItem[] = [
  {
    slug: "components/dialog",
    label: "Dialog",
    keywords: "对话框 弹窗 modal dialog 焦点 Esc 遮罩",
    summary: "模态对话框，带焦点陷阱、Esc 关闭与焦点归还。",
  },
  {
    slug: "components/drawer",
    label: "Drawer",
    keywords: "drawer sheet 抽屉 侧边 面板 底部 浮层 模态 滑动",
    summary: "边缘抽屉与底部 Sheet：四向 placement、焦点陷阱与滚动锁。",
  },
  {
    slug: "components/menu",
    label: "Menu",
    keywords: "菜单 动作 menu 下拉 dropdown 危险项 快捷键",
    summary: "键盘优先的动作菜单，支持危险项、禁用项与快捷键提示。",
  },
  {
    slug: "components/popover",
    label: "Popover",
    keywords: "浮层 气泡 弹出 popover 筛选 非模态",
    summary: "带交互内容的非模态浮层，直角面板无阴影。",
  },
  {
    slug: "components/tooltip",
    label: "Tooltip",
    keywords: "提示气泡 tooltip 悬浮 hover 聚焦 说明",
    summary: "悬浮或聚焦时的简短说明，Esc 可关闭。",
  },
];

const patterns: NavItem[] = [
  {
    slug: "patterns",
    label: "模式",
    keywords:
      "patterns 模式 设置页 settings 表单错误 form errors 确认 撤销 confirm undo 表格工具栏 table toolbar 登录 auth 表格 CRUD 主题切换 theme switch TanStack",
    summary: "八个真实任务页，用 Tabs 切换设置、表单、确认撤销、表格工具栏、登录安全、成员 CRUD、主题切换与 TanStack 网格。",
  },
];

export const navGroups: NavGroup[] = [
  { title: "开始", items: gettingStarted },
  { title: "Foundations 基础", columns: 2, items: foundations },
  { title: "组件 · 操作", columns: 2, items: actions },
  { title: "组件 · 表单", columns: 2, items: forms },
  { title: "组件 · 数据展示", columns: 2, items: dataDisplay },
  { title: "组件 · 反馈与布局", columns: 2, items: feedbackLayout },
  { title: "组件 · 导航与披露", columns: 2, items: navigationDisclosure },
  { title: "组件 · 浮层", columns: 2, items: overlays },
  { title: "Patterns 模式", items: patterns },
];

export const allNavItems = navGroups.flatMap((group) => group.items);

export const componentNavItems = allNavItems.filter((item) =>
  item.slug.startsWith("components/")
);

export function findNavItem(slug: string): NavItem | undefined {
  return allNavItems.find((item) => item.slug === slug);
}
