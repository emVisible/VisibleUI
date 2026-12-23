import { useState } from "react";
import type { FormEvent } from "react";
import {
  Alert,
  Button,
  Combobox,
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  NumberField,
  Switch,
  useToast,
} from "@visible-ui/react";
import type { ComboboxOption } from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Control,
  Demo,
  DoDont,
  PageHeader,
  Section,
} from "../../components/PageBlocks";

const ROLE_OPTIONS: ComboboxOption[] = [
  { value: "admin", label: "管理员", description: "管理成员与计费" },
  { value: "editor", label: "编辑", description: "编辑工作区内容" },
  { value: "viewer", label: "只读", description: "查看与导出" },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const code = `<form noValidate onSubmit={handleSubmit}>
  <Fieldset>
    <FieldsetLegend>邀请成员</FieldsetLegend>
    <Field name="email" invalid={Boolean(errors.email)}>
      <FieldLabel required>邮箱</FieldLabel>
      <FieldControl type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <FieldError match={Boolean(errors.email)}>{errors.email}</FieldError>
    </Field>
    <NumberField label="席位数" min={1} max={10} value={seats} onValueChange={setSeats} error={errors.seats} />
    <Button type="submit" loading={pending}>发送邀请</Button>
  </Fieldset>
</form>`;

const rhfCode = `import { Controller, useForm } from "react-hook-form";
import { Button, Field, FieldControl, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

type InviteValues = { email: string; seats: number };

const { control, handleSubmit, formState, setError } = useForm<InviteValues>({
  defaultValues: { email: "", seats: 3 },
  mode: "onBlur",
});

const onSubmit = handleSubmit(async (values) => {
  const result = await inviteMember(values); // 服务端返回字段错误
  if (!result.ok) setError("email", { message: result.message });
});

<form noValidate onSubmit={onSubmit}>
  <Field name="email" invalid={Boolean(formState.errors.email)}>
    <FieldLabel required>邮箱</FieldLabel>
    <Controller
      name="email"
      control={control}
      rules={{
        required: "请输入邮箱",
        pattern: { value: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, message: "邮箱格式不正确" },
      }}
      render={({ field }) => <FieldControl {...field} type="email" required />}
    />
    <FieldError match={Boolean(formState.errors.email)}>{formState.errors.email?.message}</FieldError>
  </Field>
  <Controller
    name="seats"
    control={control}
    rules={{ min: { value: 1, message: "至少 1 个席位" }, max: { value: 10, message: "最多 10 个席位" } }}
    render={({ field }) => (
      <NumberField
        label="席位数"
        ref={field.ref}
        min={1}
        max={10}
        value={field.value}
        onValueChange={(next) => field.onChange(next ?? 0)}
        onBlur={field.onBlur}
        error={formState.errors.seats?.message}
      />
    )}
  />
  <Button type="submit" loading={formState.isSubmitting}>发送邀请</Button>
</form>`;

const tanstackCode = `import { useForm } from "@tanstack/react-form";
import { Button, Field, FieldError, FieldLabel, FieldControl } from "@visible-ui/react";

function InviteForm() {
  const form = useForm({
    defaultValues: { email: "" },
    onSubmit: async ({ value, formApi }) => {
      const result = await inviteMember(value);
      if (!result.ok) formApi.setFieldMeta("email", (meta) => ({ ...meta, errorMap: { onSubmit: result.message } }));
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="email"
        validators={{
          onSubmit: ({ value }) => (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) ? "邮箱格式不正确" : undefined),
        }}
      >
        {(field) => {
          const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field name="email" invalid={invalid}>
              <FieldLabel required>邮箱</FieldLabel>
              <FieldControl
                type="email"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                required
              />
              <FieldError match={invalid}>{field.state.meta.errors.join("，")}</FieldError>
            </Field>
          );
        }}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" loading={isSubmitting}>发送邀请</Button>
        )}
      </form.Subscribe>
    </form>
  );
}`;

const rscCode = `// app/invite/actions.ts (server)
"use server";
export async function inviteAction(prevState: InviteState, formData: FormData): Promise<InviteState> {
  const email = String(formData.get("email") ?? "");
  if (!email) return { fieldErrors: { email: "请输入邮箱" } };
  await inviteMember({ email, seats: Number(formData.get("seats") ?? 3) });
  return { ok: true, fieldErrors: {} };
}

// app/invite/invite-form.tsx (client boundary)
"use client";
const [state, formAction, pending] = useActionState(inviteAction, initialState);
<Field name="email" invalid={Boolean(state.fieldErrors.email)}>
  <FieldLabel required>邮箱</FieldLabel>
  <FieldControl name="email" type="email" required aria-invalid={Boolean(state.fieldErrors.email)} />
  <FieldError match={Boolean(state.fieldErrors.email)}>{state.fieldErrors.email}</FieldError>
</Field>
<Button type="submit" loading={pending}>发送邀请</Button>`;

export function FormErrorsPatternPage() {
  const toast = useToast();
  const [email, setEmail] = useState("ada@");
  const [seats, setSeats] = useState<number | null>(2);
  const [role, setRole] = useState<string | null>("editor");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [serverError, setServerError] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const emailMissing = !email.trim();
  const emailInvalid = Boolean(email.trim()) && !emailPattern.test(email.trim());
  const seatsInvalid = seats == null || seats < 1 || seats > 10;
  const roleMissing = !role;
  const localInvalid =
    (submitted && (emailMissing || emailInvalid)) ||
    (submitted && seatsInvalid) ||
    (submitted && roleMissing);
  const emailError =
    serverMessage ??
    (submitted && emailMissing
      ? "请输入邮箱。"
      : submitted && emailInvalid
        ? "请输入有效的邮箱地址。"
        : undefined);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaved(false);
    setServerMessage(null);
    if (emailMissing || emailInvalid || seatsInvalid || roleMissing) return;
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      if (serverError) {
        setServerMessage("该邮箱已被邀请，请更换邮箱或检查待处理邀请。");
        toast.add({
          title: "邀请发送失败",
          description: "服务端拦截了重复邀请。",
          type: "danger",
        });
        return;
      }
      setSaved(true);
      toast.add({
        title: "邀请已发送",
        description: `${email.trim()} 将收到加入工作区的邀请。`,
        type: "success",
      });
    }, 400);
  };

  const reset = () => {
    setEmail("ada@");
    setSeats(2);
    setRole("editor");
    setSubmitted(false);
    setPending(false);
    setSaved(false);
    setServerError(false);
    setServerMessage(null);
  };

  return (
    <>
      <PageHeader
        eyebrow="PATTERNS · FORMS"
        title="表单错误与提交"
        lead="字段级校验、服务端错误映射、pending 与成功反馈的标准写法：Field/Fieldset 负责语义与 ARIA 关联，NumberField/Combobox 复用同一错误轨道，toast 只做完成反馈，不替代字段错误。"
      />

      <Section
        title="实时示例"
        description="尝试清空邮箱、输入错误格式、把席位调到 1–10 之外、取消角色或打开服务端错误后提交。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="服务端">
              <Switch
                label="模拟服务端错误"
                checked={serverError}
                onCheckedChange={(checked) => {
                  setServerError(checked);
                  setServerMessage(null);
                  setSaved(false);
                }}
              />
            </Control>
          }
        >
          <form className="docs-form-stack" noValidate onSubmit={handleSubmit}>
            {localInvalid ? (
              <Alert tone="warning" title="请修正表单中的错误">
                错误已标在对应字段下方，并通过 aria-describedby 关联。
              </Alert>
            ) : serverMessage ? (
              <Alert tone="danger" title="服务端拒绝了请求" role="alert">
                {serverMessage}
              </Alert>
            ) : null}
            <Fieldset>
              <FieldsetLegend>邀请成员</FieldsetLegend>
              <Field name="email" invalid={Boolean(emailError)}>
                <FieldLabel required>邮箱</FieldLabel>
                <FieldControl
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSaved(false);
                    setServerMessage(null);
                  }}
                  required
                />
                <FieldDescription>邀请链接会发送到这个邮箱。</FieldDescription>
                <FieldError match={Boolean(emailError)}>{emailError}</FieldError>
              </Field>
              <NumberField
                label="席位数"
                required
                min={1}
                max={10}
                step={1}
                value={seats}
                onValueChange={(value) => {
                  setSeats(value);
                  setSaved(false);
                  setServerMessage(null);
                }}
                description="单次邀请最多 10 个席位。"
                error={submitted && seatsInvalid ? "席位数必须在 1–10 之间。" : undefined}
              />
              <Combobox
                label="角色"
                required
                options={ROLE_OPTIONS}
                value={role}
                onValueChange={(value) => {
                  setRole(typeof value === "string" ? value : null);
                  setSaved(false);
                }}
                error={submitted && roleMissing ? "请选择角色。" : undefined}
                description="决定对方加入后的权限。"
                placeholder="选择角色…"
              />
              <div className="docs-form-actions">
                <Button type="submit" loading={pending}>
                  发送邀请
                </Button>
                <Button variant="secondary" type="button" onClick={reset} disabled={pending}>
                  重置
                </Button>
                <span className="docs-live" role="status" aria-live="polite">
                  {pending ? "正在发送…" : saved ? "邀请已发送" : "等待提交"}
                </span>
              </div>
            </Fieldset>
          </form>
        </Demo>
      </Section>

      <Section title="状态与规格" description="表单错误的五个关键状态；同一错误文案始终出现在字段附近。">
        <div className="docs-state-stack docs-state-stack--two">
          <div className="docs-state">
            <span className="docs-state__label">初始 / 加载 / 成功</span>
            <span className="docs-state__text">
              初始无错误；提交后按钮 loading 并禁用重复提交；成功后按钮恢复、状态文本更新，并用 Toast 给出完成反馈。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">字段校验错误</span>
            <span className="docs-state__text">
              FieldName + FieldError（role=alert）+ aria-invalid/aria-describedby；错误文本同时出现在摘要 Alert 顶部。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">服务端错误</span>
            <span className="docs-state__text">
              服务端把错误映射回具体字段（如邮箱重复）；保留用户输入、不重置表单，并在页面级 Alert 重复说明。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">禁用与只读</span>
            <span className="docs-state__text">
              禁用字段用 disabled/Fieldset disabled，保留描述但不显示必填星号；只读值用 readOnly 或禁用态展示。
            </span>
          </div>
        </div>
      </Section>

      <Section
        title="React Hook Form 与 TanStack Form 集成"
        description="表单状态仍由应用或表单库管理；VisibleUI 只提供字段语义、错误/描述关联与受控输入。以下示例已按相同 API 在 packages/react/test/forms.test.tsx 中接入两个库执行验证。"
      >
        <div className="docs-code-stack">
          <CodeBlock code={rhfCode} filename="React Hook Form" />
          <CodeBlock code={tanstackCode} filename="TanStack Form" />
        </div>
        <p className="docs-note">
          Controller / <code>form.Field</code> 把 <code>value</code>、<code>onChange</code> 与{" "}
          <code>onBlur</code> 接到 NumberField/Combobox；Field 的 <code>invalid</code> 与{" "}
          <code>FieldError match</code> 使用同一个错误布尔值，避免两套显示状态。
        </p>
      </Section>

      <Section
        title="服务端错误与 RSC action"
        description="React 19 Server Action 可以配合原生 form 提交；展示 action 返回字段错误需要一个小型客户端边界。"
      >
        <CodeBlock code={rscCode} filename="RSC action + FieldError" />
        <ul className="docs-note-list">
          <li>Server Action 返回可序列化的 <code>{"{ ok, fieldErrors }"}</code>，客户端边界用 <code>useActionState</code> 接收并映射到 Field 的 invalid / FieldError。</li>
          <li>提交 pending 使用 <code>useActionState</code> 的 <code>isPending</code> 或 <code>useFormStatus</code> 的 pending，传给 Button 的 loading 属性；不要自行禁用整个表单导致错误不可修正。</li>
          <li>原生约束字段与错误提示保持 name/id 对应；需要即时校验时仍可在客户端边界内使用 RHF / TanStack Form，再调用 Server Action。</li>
          <li>Server Action 文件只在服务端导入数据层；客户端组件只接收 action 函数与可序列化状态，不要把服务端凭据/函数传入客户端组件。</li>
        </ul>
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "每个字段有可见标签；FieldLabel required 显示 aria-hidden 星号，同时控件设置 required。",
            "错误与描述通过 FieldError/FieldDescription 自动进入 aria-describedby；提交后 aria-invalid 设为 true，错误容器默认 role=\"alert\"。",
            "摘要 Alert 与字段错误同时在 DOM 中，但摘要不抢焦点；焦点停留在提交按钮或首个错误字段由应用决定，示例保留用户输入。",
            "Combobox 与 NumberField 的键盘行为沿用各自组件：方向键移动/步进，Esc 关闭，Tab 离开字段。",
          ]}
          keys={[
            { keys: ["Tab"], action: "在字段与操作按钮间移动" },
            { keys: ["Enter"], action: "在提交按钮上触发表单提交" },
            { keys: ["Space"], action: "切换 Switch 控件" },
            { keys: ["Esc"], action: "关闭打开的 Combobox 弹层" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "把客户端校验规则与服务端错误写进同一个字段错误显示路径，用户始终在字段旁看到下一步。",
            "服务端错误保留已输入值，只在成功提交后重置或关闭表单。",
            "pending 时给提交按钮 loading 状态并阻止重复提交；仍在字段级标记错误。",
          ]}
          donts={[
            "不要只弹 Toast 说提交失败；用户不知道哪个字段需要修改。",
            "不要为每个字段手写 aria-describedby 与 id 拼接，交给 Field/FieldError。",
            "不要在错误态隐藏描述文本；错误出现时替换描述，修正后恢复。",
          ]}
        />
      </Section>
    </>
  );
}
