const en = {
  metaTitle: "NumberField",
  metaDescription:
    "Numeric input with stepper buttons and range constraints, usable standalone or inside Field.",
  eyebrow: "COMPONENTS · FORMS",
  title: "NumberField",
  lead: "Numeric input with stepper buttons and range constraints, usable standalone or inside Field.",
  code: `<NumberField
  label="Seats"
  description="Includes the workspace owner"
  min={1}
  max={50}
  step={1}
  value={seats}
  onValueChange={setSeats}
  error={seatsError}
/>

<NumberField
  label="Monthly budget"
  locale="zh-CN"
  format={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
  step={100}
  defaultValue={1200}
/>`,
  fieldCode: `<Fieldset>
  <FieldsetLegend>Notification settings</FieldsetLegend>
  <Field name="seats" invalid={Boolean(error)}>
    <FieldLabel required>Seats</FieldLabel>
    <NumberField min={1} max={50} step={1} decrementLabel="Decrease seats" incrementLabel="Increase seats" />
    <FieldDescription>Includes the owner and pending invitations.</FieldDescription>
    <FieldError match={Boolean(error)}>{error}</FieldError>
  </Field>
</Fieldset>`,
  rhfCode: `import { Controller, useForm } from "react-hook-form";
import { Button, Field, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

const { control, handleSubmit, formState } = useForm<{ seats: number }>({
  defaultValues: { seats: 5 },
});

<form onSubmit={handleSubmit(async (values) => { await save(values); })}>
  <Field name="seats" invalid={Boolean(formState.errors.seats)}>
    <FieldLabel required>Seats</FieldLabel>
    <Controller
      name="seats"
      control={control}
      rules={{ required: "Enter a seat count", min: { value: 1, message: "At least 1 seat" } }}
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
  <Button type="submit" loading={formState.isSubmitting}>Save</Button>
</form>`,
  tanstackCode: `import { formOptions, useForm } from "@tanstack/react-form";
import { Field, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

const formOpts = formOptions({
  defaultValues: { seats: 5 },
});

function SeatsForm() {
  const form = useForm({
    ...formOpts,
    onSubmit: async ({ value }) => {
      await save(value); // Server errors can be written back to the field or root error in catch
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
        validators={{ onChange: ({ value }) => (value < 1 ? "At least 1 seat" : undefined) }}
      >
        {(field) => (
          <Field name="seats" invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
            <FieldLabel required>Seats</FieldLabel>
            <NumberField
              value={field.state.value}
              onValueChange={(next) => field.handleChange(next ?? 0)}
              onBlur={field.handleBlur}
              min={1}
              max={50}
            />
            <FieldError match={field.state.meta.isTouched && !field.state.meta.isValid}>
              {field.state.meta.errors.join(", ")}
            </FieldError>
          </Field>
        )}
      </form.Field>
      <Button type="submit" loading={form.state.isSubmitting}>Save</Button>
    </form>
  );
}`,
  demoTitle: "Playground",
  demoDescription:
    "Seats drives validation and stepping; budget uses zh-CN currency formatting. Entering more than 20 shows a field error, and the disabled switch verifies the whole group and screen reader state.",
  controlStateLabel: "State",
  disabledSwitchLabel: "Disabled",
  seatsLabel: "Seats",
  seatsDemoDescription:
    "Includes the owner and pending invitations; the current plan allows up to 20.",
  budgetLabel: "Monthly budget (demo)",
  budgetDescription: "Uses Intl.NumberFormat currency formatting.",
  currentSeatsPrefix: "Current seats: ",
  emptyValue: "empty",
  fieldErrorText: "The current plan allows at most 20 seats.",
  resetButton: "Reset",
  statesTitle: "States and specs",
  statesDescription:
    "Standalone field shell with read-only, disabled and error states; the input uses tabular figures and stepper buttons do not steal focus.",
  stateDefaultLabel: "Default + description",
  stateDefaultFieldLabel: "Default",
  stateRequiredErrorLabel: "Required + error",
  stateRequiredFieldLabel: "Required",
  stateOverLimitError: "Above the current plan limit",
  stateReadOnlyLabel: "Read-only",
  stateDisabledLabel: "Disabled",
  integrationTitle: "Field and form library integration",
  integrationDescription:
    "Standalone it provides a built-in field shell and error wiring; inside Field/Fieldset omit label/description/error and let the Field family connect the control and error message.",
  fieldFilename: "Field + Fieldset",
  rhfFilename: "React Hook Form",
  tanstackFilename: "TanStack Form",
  noteBefore: "You can also use ",
  noteFieldCode: '<Field name="seats">',
  noteBetween: " with ",
  noteNumberCode: '<NumberField aria-label="Seats" />',
  noteAfter:
    ". For form error, pending and server error patterns, see ",
  noteLinkText: "Patterns · Form errors and submission",
  noteEnd: ".",
  propsTitle: "Props",
  propsCaption: "NumberField props",
  propFieldDesc:
    "Built-in field shell; omit it to place the control directly inside Field/FieldLabel/FieldDescription/FieldError. error sets aria-invalid and replaces the description.",
  propValueDesc:
    "Controlled or uncontrolled raw numeric value; clearing the input yields null.",
  propCommittedDesc:
    "Called on commit moments such as blur or releasing a stepper button.",
  propRangeDesc:
    "Range and step value; the min/max bounds disable the corresponding stepper button.",
  propStepsDesc:
    "Small/large steps used with Alt / Shift plus arrow keys or steppers.",
  propFormatDesc:
    "Input display formatting such as currency, percentages and thousands separators.",
  nativeType: "Native semantic attributes",
  propSemanticDesc:
    "Disabled, read-only and required semantics plus form submission name; id links the label.",
  propSizeDesc:
    "Control height 32px / 36px; stepper buttons narrow with size.",
  propLabelsDesc:
    "Accessible names for decrement/increment buttons; defaults to VisibleUIProvider messages.numberFieldDecrement / numberFieldIncrement.",
  propClassNameDesc:
    "className merges into the outer .vis-field (or root); inputClassName merges into .vis-number-field__input.",
  propAriaDesc:
    "Provides an accessible name and description link when there is no visible label or when used inside Field.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "The input uses a native input with aria-roledescription=\"Number field\" and is named via label/FieldLabel; stepper buttons are focusable buttons with configurable names.",
    "Errors link to the input via aria-invalid and aria-describedby; disabled and read-only are expressed with disabled / readonly, matching style and semantics.",
    "Integers, decimals and currency formatting are rendered by Intl.NumberFormat; screen readers read the formatted text.",
    "Fieldset disabled propagates to the input and stepper buttons; stepper buttons disable at the min/max bounds.",
  ],
  keys: [
    { keys: ["ArrowUp", "ArrowDown"], action: "Increase/decrease the value by step" },
    { keys: ["Shift", "ArrowUp"], action: "Increase by largeStep" },
    { keys: ["Alt", "ArrowUp"], action: "Increase by smallStep" },
    { keys: ["Home", "End"], action: "Jump to min / max" },
    { keys: ["Tab"], action: "Move focus between the input and stepper buttons" },
  ],
  dos: [
    "Use NumberField for quantities (seats, days, budget); use TextField for free-form numeric text (postal codes, verification codes).",
    "Provide explicit min/max and step; inside Field put errors in FieldError and disable the description with invalid.",
    "When the server rejects a value, show a field-level error plus a page-level Alert, not just a toast.",
  ],
  donts: [
    "Don't assemble a set of −/+ buttons with a native number input; leave stepping semantics, keyboard and formatting to NumberField.",
    "Don't silently clamp out-of-range values and pretend the save succeeded; validation errors must stay visible.",
    "Don't disable a field while still showing a required asterisk; hide it or switch to read-only text in disabled state.",
  ],
};

