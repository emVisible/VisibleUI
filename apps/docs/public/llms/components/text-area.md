# TextArea

多行文本字段。沿用 TextField 的字段外壳、标签关联、说明与错误语义，支持垂直调整高度与多行输入。

## 实时示例

默认 4 行，可垂直拖拽调整；切换错误与禁用状态。

```
<TextArea
  label="使用说明"
  description="支持 Markdown，最多 280 个字符。"
  rows={4}
  placeholder="写下这个工作区的用途…"
/>
```

## 状态

- **默认**
- **带说明**
- **错误**
- **禁用**
- **已填充**
- **rows = 2**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 字段标签，通过 htmlFor 与文本域关联。 |
| description | ReactNode | — | 辅助说明，通过 aria-describedby 关联；有 error 时隐藏。 |
| error | ReactNode | — | 错误消息；存在时替换说明并设置 aria-invalid。 |
| rows | number | 4 | 初始可见行数。 |
| containerClassName | string | — | 外层字段容器的 className；className 作用于 textarea 本体。 |
| id | string | — | 自定义文本域 id；默认由 useId 生成。 |
| …rest | TextareaHTMLAttributes | — | 其余原生 textarea 属性原样透传。 |

## 无障碍与键盘

### 无障碍

- 与 TextField 共用字段结构：label 关联 id，说明与错误通过 aria-describedby 关联。
- 错误存在时设置 aria-invalid="true"，并替换 description 防止读屏重复。
- 禁用态使用原生 disabled 属性，不参与 Tab 顺序与表单提交。
- 垂直 resize 是浏览器原生行为，不阻止用户调整高度。
- 焦点环作用于整个字段外壳，错误时切换为 danger 令牌。

### 键盘

- **`Tab`**: 进入 / 离开文本域
- **`Enter`**: 插入换行（不提交表单）
- **`⌘` + `Enter`**: 由宿主表单决定是否提交（组件不拦截）

## Do / Don't

### 推荐

- 需要多行输入或较长文本（说明、备注、发布记录）时使用 TextArea。
- 用 description 说明格式与限制，例如是否支持 Markdown。
- 在表单布局中让 TextArea 与其他字段同宽，保持左边缘对齐。

### 避免

- 不要用 TextArea 收集单行短文本（邮箱、名称）——使用 TextField。
- 不要把 rows 设得过小导致内容被截断且没有滚动提示。
- 不要在文本域里自动改写用户输入（如自动首字母大写）。

---

[返回文档索引](/llms.txt)
