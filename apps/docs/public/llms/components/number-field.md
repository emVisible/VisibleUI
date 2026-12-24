# NumberField

数字步进输入框：基于 Base UI NumberField，支持步进按钮、键盘/方向键、min/max、Intl 格式化、禁用与只读；既可独立带标签/描述/错误，也可放进 Field / Fieldset 使用。

## 实时示例

席位数用于校验与步进；预算使用 zh-CN 货币格式化。输入超过 20 会显示字段错误，禁用开关验证整组控件与读屏状态。

```
<NumberField
  label="席位数"
  description="包含工作区所有者"
  min={1}
  max={50}
  step={1}
  value={seats}
  onValueChange={setSeats}
  error={seatsError}
/>

<NumberField
  label="月度预算"
  locale="zh-CN"
  format={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
  step={100}
  defaultValue={1200}
/>
```

## 状态与规格

独立字段壳与只读/禁用/错误态；输入框使用等宽数字，步进按钮不抢焦点。

- **默认 + 描述**
- **必填 + 错误**
- **只读**
- **禁用**

## Field 与表单库集成

单独使用时内置字段壳和错误关联；放进 Field/Fieldset 时省略 label/description/error，由 Field 族连接控件与错误消息。

**Field + Fieldset**

```
<Fieldset>
  <FieldsetLegend>通知设置</FieldsetLegend>
  <Field name="seats" invalid={Boolean(error)}>
    <FieldLabel required>席位数</FieldLabel>
    <NumberField min={1} max={50} step={1} decrementLabel="减少席位" incrementLabel="增加席位" />
    <FieldDescription>包含所有者与待接受邀请。</FieldDescription>
    <FieldError match={Boolean(error)}>{error}</FieldError>
  </Field>
</Fieldset>
```

**React Hook Form**

```
import { Controller, useForm } from "react-hook-form";
import { Button, Field, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

const { control, handleSubmit, formState } = useForm<{ seats: number }>({
  defaultValues: { seats: 5 },
});

<form onSubmit={handleSubmit(async (values) => { await save(values); })}>
  <Field name="seats" invalid={Boolean(formState.errors.seats)}>
    <FieldLabel required>席位数</FieldLabel>
    <Controller
      name="seats"
      control={control}
      rules={{ required: "请输入席位数", min: { value: 1, message: "至少 1 个席位" } }}
      render={({ field }) => (
        <NumberField
          value={field.value}
          ref={field.ref}
          onValueChange={(next) => field.onChange(next ?? 0)}
          onBlur={field.onBlur}
          min={1}
          max={50}
        />
      )}
    />
    <FieldError match={Boolean(formState.errors.seats)}>
      {formState.errors.seats?.message}
    </FieldError>
  </Field>
  <Button type="submit" loading={formState.isSubmitting}>保存</Button>
</form>
```

**TanStack Form**

```
import { formOptions, useForm } from "@tanstack/react-form";
import { Field, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

const formOpts = formOptions({
  defaultValues: { seats: 5 },
});

function SeatsForm() {
  const form = useForm({
    ...formOpts,
    onSubmit: async ({ value }) => {
      await save(value); // 服务端错误可在 catch 中写回 field 或根错误
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field
        name="seats"
        validators={{ onChange: ({ value }) => (value < 1 ? "至少 1 个席位" : undefined) }}
      >
        {(field) => (
          <Field name="seats" invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
            <FieldLabel required>席位数</FieldLabel>
            <NumberField
              value={field.state.value}
              onValueChange={(next) => field.handleChange(next ?? 0)}
              onBlur={field.handleBlur}
              min={1}
              max={50}
            />
            <FieldError match={field.state.meta.isTouched && !field.state.meta.isValid}>
              {field.state.meta.errors.join("，")}
            </FieldError>
          </Field>
        )}
      </form.Field>
      <Button type="submit" loading={form.state.isSubmitting}>保存</Button>
    </form>
  );
}
```

也可直接在 `<Field name="seats">` 内使用 `<NumberField aria-label="席位数" />`。表单错误、pending 与服务端错误模式见 [表单错误与提交](#/patterns/form-errors)。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | 内置字段壳；省略后可直接放进 Field/FieldLabel/FieldDescription/FieldError。error 设置 aria-invalid 并替换描述。 |
| value / defaultValue / onValueChange | number \| null / number / (value: number \| null) => void | — | 受控或非受控原始数值；清空输入得到 null。 |
| onValueCommitted | (value: number \| null) => void | — | 失焦、步进按钮释放等提交时机回调。 |
| min / max / step | number | step 1 | 范围与步进值；最小/最大边界禁用对应步进按钮。 |
| smallStep / largeStep | number | — | Alt / Shift 配合方向键与步进时使用的小步长/大步长。 |
| locale / format | Intl.LocalesArgument / Intl.NumberFormatOptions | — | 输入显示格式化，例如货币、百分比与千分位。 |
| disabled / readOnly / required / name / id | 原生语义属性 | — | 禁用、只读、必填语义与表单提交 name；id 关联标签。 |
| size | "sm" \| "md" | "md" | 控件高度 32px / 36px，步进按钮宽度随尺寸收缩。 |
| decrementLabel / incrementLabel | string | — | 减少/增加按钮的可访问名称；默认读取 VisibleUIProvider messages.numberFieldDecrement / numberFieldIncrement。 |
| className / inputClassName | string | — | className 合并到外层.vis-field（或根）；inputClassName 合并到.vis-number-field__input。 |
| aria-label / aria-labelledby / aria-describedby | ARIA | — | 没有可见标签或使用 Field 时提供可访问名称与描述关联。 |

## 无障碍与键盘

### 无障碍

- 输入框使用原生 input + aria-roledescription="Number field"，通过 label/FieldLabel 命名；步进按钮是可聚焦的 button 并带可配置名称。
- 错误通过 aria-invalid 与 aria-describedby 连接到输入框；禁用与只读分别用 disabled / readonly 表达，样式与语义一致。
- 整数、小数、货币格式由 Intl.NumberFormat 呈现；屏幕阅读器读到格式化后的文本。
- Fieldset disabled 会传播到输入框与步进按钮；步进按钮到达 min/max 时禁用。

### 键盘

- **`ArrowUp` + `ArrowDown`**: 按 step 增加/减少数值
- **`Shift` + `ArrowUp`**: 按 largeStep 大步增加
- **`Alt` + `ArrowUp`**: 按 smallStep 小步增加
- **`Home` + `End`**: 跳到 min / max
- **`Tab`**: 在输入框与步进按钮间移动焦点

## Do / Don't

### 推荐

- 数字量（席位、天数、预算）用 NumberField；自由文本数字（邮编、验证码）用 TextField。
- 给出明确 min/max 与 step，进入 Field 时把错误放在 FieldError 并通过 invalid 关闭描述。
- 需要服务端拒绝时展示字段级 error + 页面级 Alert，别只显示 toast。

### 避免

- 不要自己拼一组 −/+ 按钮和原生 number input——步进语义、键盘与格式化交给 NumberField。
- 不要把非法范围静默夹紧后再假装保存成功；校验错误要可见。
- 不要禁用字段却仍要求必填星号；禁用态隐藏或改为只读说明。

---

[返回文档索引](/llms.txt)
