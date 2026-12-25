# Combobox

可搜索的单选或多选组合框，支持异步搜索、加载与错误态。

## 实时示例

输入姓名时模拟 220ms 异步搜索，可切换目录错误查看 err 态；第二个组合框展示多选标签、逐个移除与清空。

```
<Combobox
  label="审批人"
  options={options}
  value={value}
  onValueChange={setValue}
  onInputValueChange={search}
  loading={loading}
  loadError={error}
  error={fieldError}
  description="异步搜索目录成员"
/>

<Combobox
  label="通知渠道"
  options={channelOptions}
  multiple
  defaultValue={["email", "slack"]}
/>
```

## 状态与规格

独立字段壳与多选标签的状态对照；字段校验与弹层异步状态分开表达。

- **默认 + 描述**
- **必填**
- **错误**
- **禁用**
- **多选**

## 多选与受控组合

多选值始终为 string[]；单选为 string | null，清空后回到 null。

**受控多选**

```
const [channels, setChannels] = useState<string[]>(["email"]);
<Combobox
  label="通知渠道"
  options={channelOptions}
  multiple
  value={channels}
  onValueChange={(next) => setChannels(Array.isArray(next) ? next : [])}
/>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Combobox · portalContainer | PortalContainer | document.body | 可选的 Portal 挂载目标（HTMLElement、ShadowRoot、ref 或 null），默认挂载到 document.body。 |
| options | ComboboxOption[] | — | 选项数组：{ value, label, description?, disabled? }。value 作为表单值与受控值，label 用于显示与默认过滤。 |
| multiple | boolean | false | 开启多选，已选项以 Chips 展示，可逐个移除或清空。 |
| value / defaultValue | string \| string[] \| null | — | 单选为 string \| null，多选为 string[]；不传 value 时非受控。 |
| onValueChange | (value: string \| string[] \| null) => void | — | 选中、取消或清空后的值变化回调。 |
| onInputValueChange | (value: string) => void | — | 输入文字变化时触发，用于异步搜索；初始输入值不会携带已选项标签时请自行同步 options。 |
| filter | boolean \| ((option, query) => boolean) | true | true 使用 Base UI 默认过滤；false 关闭内部过滤，由调用方按输入更新 options；函数自定义匹配。 |
| loading / loadError | boolean / ReactNode | — | 异步搜索状态。loading 在弹层内显示加载行并设置 aria-busy；loadError 显示错误文案且不显示空状态。 |
| label / description / error | ReactNode | — | 内置字段壳：标签自动关联输入框，description 与 error 进入 aria-describedby；error 同时设置 aria-invalid。 |
| placeholder / emptyMessage / loadingMessage | string / ReactNode / ReactNode | "No results" / "Searching…" | 输入占位、空结果与加载中文案。 |
| size | "sm" \| "md" | "md" | 控件高度 32px / 36px。 |
| clearLabel / toggleLabel | string | — | 清空按钮与展开按钮的可访问名称；默认读取 VisibleUIProvider messages.comboboxClear / comboboxToggle。 |
| open / onOpenChange | boolean / (open: boolean) => void | — | 受控弹层开关；不传 open 时非受控。 |
| disabled / required / name / id | 原生语义属性 | — | 必填在标签显示 * 并设置 required；name 写到隐藏表单输入用于提交。 |
| className / inputClassName | string | — | className 合并到外层.vis-field；inputClassName 合并到.vis-combobox__input。 |
| side / autoHighlight | "top" \| "bottom" / boolean | "bottom" / false | 弹层方向与是否自动高亮首个匹配项。 |

## 无障碍与键盘

### 无障碍

- 输入框具备 role="combobox"、aria-expanded、aria-haspopup="listbox" 与 aria-controls；列表使用 role="listbox"，选项使用 role="option" 并暴露 aria-selected/aria-disabled。
- 异步状态通过 Base UI Status 区域播报（列表为空时显示加载/错误/空结果），不会把整块弹层从读屏树移除。
- 多选标签容器为 toolbar 语义，每个移除按钮暴露「移除 + 标签名」，清空与展开按钮有本地化可访问名称。
- Esc 关闭弹层后焦点留在输入框；点击外部关闭由 Base UI 处理；禁用选项不可选但仍可被读屏感知。
- 字段错误通过 aria-invalid 与 aria-describedby 关联，输入与错误文案同时可见，不只依赖颜色。

### 键盘

- **`ArrowDown` + `ArrowUp`**: 打开或移动选项高亮
- **`Enter`**: 选择当前高亮选项
- **`Esc`**: 关闭弹层，焦点回到输入框
- **`Backspace`**: 在多选输入为空时移除末尾标签/选中项
- **`Tab`**: 离开组合框并关闭弹层

## Do / Don't

### 推荐

- 选项多、需要搜索或异步获取时使用 Combobox；固定少选项的下拉继续用 Select。
- 异步搜索时用 loading 与 loadError 明确反馈，保留已选项避免刷新结果时标签丢失。
- 多选标签用于 2–4 个短值；值很长或很多时考虑列表/抽屉里的复选组合。

### 避免

- 不要在 options 为空时只显示空白弹层——提供 emptyMessage 或 loadingMessage。
- 不要把 error 与 loadError 混用：字段校验错误放 error，远程目录错误放 loadError。
- 不要依赖 placeholder 当标签；没有可见 label 时必须提供 aria-label。

---

[返回文档索引](/zh/llms.txt)
