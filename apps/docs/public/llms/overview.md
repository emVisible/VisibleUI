# VisibleUI

一个主题，两种模式。VisibleUI 是一套令牌优先的 React 19 组件库与设计系统：29 个可访问组件、单一 DTCG 令牌源（生成 CSS 变量、TypeScript 与 React Native 主题），支持按组件导入与 Next.js App Router。

Visible 统一主题Light / DarkReact 19Base UI 行为层DTCG 2025.10

[快速开始](#/start/quick-start)[浏览组件](#/start/components)

197令牌叶子

29核心组件

128对比度校验

2模式 Light / Dark

## 设计约定

### 直角与发丝线

圆角统一为 0，不使用阴影；层次由纸面 / 表面 / 浮起三层底色与 1px 边框表达。

### 单一令牌源

一份 DTCG JSON 投影出 CSS 变量、TypeScript、RN 主题与清单；组件 CSS 不出现任何裸色值。

### Light / Dark 两种模式

同一套语义令牌提供 Light 与 Dark 两种取值，通过 data-mode 切换；不设主题预设。

### 无障碍与质量门禁

焦点、键盘与 ARIA 由 Base UI 原语提供；发布前通过对比度检查、组件单测、axe 与截图基线验证。

## 开始使用

按顺序完成安装与第一个组件，或直接按领域查找组件。

[安装环境要求、包安装、样式引入、包结构与 Next.js / RSC 说明。](#/start/installation)[快速开始第一个组件、Light / Dark 模式、按需导入、文案覆写与 React Native 主题。](#/start/quick-start)[组件索引29 个组件按领域分组的入口与摘要。](#/start/components)

---

[返回文档索引](/llms.txt)
