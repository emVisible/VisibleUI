import { useState } from "react";
import {
  Button,
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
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

const code = `<form onSubmit={save}>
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
</form>`;

const rhfCode = `<Controller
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
/>`;

const tanstackCode = `<form.Field name="email" validators={{ onChange: emailValidator }}>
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
</form.Field>`;

const emailValid = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function FieldPage() {
  const [name, setName] = useState("Ametrine");
  const [email, setEmail] = useState("ada@ametrine.dev");
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(false);
  const [saved, setSaved] = useState(false);

  const nameMissing = submitted && !name.trim();
  const emailInvalid = submitted && !emailValid(email.trim());
  const emailError = serverError
    ? "该邮箱已被占用（服务端错误示例）。"
    : emailInvalid
      ? "请输入有效的邮箱地址。"
      : undefined;

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="Field"
        lead="可组合的表单底座：Field / Fieldset 基于 Base UI，自动连接标签、描述、错误、原生约束校验与 aria-describedby/aria-invalid。现有 TextField / TextArea / Select 继续作为独立字段壳；自定义组合、服务端错误或表单库集成时使用 Field 族。"
      />

      <Section
        title="实时示例"
        description="完整账户表单：必填校验、字段说明、服务端错误与提交反馈。点击保存查看错误，切换服务端错误模拟外部校验失败。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="server">
              <Switch
                label="服务端错误"
                checked={serverError}
                onCheckedChange={(checked) => {
                  setServerError(checked);
                  setSaved(false);
                }}
              />
            </Control>
          }
        >
          <form
            className="docs-form-demo"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
              setSaved(false);
              if (!name.trim() || !emailValid(email.trim()) || serverError) return;
              setSaved(true);
            }}
          >
            <Fieldset>
              <FieldsetLegend>账户设置</FieldsetLegend>
              <Field name="workspace" invalid={nameMissing} touched={nameMissing}>
                <FieldLabel required>工作区名称</FieldLabel>
                <FieldControl
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setSaved(false);
                  }}
                  required
                />
                <FieldDescription>显示在侧边栏与邀请邮件中。</FieldDescription>
                <FieldError match={nameMissing}>名称为必填项。</FieldError>
              </Field>
              <Field name="email" invalid={Boolean(emailError)} touched={Boolean(emailError)}>
                <FieldLabel required>邮箱</FieldLabel>
                <FieldControl
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSaved(false);
                    if (serverError) setServerError(false);
                  }}
                  required
                />
                <FieldDescription>用于接收部署与账单通知。</FieldDescription>
                <FieldError match={Boolean(emailError)}>{emailError}</FieldError>
              </Field>
              <Field name="organization" disabled>
                <FieldLabel>组织</FieldLabel>
                <FieldControl defaultValue="Ametrine" disabled />
                <FieldDescription>禁用态示例：由当前工作区继承。</FieldDescription>
              </Field>
              <div className="docs-form-actions">
                <Button type="submit">保存设置</Button>
                <span className="docs-live" role="status" aria-live="polite">
                  {saved ? "已保存设置" : "等待保存"}
                </span>
              </div>
            </Fieldset>
          </form>
        </Demo>
      </Section>

      <Section title="状态与规格">
        <StateGrid
          items={[
            {
              label: "默认 + 描述",
              children: (
                <Field name="display" className="docs-field-demo">
                  <FieldLabel>显示名称</FieldLabel>
                  <FieldControl placeholder="Ada" />
                  <FieldDescription>显示在侧栏底部。</FieldDescription>
                </Field>
              ),
            },
            {
              label: "必填",
              children: (
                <Field name="required-demo" className="docs-field-demo">
                  <FieldLabel required>令牌名称</FieldLabel>
                  <FieldControl required placeholder="token.name" />
                </Field>
              ),
            },
            {
              label: "错误",
              children: (
                <Field name="error-demo" invalid className="docs-field-demo">
                  <FieldLabel>邮箱</FieldLabel>
                  <FieldControl type="email" defaultValue="ada@" />
                  <FieldError match>请输入有效的邮箱地址。</FieldError>
                </Field>
              ),
            },
            {
              label: "禁用",
              children: (
                <Field name="disabled-demo" disabled className="docs-field-demo">
                  <FieldLabel>工作区 ID</FieldLabel>
                  <FieldControl defaultValue="ws_ametrine" disabled />
                  <FieldDescription>只读标识，无法在工作区修改。</FieldDescription>
                </Field>
              ),
            },
            {
              label: "Fieldset",
              children: (
                <Fieldset className="docs-field-demo">
                  <FieldsetLegend>通知</FieldsetLegend>
                  <Field name="digest-demo">
                    <FieldLabel>摘要收件人</FieldLabel>
                    <FieldControl placeholder="ops@example.com" />
                  </Field>
                </Fieldset>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Field family props"
          rows={[
            {
              name: "Field.name / disabled / invalid / validate",
              type: "Base UI Field.Root props",
              description:
                "字段名（表单提交/服务端错误映射）、禁用、外部无效态；validate 支持同步/异步自定义校验。",
            },
            {
              name: "Field.validationMode / validationDebounceTime",
              type: '"onSubmit" | "onBlur" | "onChange" / number',
              description: "自定义校验触发时机与防抖；默认 onSubmit。",
            },
            {
              name: "FieldLabel.required",
              type: "boolean",
              default: "false",
              description: "显示 aria-hidden 的必填星号；同时请给控件设置 required。",
            },
            {
              name: "FieldControl",
              type: "Base UI Field.Control props",
              description: "默认渲染 input；可通过 render 换成 textarea 等，原生属性和 ref 透传。",
            },
            {
              name: "FieldDescription / FieldError",
              type: "Base UI Description / Error props",
              description:
                "自动注册到控件 aria-describedby 的说明/错误；FieldError 支持 match 与外部 invalid 状态，默认 role=alert。",
            },
            {
              name: "Fieldset / FieldsetLegend",
              type: "Base UI Fieldset.Root / Legend props",
              description: "语义 fieldset + 共享 legend；disabled 会传播到内部控件。",
            },
            {
              name: "className / render",
              type: "string / Base UI render",
              description:
                "className 与稳定 .vis-* 类合并；render 继承 Base UI 委托语义（不额外暴露内部命名空间）。",
            },
          ]}
        />
      </Section>

      <Section
        title="表单库与服务端错误集成"
        description="VisibleUI 不自建表单状态库。Base UI Field 负责字段语义、原生约束与消息关联，状态交由 React Hook Form、TanStack Form 或应用本身。"
      >
        <div className="docs-code-stack">
          <CodeBlock code={rhfCode} filename="React Hook Form" />
          <CodeBlock code={tanstackCode} filename="TanStack Form" />
        </div>
        <p className="docs-note">
          服务端错误：将外部 <code>invalid</code> 传给 <code>Field</code>，并用{" "}
          <code>&lt;FieldError match&gt;</code> 显示错误文案；原生约束（required、minLength、pattern）继续由
          Base UI Field 校验并关联 <code>aria-invalid</code> / <code>aria-describedby</code>。
        </p>
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "FieldLabel 自动关联 FieldControl 的 id；没有可见标签时必须提供 aria-label。",
            "FieldDescription 与 FieldError 自动进入控件的 aria-describedby；错误态同时设置 aria-invalid 与 data-invalid。",
            "FieldError 默认 role=\"alert\"，提交/校验失败后读屏会播报错误文本，并与控件消息 id 对应。",
            "Fieldset 使用原生 fieldset，FieldsetLegend 作为可访问名称；disabled 传播给内部所有控件。",
            "使用原生约束时浏览器/Base UI 负责有效性状态；外部 invalid 适合服务端返回或表单库接管。",
          ]}
          keys={[
            { keys: ["Tab"], action: "在字段控件间移动焦点" },
            { keys: ["Shift", "Tab"], action: "返回上一个字段" },
            { keys: ["Enter"], action: "在表单内提交（按钮聚焦时）" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "优先用 Field + FieldLabel + FieldControl 组合自定义字段；简单单行/多行/下拉继续用 TextField / TextArea / Select。",
            "把错误放在 FieldError 中，让屏幕阅读器通过 aria-describedby 读到；服务端错误与本地校验用同一文案通道。",
            "多个相关控件用 Fieldset + FieldsetLegend 成组，语义清楚且禁用态自动传播。",
          ]}
          donts={[
            "不要在应用里重复手写 label/for、aria-describedby 与错误 id；交给 Field 族自动连接。",
            "不要把 Field 当成表单状态库——复杂表单状态仍由 React Hook Form / TanStack Form / 应用管理。",
            "不要只改边框颜色表达错误，也不要省略错误文字或把错误藏起来只留颜色。",
          ]}
        />
      </Section>
    </>
  );
}
