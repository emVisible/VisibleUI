# Pagination

分页控件：上一页/下一页、页码按钮、省略号、aria-current 与本地化标签，支持受控或非受控。

PLATE 33PaginationWEB · REACT 19

十二页的页码、当前页与边界控制。#pagination

## 实时示例

点击页码或上一页/下一页；当前页以 aria-current 标记并显示在状态行中。

## 状态

- **第一页**
- **中间页**
- **最后一页**
- **更多邻页**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| page / defaultPage | number | 1 | 受控当前页或非受控初始页。 |
| totalPages | number | — | 总页数；为 0 时不渲染。 |
| onPageChange | (page) => void | — | 以限制后的新页码回调。 |
| siblingCount | number | 1 | 当前页两侧显示的页码数量。 |
| label / previousLabel / nextLabel / getPageLabel | string / function | — | 本地化标签；默认来自 VisibleUIProvider 文案。 |

## 无障碍与键盘

### 无障碍

- 外层为名为 Pagination / 分页 的 nav 地标，内部是原生按钮，保持正常 Tab 顺序。
- 当前页按钮带 aria-current="page" 与 data-active 视觉强调。
- 首页/末页时上一页/下一页按钮禁用，并使用本地化 aria-label。
- 省略号为装饰性 span（aria-hidden）；页码按钮按语言朗读「第 N 页」/「Page N」。

## Do / Don't

### 推荐

- 用于有稳定每页数量的长结果集。
- 紧凑布局保持 siblingCount 为 1。
- 通过 Provider 或 props 提供翻译文案。

### 避免

- 只有一页时不要渲染分页。
- 不要把它当作多步表单的步骤指示。
- 不要省略当前页的 aria-current 标记。

---

[返回文档索引](/zh/llms.txt)
