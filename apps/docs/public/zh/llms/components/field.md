# Field

可组合的表单字段底座，自动关联标签、描述、错误与 ARIA 属性。

## 实时示例

完整账户表单：必填校验、字段说明、服务端错误与提交反馈。点击保存查看错误，切换服务端错误模拟外部校验失败。

```
<form onSubmit={save}>
  <Fieldset>
    <FieldsetLegend>账户设置</FieldsetLegend>
    <Field name="workspace" invalid={nameMissing}>
      <FieldLabel required>工作区名称</FieldLabel>
      <FieldControl value={name} onChange={(e) => setName(e.target.value)} required />
      <FieldDescription>显示在侧边栏与邀请邮件中。</FieldDescription>
      <FieldError match={nameMissing}>名称为必填项。</FieldError>
    </Field>
    <Field name="email" invalid={Boolean(emailError)}>
      <FieldLabel required>邮箱</FieldLabel>
      <FieldControl type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <FieldError match={Boolean(emailError)}>{emailError}</FieldError>
    </Field>
    <Button type="submit">保存设置</Button>
  </Fieldset>
</form>
```

## 状态与规格

- **默认 + 描述**
- **必填**
- **错误**
- **禁用**
- **Fieldset**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Field.name / disabled / invalid / validate | Base UI Field.Root props | — | 字段名（表单提交/服务端错误映射）、禁用、外部无效态；validate 支持同步/异步自定义校验。 |
| Field.validationMode / validationDebounceTime | "onSubmit" \| "onBlur" \| "onChange" / number | — | 自定义校验触发时机与防抖；默认 onSubmit。 |
| FieldLabel.required | boolean | false | 显示 aria-hidden 的必填星号；同时请给控件设置 required。 |
| FieldControl | Base UI Field.Control props | — | 默认渲染 input；可通过 render 换成 textarea 等，原生属性和 ref 透传。 |
| FieldDescription / FieldError | Base UI Description / Error props | — | 自动注册到控件 aria-describedby 的说明/错误；FieldError 支持 match 与外部 invalid 状态，默认 role=alert。 |
| Fieldset / FieldsetLegend | Base UI Fieldset.Root / Legend props | — | 语义 fieldset + 共享 legend；disabled 会传播到内部控件。 |
| className / render | string / Base UI render | — | className 与稳定.vis-* 类合并；render 继承 Base UI 委托语义（不额外暴露内部命名空间）。 |

## 表单库与服务端错误集成

VisibleUI 不自建表单状态库。Base UI Field 负责字段语义、原生约束与消息关联，状态交由 React Hook Form、TanStack Form 或应用本身。

**React Hook Form**

```
<Controller
  name="email"
  control={control}
  rules={{ required: "Email is required" }}
  render={({ field, fieldState }) => (
    <Field name={field.name} invalid={fieldState.invalid}>
      <FieldLabel required>Email</FieldLabel>
      <FieldControl {...field} type="email" />
      <FieldError match={fieldState.invalid}>{fieldState.error?.message}</FieldError>
    </Field>
  )}
/>
```

**TanStack Form**

```
<form.Field name="email" validators={{ onChange: emailValidator }}>
  {(field) => (
    <Field
      name={field.name}
      invalid={!field.state.meta.isValid}
      touched={field.state.meta.isTouched}
    >
      <FieldLabel required>Email</FieldLabel>
      <FieldControl
        value={field.state.value}
        onValueChange={field.handleChange}
        onBlur={field.handleBlur}
      />
      <FieldError match={!field.state.meta.isValid}>
        {field.state.meta.errors.join(", ")}
      </FieldError>
    </Field>
  )}
</form.Field>
```

服务端错误：将外部 `invalid` 传给 `Field`，并用 `<FieldError match>` 显示错误文案；原生约束（required、minLength、pattern）继续由 Base UI Field 校验并关联 `aria-invalid` / `aria-describedby`。

## 无障碍与键盘

### 无障碍

- FieldLabel 自动关联 FieldControl 的 id；没有可见标签时必须提供 aria-label。
- FieldDescription 与 FieldError 自动进入控件的 aria-describedby；错误态同时设置 aria-invalid 与 data-invalid。
- FieldError 默认 role="alert"，提交/校验失败后读屏会播报错误文本，并与控件消息 id 对应。
- Fieldset 使用原生 fieldset，FieldsetLegend 作为可访问名称；disabled 传播给内部所有控件。
- 使用原生约束时浏览器/Base UI 负责有效性状态；外部 invalid 适合服务端返回或表单库接管。

### 键盘

- **`Tab`**: 在字段控件间移动焦点
- **`Shift` + `Tab`**: 返回上一个字段
- **`Enter`**: 在表单内提交（按钮聚焦时）

## Do / Don't

### 推荐

- 优先用 Field + FieldLabel + FieldControl 组合自定义字段；简单单行/多行/下拉继续用 TextField / TextArea / Select。
- 把错误放在 FieldError 中，让屏幕阅读器通过 aria-describedby 读到；服务端错误与本地校验用同一文案通道。
- 多个相关控件用 Fieldset + FieldsetLegend 成组，语义清楚且禁用态自动传播。

### 避免

- 不要在应用里重复手写 label/for、aria-describedby 与错误 id；交给 Field 族自动连接。
- 不要把 Field 当成表单状态库——复杂表单状态仍由 React Hook Form / TanStack Form / 应用管理。
- 不要只改边框颜色表达错误，也不要省略错误文字或把错误藏起来只留颜色。

## 移动端（React Native）

表单字段外壳：渲染标签、控件、说明或错误，并把状态传给嵌套的 TextField / TextArea。

## 用法

**EmailField.tsx**

```
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";

<Field label="邮箱" description="工作邮箱" error={error} required>
  <TextField value={email} onChangeText={setEmail} keyboardType="email-address" />
</Field>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 可见标签，同时作为嵌套控件的可访问名称。 |
| description | ReactNode | — | 没有错误时显示的辅助说明。 |
| error / invalid | ReactNode / boolean | — | 错误会替换说明、标记控件无效，并以 role="alert" 渲染。 |
| required / disabled | boolean | false | 显示必填星号，并让嵌套控件变暗、禁用。 |

## 触控与无障碍

- FieldContext 会把标签、提示、禁用与无效状态传给 TextField / TextArea，输入框通过 accessibilityHint 与 aria-invalid 播报错误。
- 错误文字使用 accessibilityRole="alert" 与 accessibilityLiveRegion="polite"。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
