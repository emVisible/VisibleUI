# Breadcrumb

层级导航路径：带名称的 nav 地标、有序列表、当前页标记，以及对路由友好的链接与自定义分隔符。

PLATE 28BreadcrumbWEB · REACT 19

四级路径，最后一项为当前页。#breadcrumb

## 实时示例

祖先项是链接；最后一项标记 aria-current=page 且不可聚焦。

## 状态

- **默认**
- **自定义分隔符**
- **路由渲染**
- **仅当前页**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | string | — | 导航地标名称；默认来自 Provider 文案。 |
| BreadcrumbLink · href / current | string / boolean | — | 链接目标，或当前页 aria-current=page。 |
| BreadcrumbLink · render | ReactElement | — | 自定义链接元素（路由 Link），接收合并后的 props。 |
| BreadcrumbSeparator · children | ReactNode | "/" | 装饰性分隔符，aria-hidden。 |
| …rest | HTMLAttributes | — | 透传到 nav、列表项与链接。 |

## 无障碍与键盘

### 无障碍

- 外层为有名称的 nav 地标（中文「面包屑导航」，英文 Breadcrumb）。
- 最后一项使用 aria-current="page" 并以文本渲染，不是链接。
- 分隔符标记 aria-hidden，不进入 Tab 顺序。
- 链接保持普通 a 元素（或通过 render 提供路由元素），保留浏览器焦点与右键行为。

## Do / Don't

### 推荐

- 路径保持简短并反映真实层级。
- 使用句式大小写，只为祖先页面提供链接。
- 通过 render 传入路由链接避免整页刷新。

### 避免

- 不要用它做分步向导——改用 Tabs 或专门步骤条。
- 不要把当前页也做成链接。
- 不要使用没有文字标签的纯图标路径。

---

[返回文档索引](/zh/llms.txt)
