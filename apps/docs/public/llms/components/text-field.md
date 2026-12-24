# TextField

单行输入字段，把标签、说明、错误、必填标记与前后缀收在同一个字段外壳里。直角 1px 边框、浮起输入面；错误时替换说明并设置 aria-invalid 与 aria-describedby。

## 实时示例

输入内容，或切换字段尺寸、错误与禁用状态。

```
<TextField
  label="工作区名称"
  description="显示在侧边栏与邀请邮件中。"
  placeholder="例如：Ametrine"
  leading={<Search size={14} />}
/>
```

## 状态

- **默认**
- **带说明**
- **必填**
- **错误**
- **禁用**
- **sm · 32px**
- **前置图标**
- **前后缀**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 字段标签，通过 htmlFor 与输入框关联。 |
| description | ReactNode | — | 辅助说明，通过 aria-describedby 关联；有 error 时隐藏。 |
| error | ReactNode | — | 错误消息；存在时替换说明并设置 aria-invalid。 |
| size | "sm" \| "md" | "md" | 控件高度 32 / 36px。 |
| leading / trailing | ReactNode | — | 控件内部的前后缀；leading 包裹在 aria-hidden 中。 |
| containerClassName | string | — | 外层字段容器的 className；className 作用于 input 本体。 |
| id | string | — | 自定义输入框 id；默认由 useId 生成，不会冲突。 |
| …rest | InputHTMLAttributes | — | 其余原生 input 属性（placeholder、value、onChange、name 等）原样透传。 |

## 无障碍与键盘

### 无障碍

- label 通过 htmlFor 关联自动生成的 id；没有可见标签时必须传 aria-label。
- description 与 error 共用 aria-describedby；错误出现时说明文字暂时隐藏，避免重复朗读。
- error 存在时设置 aria-invalid="true"，边框切换为 danger 令牌并同步焦点环颜色。
- required 同时设置原生 required 与 aria-hidden 的视觉星号。
- 焦点环绘制在整个控件外壳（:focus-within）上，而不是细窄的原生 outline。

### 键盘

- **`Tab`**: 进入 / 离开字段
- **`Shift` + `Tab`**: 返回上一个字段
- **`⌘` + `A`**: 选择全部文本

## Do / Don't

### 推荐

- 始终提供可见 label；description 用来说明格式或影响，而不是重复 label。
- 错误消息说明原因与修复方式，例如「请输入有效的邮箱地址」。
- 前缀图标只作装饰（如搜索放大镜）；有语义的单位放在 trailing。

### 避免

- 不要只用 placeholder 代替 label——输入后提示就消失了。
- 不要只靠红色边框表达错误；必须同时提供错误文字与 aria-invalid。
- 不要在字段旁并列多个互相矛盾的错误提示；一次只显示最需要修复的问题。

---

[返回文档索引](/llms.txt)
