# Table

结构化数据表格，纯语义化原生 table + 自有直角样式：1px 发丝网格、等宽大写表头、numeric 列右对齐等宽数字、caption 置于底部说明数据。v0.2 不含排序、分页与虚拟滚动。

## 实时示例

切换状态筛选，表格行与底部状态同步更新；表格可横向滚动时通过 wrapperLabel 成为可聚焦区域。

```
<Table wrapperLabel="构建产物">
  <TableCaption>示例数据，非真实构建结果。</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">产物</TableHead>
      <TableHead scope="col">类型</TableHead>
      <TableHead scope="col" numeric>大小</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>tokens.css</TableCell>
      <TableCell>CSS</TableCell>
      <TableCell numeric>4.0 kB</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## 状态

基础 · 表头与三行数据

| 令牌 | 类型 | 数量 |
| --- | --- | --- |
| font.size | dimension | 11 |
| layer | number | 5 |
| shadow | shadow | 1 |

空状态 · colSpan 提示

| 产物 | 状态 |
| --- | --- |
| 没有匹配「已归档」的记录 |  |

带 caption 与行表头

| 直角令牌 | 6 |
| --- | --- |
| 状态色 | 4 |

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Table · wrapperClassName | string | — | 横向滚动包装容器的样式类。 |
| Table · wrapperLabel | string | — | 提供后包装容器成为可聚焦的 region（role="region"、aria-label、tabIndex=0），便于键盘横向滚动宽表。 |
| Table · …rest | TableHTMLAttributes<HTMLTableElement> | — | 原生 table 属性透传到 <table>。 |
| TableHeader / TableBody / TableFooter | HTMLAttributes<HTMLTableSectionElement> | — | 对应 thead / tbody / tfoot。 |
| TableRow | HTMLAttributes<HTMLTableRowElement> | — | 对应 tr。 |
| TableHead · numeric | boolean | false | 右对齐并使用等宽数字；其余 th 属性（scope 等）原样透传。 |
| TableCell · numeric | boolean | false | 右对齐等宽数字；支持 colSpan 等原生 td 属性。 |
| TableCaption | HTMLAttributes<HTMLTableCaptionElement> | — | 底部说明文字（caption-side: bottom），同时作为表格的可访问名称。 |

## 无障碍与键盘

### 无障碍

- 渲染原生 table / thead / tbody / tfoot / tr / th / td，读屏自动获得 table、row、columnheader、cell 等角色与行列关系。
- TableCaption 放在底部说明数据口径，同时作为表格的可访问名称（优先于 aria-label）。
- 表头单元格传 scope="col"，行表头传 scope="row"，复杂表格也保持行列语义清晰。
- numeric 只改变对齐与等宽字体，不改变文本内容；数字仍按原样朗读。
- 传 wrapperLabel 时，横向滚动容器成为可聚焦 region，键盘用户可聚焦后用方向键滚动宽表；表格无排序/分页交互，因此不添加多余按钮或 tabIndex。

### 键盘

- **`Tab`**: 聚焦可滚动表格区域（传入 wrapperLabel 时）
- **`←` + `→`**: 在可聚焦区域内横向滚动宽表

## Do / Don't

### 推荐

- 用 caption 说明数据来源或口径，用 scope 标明列表头与行表头。
- 数值、大小、计数等列使用 numeric，让小数点与位数纵向对齐。
- 宽表传入 wrapperLabel，让键盘用户也能横向滚动。

### 避免

- 不要用 Table 做页面布局或卡片栅格——那是布局容器的职责。
- 不要在单元格里堆叠整段说明或操作菜单；把主要信息放前两列，次要操作另设入口。
- 不要在大数据量场景硬用静态表格；排序、分页、虚拟滚动留给后续版本或专门组件。

---

[返回文档索引](/llms.txt)
