# VisibleUI

一个主题，两种模式。VisibleUI 是一套令牌优先的 React 19 组件库与设计系统：29 个可访问组件、单一 DTCG 令牌源（生成 CSS 变量、TypeScript 与 React Native 主题），支持按组件导入与 Next.js App Router。

Visible 统一主题Light / DarkReact 19Base UI 行为层DTCG 2025.10

[浏览组件](#/components/button)[令牌参考](#/foundations/tokens)

197令牌叶子

29核心组件

128对比度校验

2模式 Light / Dark

## 一个主题，两种模式

Light 与 Dark 共用同一套语义令牌，通过 data-mode 切换，Portal 弹层会自动继承最近的模式。组件使用直角、无阴影的平面表面与 1px 边框；切换右上角的模式开关即可查看两种模式。

Lightcanvas #F7F6F4 · accent #696179

界面标题示例无衬线正文与控件标签。

主要操作accent.soft 选中态

Darkcanvas #0E0E0D · accent #A99FC0

界面标题示例无衬线正文与控件标签。

主要操作accent.soft 选中态

## 快速开始

安装令牌与 React 包，在应用入口引入样式，然后把 data-mode 设在 <html> 或任意子树根元素上。Select、Dialog、Tooltip 的 Portal 弹层会自动携带最近祖先的模式。

**终端**

```
pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons
```

**src/Settings.tsx**

```
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="Workspace name" placeholder="Ametrine" />
      <Button>Save changes</Button>
    </div>
  );
}
```

## 包结构

四个可发布包 + 一个私有文档站，pnpm workspace 管理，Changesets 固定版本组。

### `@visible-ui/tokens`

DTCG 令牌源，生成 CSS 变量、TS、RN 主题与清单。

### `@visible-ui/icons`

基于 Lucide 的 24px 图标集与 VisibleMark 标志；已内联、使用 currentColor、默认装饰性。

### `@visible-ui/react`

29 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable 与 NavList / ScrollArea。

### `@visible-ui/native`

由同一令牌源生成的 React Native 主题，无第二份色表。

## 设计约定

### 直角与发丝线

圆角统一为 0，不使用阴影；层次由纸面 / 表面 / 浮起三层底色与 1px 边框表达。

### 单一令牌源

一份 DTCG JSON 投影出 CSS 变量、TypeScript、RN 主题与清单；组件 CSS 不出现任何裸色值。

### Light / Dark 两种模式

同一套语义令牌提供 Light 与 Dark 两种取值，通过 data-mode 切换；不设主题预设。

### 无障碍与质量门禁

焦点、键盘与 ARIA 由 Base UI 原语提供；发布前通过对比度检查、组件单测、axe 与截图基线验证。

## 组件索引

每个组件页都包含实时示例、状态矩阵、Props、无障碍与键盘说明，以及 Do / Don't。

[Button触发操作。四种变体、三档高度、加载态与图标位。](#/components/button)[IconButton只有图标的方形操作按钮，必须提供可访问名称。](#/components/icon-button)[Checkbox复选与不确定态，点击标签即可切换。](#/components/checkbox)[Combobox可搜索的单选/多选组合框，支持异步 loading/错误、标签与清空。](#/components/combobox)[Field可组合表单底座：Field/Fieldset/FieldLabel/FieldControl 与服务端错误、表单库集成。](#/components/field)[NumberField数字步进输入框，支持 min/max、键盘/格式化与 Field 集成。](#/components/number-field)[Select下拉单选，支持键盘、类型查找与空状态。](#/components/select)[Switch即时生效的二元设置开关。](#/components/switch)[TextArea多行文本输入，沿用输入框的字段外壳与校验语义。](#/components/text-area)[TextField单行输入，带标签、说明、错误与前后缀。](#/components/text-field)[Badge等宽标签，六种语义色调与方点/图标位。](#/components/badge)[DataTable数据表组合层：搜索、筛选、排序、分页、选择、密度与空/载/错状态。](#/components/data-table)[Kbd键帽样式，用于快捷键与按键序列。](#/components/kbd)[Table语义化数据表格，发丝网格与等宽数字列。](#/components/table)[Alert页内反馈条，四种色调、动作区与关闭按钮。](#/components/alert)[Card内容容器，组合标题、正文与操作区。](#/components/card)[ScrollArea令牌化滚动容器：直角细滑块、纵向/横向/双向与可变轨道变量。](#/components/scroll-area)[Separator1px 发丝分隔线，水平或垂直。](#/components/separator)[Skeleton加载占位，支持方块与文本行。](#/components/skeleton)[Toast全局 Toast 队列：aria-live、自动关闭、撤销 action 与 promise。](#/components/toast)[Accordion发丝线折叠面板，方向键移动、单项或多项展开。](#/components/accordion)[Link行内文本链接，支持外链图标与读屏提示。](#/components/link)[NavList分组导航列表：编号组标题与引导线、双列索引、当前项强调条与可选 meta。](#/components/nav-list)[Tabs下划线标签页，方向键移动焦点并自动激活。](#/components/tabs)[Dialog模态对话框，带焦点陷阱、Esc 关闭与焦点归还。](#/components/dialog)[Drawer边缘抽屉与底部 Sheet：四向 placement、焦点陷阱与滚动锁。](#/components/drawer)[Menu键盘优先的动作菜单，支持危险项、禁用项与快捷键提示。](#/components/menu)[Popover带交互内容的非模态浮层，直角面板无阴影。](#/components/popover)[Tooltip悬浮或聚焦时的简短说明，Esc 可关闭。](#/components/tooltip)

---

[返回文档索引](/llms.txt)
