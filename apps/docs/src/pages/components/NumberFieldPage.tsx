import { useState } from "react";
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  NumberField,
  Switch,
} from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<NumberField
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
/>`;

const fieldCode = `<Fieldset>
  <FieldsetLegend>通知设置</FieldsetLegend>
  <Field name="seats" invalid={Boolean(error)}>
    <FieldLabel required>席位数</FieldLabel>
    <NumberField min={1} max={50} step={1} decrementLabel="减少席位" incrementLabel="增加席位" />
    <FieldDescription>包含所有者与待接受邀请。</FieldDescription>
    <FieldError match={Boolean(error)}>{error}</FieldError>
  </Field>
</Fieldset>`;

const rhfCode = `import { Controller, useForm } from "react-hook-form";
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
</form>`;

const tanstackCode = `import { formOptions, useForm } from "@tanstack/react-form";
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
}`;

export function NumberFieldPage() {
  const [seats, setSeats] = useState<number | null>(4);
  const [disabled, setDisabled] = useState(false);
  const seatsError =
    seats != null && seats > 20 ? "当前套餐最多 20 个席位。" : undefined;

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="NumberField"
        lead="数字步进输入框：基于 Base UI NumberField，支持步进按钮、键盘/方向键、min/max、Intl 格式化、禁用与只读；既可独立带标签/描述/错误，也可放进 Field / Fieldset 使用。"
      />

      <Section
        title="实时示例"
        description="席位数用于校验与步进；预算使用 zh-CN 货币格式化。输入超过 20 会显示字段错误，禁用开关验证整组控件与读屏状态。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="状态">
              <Switch label="禁用" checked={disabled} onCheckedChange={setDisabled} />
            </Control>
          }
        >
          <div className="docs-form-stack">
            <NumberField
              label="席位数"
              description="包含所有者与待接受邀请，当前套餐上限 20 个。"
              required
              min={1}
              max={50}
              step={1}
              value={seats}
              onValueChange={setSeats}
              error={seatsError}
              disabled={disabled}
            />
            <NumberField
              label="月度预算（示例）"
              description="使用 Intl.NumberFormat 的货币格式。"
              locale="zh-CN"
              format={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
              step={100}
              min={0}
              defaultValue={1200}
              disabled={disabled}
            />
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                当前席位数：{seats ?? "空"}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={disabled}
                onClick={() => setSeats(4)}
              >
                重置
              </Button>
            </div>
          </div>
        </Demo>
      </Section>

      <Section title="状态与规格" description="独立字段壳与只读/禁用/错误态；输入框使用等宽数字，步进按钮不抢焦点。">
        <StateGrid
          items={[
            {
              label: "默认 + 描述",
              children: (
                <NumberField
                  label="默认"
                  description="1–50"
                  defaultValue={5}
                  min={1}
                  max={50}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: "必填 + 错误",
              children: (
                <NumberField
                  label="必填"
                  required
                  defaultValue={25}
                  max={20}
                  error="超过当前套餐上限"
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: "只读",
              children: (
                <NumberField
                  label="只读"
                  readOnly
                  defaultValue={3}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: "禁用",
              children: (
                <NumberField
                  label="禁用"
                  disabled
                  defaultValue={3}
                  className="docs-field-demo"
                />
              ),
            },
          ]}
        />
      </Section>

      <Section
        title="Field 与表单库集成"
        description="单独使用时内置字段壳和错误关联；放进 Field/Fieldset 时省略 label/description/error，由 Field 族连接控件与错误消息。"
      >
        <div className="docs-code-stack">
          <CodeBlock code={fieldCode} filename="Field + Fieldset" />
          <CodeBlock code={rhfCode} filename="React Hook Form" />
          <CodeBlock code={tanstackCode} filename="TanStack Form" />
        </div>
        <p className="docs-note">
          也可直接在 <code>&lt;Field name="seats"&gt;</code> 内使用{" "}
          <code>&lt;NumberField aria-label="席位数" /&gt;</code>。表单错误、pending 与服务端错误模式见{" "}
          <a href="#/patterns/form-errors">表单错误与提交</a>。
        </p>
      </Section>

      <Section title="Props">
        <PropsTable
          caption="NumberField props"
          rows={[
            {
              name: "label / description / error",
              type: "ReactNode",
              description:
                "内置字段壳；省略后可直接放进 Field/FieldLabel/FieldDescription/FieldError。error 设置 aria-invalid 并替换描述。",
            },
            {
              name: "value / defaultValue / onValueChange",
              type: "number | null / number / (value: number | null) => void",
              description: "受控或非受控原始数值；清空输入得到 null。",
            },
            {
              name: "onValueCommitted",
              type: "(value: number | null) => void",
              description: "失焦、步进按钮释放等提交时机回调。",
            },
            {
              name: "min / max / step",
              type: "number",
              default: "step 1",
              description: "范围与步进值；最小/最大边界禁用对应步进按钮。",
            },
            {
              name: "smallStep / largeStep",
              type: "number",
              description: "Alt / Shift 配合方向键与步进时使用的小步长/大步长。",
            },
            {
              name: "locale / format",
              type: "Intl.LocalesArgument / Intl.NumberFormatOptions",
              description: "输入显示格式化，例如货币、百分比与千分位。",
            },
            {
              name: "disabled / readOnly / required / name / id",
              type: "原生语义属性",
              description: "禁用、只读、必填语义与表单提交 name；id 关联标签。",
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: "控件高度 32px / 36px，步进按钮宽度随尺寸收缩。",
            },
            {
              name: "decrementLabel / incrementLabel",
              type: "string",
              description:
                "减少/增加按钮的可访问名称；默认读取 VisibleUIProvider messages.numberFieldDecrement / numberFieldIncrement。",
            },
            {
              name: "className / inputClassName",
              type: "string",
              description: "className 合并到外层 .vis-field（或根）；inputClassName 合并到 .vis-number-field__input。",
            },
            {
              name: "aria-label / aria-labelledby / aria-describedby",
              type: "ARIA",
              description: "没有可见标签或使用 Field 时提供可访问名称与描述关联。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "输入框使用原生 input + aria-roledescription=\"Number field\"，通过 label/FieldLabel 命名；步进按钮是可聚焦的 button 并带可配置名称。",
            "错误通过 aria-invalid 与 aria-describedby 连接到输入框；禁用与只读分别用 disabled / readonly 表达，样式与语义一致。",
            "整数、小数、货币格式由 Intl.NumberFormat 呈现；屏幕阅读器读到格式化后的文本。",
            "Fieldset disabled 会传播到输入框与步进按钮；步进按钮到达 min/max 时禁用。",
          ]}
          keys={[
            { keys: ["ArrowUp", "ArrowDown"], action: "按 step 增加/减少数值" },
            { keys: ["Shift", "ArrowUp"], action: "按 largeStep 大步增加" },
            { keys: ["Alt", "ArrowUp"], action: "按 smallStep 小步增加" },
            { keys: ["Home", "End"], action: "跳到 min / max" },
            { keys: ["Tab"], action: "在输入框与步进按钮间移动焦点" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "数字量（席位、天数、预算）用 NumberField；自由文本数字（邮编、验证码）用 TextField。",
            "给出明确 min/max 与 step，进入 Field 时把错误放在 FieldError 并通过 invalid 关闭描述。",
            "需要服务端拒绝时展示字段级 error + 页面级 Alert，别只显示 toast。",
          ]}
          donts={[
            "不要自己拼一组 −/+ 按钮和原生 number input——步进语义、键盘与格式化交给 NumberField。",
            "不要把非法范围静默夹紧后再假装保存成功；校验错误要可见。",
            "不要禁用字段却仍要求必填星号；禁用态隐藏或改为只读说明。",
          ]}
        />
      </Section>
    </>
  );
}