const zh: typeof en = {
  metaTitle: "NumberField",
  metaDescription: "带步进按钮与范围约束的数字输入框，可独立或嵌入 Field 使用。",
  eyebrow: "COMPONENTS · FORMS",
  title: "NumberField",
  lead: "带步进按钮与范围约束的数字输入框，可独立或嵌入 Field 使用。",
  code: `<NumberField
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
/>`,
  fieldCode: `<Fieldset>
  <FieldsetLegend>通知设置</FieldsetLegend>
  <Field name="seats" invalid={Boolean(error)}>
    <FieldLabel required>席位数</FieldLabel>
    <NumberField min={1} max={50} step={1} decrementLabel="减少席位" incrementLabel="增加席位" />
    <FieldDescription>包含所有者与待接受邀请。</FieldDescription>
    <FieldError match={Boolean(error)}>{error}</FieldError>
  </Field>
</Fieldset>`,
  rhfCode: `import { Controller, useForm } from "react-hook-form";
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
</form>`,
  tanstackCode: `import { formOptions, useForm } from "@tanstack/react-form";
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
}`,
  demoTitle: "实时示例",
  demoDescription:
    "席位数用于校验与步进；预算使用 zh-CN 货币格式化。输入超过 20 会显示字段错误，禁用开关验证整组控件与读屏状态。",
  controlStateLabel: "状态",
  disabledSwitchLabel: "禁用",
  seatsLabel: "席位数",
  seatsDemoDescription: "包含所有者与待接受邀请，当前套餐上限 20 个。",
  budgetLabel: "月度预算（示例）",
  budgetDescription: "使用 Intl.NumberFormat 的货币格式。",
  currentSeatsPrefix: "当前席位数：",
  emptyValue: "空",
  fieldErrorText: "当前套餐最多 20 个席位。",
  resetButton: "重置",
  statesTitle: "状态与规格",
  statesDescription: "独立字段壳与只读/禁用/错误态；输入框使用等宽数字，步进按钮不抢焦点。",
  stateDefaultLabel: "默认 + 描述",
  stateDefaultFieldLabel: "默认",
  stateRequiredErrorLabel: "必填 + 错误",
  stateRequiredFieldLabel: "必填",
  stateOverLimitError: "超过当前套餐上限",
  stateReadOnlyLabel: "只读",
  stateDisabledLabel: "禁用",
  integrationTitle: "Field 与表单库集成",
  integrationDescription:
    "单独使用时内置字段壳和错误关联；放进 Field/Fieldset 时省略 label/description/error，由 Field 族连接控件与错误消息。",
  fieldFilename: "Field + Fieldset",
  rhfFilename: "React Hook Form",
  tanstackFilename: "TanStack Form",
  noteBefore: "也可直接在 ",
  noteFieldCode: '<Field name="seats">',
  noteBetween: " 内使用 ",
  noteNumberCode: '<NumberField aria-label="席位数" />',
  noteAfter: "。表单错误、pending 与服务端错误模式见 ",
  noteLinkText: "模式 · 表单错误与提交",
  noteEnd: "。",
  propsTitle: "Props",
  propsCaption: "NumberField props",
  propFieldDesc:
    "内置字段壳；省略后可直接放进 Field/FieldLabel/FieldDescription/FieldError。error 设置 aria-invalid 并替换描述。",
  propValueDesc: "受控或非受控原始数值；清空输入得到 null。",
  propCommittedDesc: "失焦、步进按钮释放等提交时机回调。",
  propRangeDesc: "范围与步进值；最小/最大边界禁用对应步进按钮。",
  propStepsDesc: "Alt / Shift 配合方向键与步进时使用的小步长/大步长。",
  propFormatDesc: "输入显示格式化，例如货币、百分比与千分位。",
  nativeType: "原生语义属性",
  propSemanticDesc: "禁用、只读、必填语义与表单提交 name；id 关联标签。",
  propSizeDesc: "控件高度 32px / 36px，步进按钮宽度随尺寸收缩。",
  propLabelsDesc:
    "减少/增加按钮的可访问名称；默认读取 VisibleUIProvider messages.numberFieldDecrement / numberFieldIncrement。",
  propClassNameDesc:
    "className 合并到外层 .vis-field（或根）；inputClassName 合并到 .vis-number-field__input。",
  propAriaDesc: "没有可见标签或使用 Field 时提供可访问名称与描述关联。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "输入框使用原生 input + aria-roledescription=\"Number field\"，通过 label/FieldLabel 命名；步进按钮是可聚焦的 button 并带可配置名称。",
    "错误通过 aria-invalid 与 aria-describedby 连接到输入框；禁用与只读分别用 disabled / readonly 表达，样式与语义一致。",
    "整数、小数、货币格式由 Intl.NumberFormat 呈现；屏幕阅读器读到格式化后的文本。",
    "Fieldset disabled 会传播到输入框与步进按钮；步进按钮到达 min/max 时禁用。",
  ],
  keys: [
    { keys: ["ArrowUp", "ArrowDown"], action: "按 step 增加/减少数值" },
    { keys: ["Shift", "ArrowUp"], action: "按 largeStep 大步增加" },
    { keys: ["Alt", "ArrowUp"], action: "按 smallStep 小步增加" },
    { keys: ["Home", "End"], action: "跳到 min / max" },
    { keys: ["Tab"], action: "在输入框与步进按钮间移动焦点" },
  ],
  dos: [
    "数字量（席位、天数、预算）用 NumberField；自由文本数字（邮编、验证码）用 TextField。",
    "给出明确 min/max 与 step，进入 Field 时把错误放在 FieldError 并通过 invalid 关闭描述。",
    "需要服务端拒绝时展示字段级 error + 页面级 Alert，别只显示 toast。",
  ],
  donts: [
    "不要自己拼一组 −/+ 按钮和原生 number input——步进语义、键盘与格式化交给 NumberField。",
    "不要把非法范围静默夹紧后再假装保存成功；校验错误要可见。",
    "不要禁用字段却仍要求必填星号；禁用态隐藏或改为只读说明。",
  ],
};

export const numberFieldCopy = { en, "zh-CN": zh };
