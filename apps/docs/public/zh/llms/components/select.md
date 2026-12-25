# Select

下拉单选控件，支持键盘、类型查找与空状态。

## 实时示例

点击或用键盘打开列表；试试方向键高亮、Enter 选择、Esc 关闭与字母键查找。

```
<Select
  label="字体栈"
  description="用于正文与界面文字。"
  placeholder="选择字体栈"
  options={options}
  value={value}
  onValueChange={setValue}
/>
```

## 状态

- **默认 · 占位**
- **已选值**
- **sm · 32px**
- **带说明**
- **错误**
- **禁用**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Select · portalContainer | PortalContainer | document.body | 可选的 Portal 挂载目标（HTMLElement、ShadowRoot、ref 或 null），默认挂载到 document.body。 |
| options | { value: string; label: ReactNode; disabled?: boolean }[] | — | 选项列表；空数组时显示 emptyMessage。 |
| value / defaultValue | string \| null | — | 受控 / 非受控值；null 显示 placeholder。 |
| onValueChange | (value: string \| null) => void | — | 选中项变化时回调，参数为选项 value。 |
| placeholder | ReactNode | — | 未选择时触发器内的提示文字。 |
| label | ReactNode | — | 字段标签，通过 htmlFor 关联触发器。 |
| description / error | ReactNode | — | 说明或错误，经 aria-describedby 关联；错误时设置 aria-invalid。 |
| size | "sm" \| "md" | "md" | 触发器高度 32 / 36px。 |
| disabled / required | boolean | — | 禁用或必填状态。 |
| name | string | — | 表单字段名（Base UI 会渲染隐藏 input 参与提交）。 |
| aria-label / aria-labelledby | string | — | 没有可见 label 时提供可访问名称。 |
| className / triggerClassName | string | — | 分别作用于外层字段容器与触发器按钮。 |
| side | "top" \| "bottom" | "bottom" | 弹出列表优先出现的方向。 |
| alignItemWithTrigger | boolean | false | 让选中项与触发器文字对齐（Base UI 原生能力）。 |
| emptyMessage | ReactNode | "No options" | options 为空时的空状态文案。 |

## 无障碍与键盘

### 无障碍

- 触发器是 role="combobox" 的按钮，带 aria-haspopup="listbox" 与 aria-expanded。
- label 通过 htmlFor 关联触发器 id；说明与错误通过 aria-describedby 关联。
- 弹出列表使用 role="listbox" 与 role="option"，选中项带 aria-selected，禁用项跳过选择。
- 弹出层通过 Portal 挂载到 body，但仍在根 data-mode 的 CSS 变量作用域内。
- 禁用态使用原生 disabled / aria-disabled，触发器不可打开列表。

### 键盘

- **`Enter` + `Space` + `↓`**: 打开列表并高亮当前项
- **`↑` + `↓`**: 在选项之间移动高亮
- **`Home` + `End`**: 跳到首项 / 末项
- **`a–z`**: 按文本类型查找选项（Base UI 内置）
- **`Enter`**: 选择高亮项并关闭列表
- **`Esc`**: 关闭列表，焦点回到触发器

## Do / Don't

### 推荐

- 选项不超过 10–15 个时使用 Select；更长的列表考虑可搜索的选择器或筛选。
- 给出明确的空白占位文案，例如「选择字体栈」，而不是「请选择」。
- 禁用选项保留在列表里，帮助用户理解为什么不可用。

### 避免

- 不要用 Select 承担二元开关——使用 Switch。
- 不要省略 label；没有可见空间时至少提供 aria-label。
- 不要依赖 placeholder 传达字段用途，它会在选择后消失。

---

[返回文档索引](/zh/llms.txt)
