# Accordion

折叠面板，用于 FAQ 与分组说明。发丝线列表、衬线之外的中性无衬线问题文字、右侧箭头随展开旋转；基于 Base UI Accordion，并额外提供方向键 / Home / End 的触发器间移动。

## 实时示例

默认只展开一项；点击问题或聚焦后用 ↑ ↓ 移动、Enter / Space 切换。第四项演示禁用状态。

```
<Accordion defaultValue={["tokens"]}>
  <AccordionItem value="tokens">
    <AccordionHeader>
      <AccordionTrigger>令牌从哪里来？</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      唯一事实源是 DTCG JSON，构建脚本生成 CSS / TS / RN / 清单。
    </AccordionPanel>
  </AccordionItem>
</Accordion>
```

## 状态

- **默认收起**: 触发器 aria-expanded="false"，面板不挂载；只渲染问题行。
- **展开**: 面板高度从 0 过渡到 --accordion-panel-height（220ms ease-out），箭头旋转 180° 并转灰紫。
- **单项 / 多项**: 默认单项展开；传入 multiple 与 defaultValue=ab 可同时展开多项。
- **禁用项**: AccordionItem 传 disabled：触发器 native disabled、颜色降为 fg.disabled，方向键跳过。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Accordion · multiple | boolean | false | 是否允许同时展开多项；默认 false（打开新项会收起旧项）。 |
| Accordion · defaultValue / value / onValueChange | string[] | — | 非受控或受控的展开项数组（Base UI 1.10 的 AccordionValue 始终为数组）。 |
| Accordion · orientation / disabled / loopFocus / keepMounted | Base UI Root 属性 | vertical / false / true / false | VisibleUI 自建 roving 的方向键映射（vertical ↑↓ / horizontal ←→）、整体禁用、首尾是否循环焦点、是否保留收起面板的 DOM。Base UI 1.10 按新版 APG 将 loopFocus / orientation 标为弃用；这里的 roving 是 VisibleUI 的刻意增强。 |
| AccordionItem · value / disabled | string \| number / boolean | — | 项的唯一值，以及是否禁用该项。 |
| AccordionHeader · render | ReactElement | — | 标题容器默认渲染 h3；可通过 render={<h2 />} 调整大纲层级。 |
| AccordionTrigger · icon | ReactNode | — | 覆盖右侧装饰图标（默认 ChevronDown，16px，自动旋转）。 |
| AccordionPanel · keepMounted | boolean | false | 收起时是否保留内容 DOM；面板高度使用 --accordion-panel-height 过渡。 |

## 无障碍与键盘

### 无障碍

- AccordionHeader 默认渲染 h3；请按页面大纲选择层级（通过 render 改成 h2 等），不要跳级。
- 触发器是原生 <button>，带 aria-expanded 与 aria-controls；面板通过 aria-labelledby 关联触发器。
- 在 Base UI 1.10 / 新版 APG 的默认 Tab 行为之上，VisibleUI 刻意补充触发器间 roving 焦点：按 orientation 用 ↑ ↓ 或 ← → 移到相邻启用项，Home / End 到首尾；loopFocus=false 时首尾不循环，并自动跳过禁用项。
- Enter / Space 切换当前项；禁用项使用 native disabled，不被激活也不进入方向键序列。
- 面板高度过渡使用 --accordion-panel-height 与 220ms ease-out；prefers-reduced-motion 下停用过渡，直接展开。

### 键盘

- **`Tab`**: 进入 / 离开折叠面板的触发器
- **`↑` + `↓`**: 移动到上一个 / 下一个启用项
- **`Home` + `End`**: 跳到第一个 / 最后一个启用项
- **`Enter` + `Space`**: 展开 / 收起当前项

## Do / Don't

### 推荐

- 用于 FAQ、补充说明、高级设置等用户可以按需阅读的内容。
- 问题写成一句完整、可扫读的短问句或主题句。
- 默认只展开最相关的一项，或用 defaultValue 留空让用户自己选择。

### 避免

- 不要把关键流程或必须阅读的错误信息折叠起来。
- 不要在同一页面嵌套多层 Accordion；需要时改用 Tabs 或独立页面。
- 不要用 Accordion 代替导航菜单；它是内容披露，不是动作列表。

---

[返回文档索引](/llms.txt)
