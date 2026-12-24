# VisibleUI

一个主题，两种模式。直角、发丝线、纸面与暖黑、克制的灰紫强调；衬线标题、无衬线界面与等宽数据。 VisibleUI 以单一 DTCG 令牌源驱动 Web 与 React Native。

Visible 统一主题Light / DarkReact 19Base UI 行为层DTCG 2025.10

[浏览组件](#/components/button)[令牌参考](#/foundations/tokens)

197令牌叶子

27核心组件

128对比度校验

2模式 Light / Dark

## 一个主题，两种模式

Light 与 Dark 是同一套语义令牌的两种取值：暖纸与暖黑对齐，灰紫只做强调，状态色用橄榄、赭石与砖红。没有圆角与阴影，层次只来自表面色阶和 1px 发丝线。切换右上角模式开关，整站与所有浮层即时跟随。

Lightcanvas #F7F6F4 · accent #696179

清晰可见衬线标题、无衬线界面、等宽数据。

主要操作accent.soft 选中态

Darkcanvas #0E0E0D · accent #A99FC0

清晰可见衬线标题、无衬线界面、等宽数据。

主要操作accent.soft 选中态

## 品牌标记 · 叠层 V

四道锐利的 V 形翼带自上而下逐层收窄：最长的顶翼托住轮廓，谷底随层级轻微右移，底端以一笔短斜切收束，让静态图形带一点向前的动势。纯字形、无容器、单色先成立，2:1 宽幅在页眉、图标与放大展示中都保持清晰。

纯字形 · 纸面四道翼带 · 2:1 宽幅 · currentColor

纯字形 · 墨面单色成立，不依赖渐变或阴影

应用图标无圆角纸面方印 · 墨色叠层 V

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

精选 Lucide 图标与 VisibleMark 叠层 V：纯字形、单色先成立、2:1 宽幅。

### `@visible-ui/react`

27 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer 与 DataTable 组合层。

### `@visible-ui/native`

由同一令牌源生成的 React Native 主题，无第二份色表。

## 设计原则

### 直角与发丝线

没有圆角、没有阴影。层次只由纸面 / 表面 / 浮起三层底色与 1px 边框表达，像 Axis 与 Stoa 一样锋利、安静。

### 单一令牌源

一份 DTCG JSON 投影出 CSS 变量、TypeScript、RN 主题与清单；组件 CSS 不出现任何裸色值。

### 统一主题 Visible

只有 Light / Dark 两种模式，暖纸与暖黑对齐，灰紫只做强调；不设主题预设，每种状态只有一种正确表达。

### 行为与质量有据

焦点、键盘与 ARIA 交给 Base UI；对比度门禁、组件单测、axe 与截图基线共同守住发布底线。

## 组件索引

每个组件页都包含实时示例、状态矩阵、Props、无障碍与键盘说明，以及 Do / Don't。

[Field可组合表单底座：Field/Fieldset/FieldLabel/FieldControl 与服务端错误、表单库集成。](#/components/field)[Button触发操作。四种变体、三档高度、加载态与图标位。](#/components/button)[IconButton只有图标的方形操作按钮，必须提供可访问名称。](#/components/icon-button)[Link行内文本链接，支持外链图标与读屏提示。](#/components/link)[TextField单行输入，带标签、说明、错误与前后缀。](#/components/text-field)[TextArea多行文本输入，沿用输入框的字段外壳与校验语义。](#/components/text-area)[Select下拉单选，支持键盘、类型查找与空状态。](#/components/select)[Combobox可搜索的单选/多选组合框，支持异步 loading/错误、标签与清空。](#/components/combobox)[NumberField数字步进输入框，支持 min/max、键盘/格式化与 Field 集成。](#/components/number-field)[Checkbox复选与不确定态，点击标签即可切换。](#/components/checkbox)[Switch即时生效的二元设置开关。](#/components/switch)[Badge锐利等宽标签，六种语义色调与方点/图标位。](#/components/badge)[Kbd键帽样式，用于快捷键与按键序列。](#/components/kbd)[Table语义化数据表格，发丝网格与等宽数字列。](#/components/table)[DataTable数据表组合层：搜索、筛选、排序、分页、选择、密度与空/载/错状态。](#/components/data-table)[Alert页内反馈条，四种色调、动作区与关闭按钮。](#/components/alert)[Toast全局 Toast 队列：aria-live、自动关闭、撤销 action 与 promise。](#/components/toast)[Card内容容器，组合标题、正文与操作区。](#/components/card)[Separator1px 发丝分隔线，水平或垂直。](#/components/separator)[Skeleton安静的加载占位，支持方块与文本行。](#/components/skeleton)[Popover带交互内容的非模态浮层，直角面板无阴影。](#/components/popover)[Menu键盘优先的动作菜单，支持危险项、禁用项与快捷键提示。](#/components/menu)[Accordion发丝线折叠面板，方向键移动、单项或多项展开。](#/components/accordion)[Tabs下划线标签页，方向键移动焦点并自动激活。](#/components/tabs)[Dialog模态对话框，带焦点陷阱、Esc 关闭与焦点归还。](#/components/dialog)[Drawer边缘抽屉与底部 Sheet：四向 placement、焦点陷阱与滚动锁。](#/components/drawer)[Tooltip悬浮或聚焦时的简短说明，Esc 可关闭。](#/components/tooltip)

---

[返回文档索引](/llms.txt)
