const en = {
  metaTitle: "Field",
  metaDescription:
    "Composable form field foundation that links labels, descriptions, errors and ARIA attributes automatically.",
  eyebrow: "COMPONENTS · FORMS",
  title: "Field",
  lead: "Composable form field foundation that links labels, descriptions, errors and ARIA attributes automatically.",
  code: `<form onSubmit={save}>
  <Fieldset>
    <FieldsetLegend>Account settings</FieldsetLegend>
    <Field name="workspace" invalid={nameMissing}>
      <FieldLabel required>Workspace name</FieldLabel>
      <FieldControl value={name} onChange={(e) => setName(e.target.value)} required />
      <FieldDescription>Shown in the sidebar and invitation emails.</FieldDescription>
      <FieldError match={nameMissing}>Name is required.</FieldError>
    </Field>
    <Field name="email" invalid={Boolean(emailError)}>
      <FieldLabel required>Email</FieldLabel>
      <FieldControl type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <FieldError match={Boolean(emailError)}>{emailError}</FieldError>
    </Field>
    <Button type="submit">Save settings</Button>
  </Fieldset>
</form>`,
  rhfCode: `<Controller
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
/>`,
  tanstackCode: `<form.Field name="email" validators={{ onChange: emailValidator }}>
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
</form.Field>`,
  demoTitle: "Playground",
  demoDescription:
    "Full account form: required validation, helper text, server errors and submit feedback. Click Save to see errors, or toggle the server error switch to simulate an external validation failure.",
  controlServer: "server",
  serverErrorLabel: "Server error",
  legend: "Account settings",
  workspaceLabel: "Workspace name",
  workspaceDescription: "Shown in the sidebar and invitation emails.",
  workspaceError: "Name is required.",
  emailLabel: "Email",
  emailDescription: "Used for deployment and billing notifications.",
  emailServerError: "That email is already taken (server error demo).",
  emailInvalidError: "Enter a valid email address.",
  organizationLabel: "Organization",
  organizationDescription: "Disabled example: inherited from the current workspace.",
  saveButton: "Save settings",
  savedStatus: "Settings saved",
  waitingStatus: "Waiting to save",
  statesTitle: "States and specs",
  stateDefaultDescLabel: "Default + description",
  stateDisplayLabel: "Display name",
  stateDisplayDescription: "Shown at the bottom of the sidebar.",
  stateRequiredLabel: "Required",
  stateTokenLabel: "Token name",
  stateErrorLabel: "Error",
  stateDisabledLabel: "Disabled",
  stateWorkspaceIdLabel: "Workspace ID",
  stateDisabledDescription: "Read-only identifier that cannot be changed in the workspace.",
  stateFieldsetLegend: "Notifications",
  stateDigestLabel: "Digest recipients",
  propsTitle: "Props",
  propsCaption: "Field family props",
  propNameDesc:
    "Field name (form submission / server error mapping), disabled, external invalid state; validate supports sync or async custom validation.",
  propValidationDesc: "When custom validation runs and its debounce; defaults to onSubmit.",
  propLabelRequiredDesc:
    "Shows an aria-hidden required asterisk; also set required on the control.",
  propControlDesc:
    "Renders an input by default; use render for a textarea and similar elements; native props and ref are forwarded.",
  propDescErrorDesc:
    "Description and error are registered to the control's aria-describedby; FieldError supports match and external invalid state, with role=alert by default.",
  propFieldsetDesc:
    "Semantic fieldset with a shared legend; disabled propagates to inner controls.",
  propClassNameDesc:
    "className merges with stable .vis-* classes; render inherits Base UI delegation semantics without exposing internal namespaces.",
  integrationTitle: "Form libraries and server errors",
  integrationDescription:
    "VisibleUI does not ship a form state library. Base UI Field owns field semantics, native constraints and message wiring, while state lives in React Hook Form, TanStack Form or your app.",
  rhfFilename: "React Hook Form",
  tanstackFilename: "TanStack Form",
  noteBefore: "Server errors: pass an external ",
  noteCodeInvalid: "invalid",
  noteAfterInvalid: " to ",
  noteCodeField: "Field",
  noteAfterField: " and render the error message with ",
  noteCodeFieldError: "<FieldError match>",
  noteAfterFieldError:
    "; native constraints (required, minLength, pattern) continue to be validated by Base UI Field and linked via ",
  noteCodeAriaInvalid: "aria-invalid",
  noteSlash: " / ",
  noteCodeAriaDescribedBy: "aria-describedby",
  noteEnd: ".",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "FieldLabel automatically links to the FieldControl id; provide aria-label when there is no visible label.",
    "FieldDescription and FieldError automatically enter the control's aria-describedby; the error state also sets aria-invalid and data-invalid.",
    "FieldError uses role=\"alert\" by default, so screen readers announce the error text after submit or validation fails, matched to the control's message id.",
    "Fieldset uses a native fieldset and FieldsetLegend provides the accessible name; disabled propagates to every inner control.",
    "With native constraints the browser and Base UI own validity; external invalid suits server responses or form-library-managed state.",
  ],
  keys: [
    { keys: ["Tab"], action: "Move focus between field controls" },
    { keys: ["Shift", "Tab"], action: "Return to the previous field" },
    { keys: ["Enter"], action: "Submit from inside the form (when a button is focused)" },
  ],
  dos: [
    "Prefer Field + FieldLabel + FieldControl for custom fields; keep TextField / TextArea / Select for simple single-line, multiline and dropdown inputs.",
    "Put errors in FieldError so screen readers hear them via aria-describedby; server errors and local validation share the same message channel.",
    "Group related controls with Fieldset + FieldsetLegend for clear semantics and automatic disabled propagation.",
  ],
  donts: [
    "Don't hand-write label/for, aria-describedby and error ids in your app; let the Field family wire them automatically.",
    "Don't treat Field as a form state library; complex form state still belongs to React Hook Form, TanStack Form or your app.",
    "Don't express errors by border color alone, and don't omit error text or hide errors behind color only.",
  ],
};

const zh: typeof en = {
  metaTitle: "Field",
  metaDescription: "可组合的表单字段底座，自动关联标签、描述、错误与 ARIA 属性。",
  eyebrow: "COMPONENTS · FORMS",
  title: "Field",
  lead: "可组合的表单字段底座，自动关联标签、描述、错误与 ARIA 属性。",
  code: `<form onSubmit={save}>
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
</form>`,
  rhfCode: `<Controller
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
/>`,
  tanstackCode: `<form.Field name="email" validators={{ onChange: emailValidator }}>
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
</form.Field>`,
  demoTitle: "实时示例",
  demoDescription:
    "完整账户表单：必填校验、字段说明、服务端错误与提交反馈。点击保存查看错误，切换服务端错误模拟外部校验失败。",
  controlServer: "server",
  serverErrorLabel: "服务端错误",
  legend: "账户设置",
  workspaceLabel: "工作区名称",
  workspaceDescription: "显示在侧边栏与邀请邮件中。",
  workspaceError: "名称为必填项。",
  emailLabel: "邮箱",
  emailDescription: "用于接收部署与账单通知。",
  emailServerError: "该邮箱已被占用（服务端错误示例）。",
  emailInvalidError: "请输入有效的邮箱地址。",
  organizationLabel: "组织",
  organizationDescription: "禁用态示例：由当前工作区继承。",
  saveButton: "保存设置",
  savedStatus: "已保存设置",
  waitingStatus: "等待保存",
  statesTitle: "状态与规格",
  stateDefaultDescLabel: "默认 + 描述",
  stateDisplayLabel: "显示名称",
  stateDisplayDescription: "显示在侧栏底部。",
  stateRequiredLabel: "必填",
  stateTokenLabel: "令牌名称",
  stateErrorLabel: "错误",
  stateDisabledLabel: "禁用",
  stateWorkspaceIdLabel: "工作区 ID",
  stateDisabledDescription: "只读标识，无法在工作区修改。",
  stateFieldsetLegend: "通知",
  stateDigestLabel: "摘要收件人",
  propsTitle: "Props",
  propsCaption: "Field family props",
  propNameDesc:
    "字段名（表单提交/服务端错误映射）、禁用、外部无效态；validate 支持同步/异步自定义校验。",
  propValidationDesc: "自定义校验触发时机与防抖；默认 onSubmit。",
  propLabelRequiredDesc: "显示 aria-hidden 的必填星号；同时请给控件设置 required。",
  propControlDesc: "默认渲染 input；可通过 render 换成 textarea 等，原生属性和 ref 透传。",
  propDescErrorDesc:
    "自动注册到控件 aria-describedby 的说明/错误；FieldError 支持 match 与外部 invalid 状态，默认 role=alert。",
  propFieldsetDesc: "语义 fieldset + 共享 legend；disabled 会传播到内部控件。",
  propClassNameDesc:
    "className 与稳定 .vis-* 类合并；render 继承 Base UI 委托语义（不额外暴露内部命名空间）。",
  integrationTitle: "表单库与服务端错误集成",
  integrationDescription:
    "VisibleUI 不自建表单状态库。Base UI Field 负责字段语义、原生约束与消息关联，状态交由 React Hook Form、TanStack Form 或应用本身。",
  rhfFilename: "React Hook Form",
  tanstackFilename: "TanStack Form",
  noteBefore: "服务端错误：将外部 ",
  noteCodeInvalid: "invalid",
  noteAfterInvalid: " 传给 ",
  noteCodeField: "Field",
  noteAfterField: "，并用 ",
  noteCodeFieldError: "<FieldError match>",
  noteAfterFieldError:
    " 显示错误文案；原生约束（required、minLength、pattern）继续由 Base UI Field 校验并关联 ",
  noteCodeAriaInvalid: "aria-invalid",
  noteSlash: " / ",
  noteCodeAriaDescribedBy: "aria-describedby",
  noteEnd: "。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "FieldLabel 自动关联 FieldControl 的 id；没有可见标签时必须提供 aria-label。",
    "FieldDescription 与 FieldError 自动进入控件的 aria-describedby；错误态同时设置 aria-invalid 与 data-invalid。",
    "FieldError 默认 role=\"alert\"，提交/校验失败后读屏会播报错误文本，并与控件消息 id 对应。",
    "Fieldset 使用原生 fieldset，FieldsetLegend 作为可访问名称；disabled 传播给内部所有控件。",
    "使用原生约束时浏览器/Base UI 负责有效性状态；外部 invalid 适合服务端返回或表单库接管。",
  ],
  keys: [
    { keys: ["Tab"], action: "在字段控件间移动焦点" },
    { keys: ["Shift", "Tab"], action: "返回上一个字段" },
    { keys: ["Enter"], action: "在表单内提交（按钮聚焦时）" },
  ],
  dos: [
    "优先用 Field + FieldLabel + FieldControl 组合自定义字段；简单单行/多行/下拉继续用 TextField / TextArea / Select。",
    "把错误放在 FieldError 中，让屏幕阅读器通过 aria-describedby 读到；服务端错误与本地校验用同一文案通道。",
    "多个相关控件用 Fieldset + FieldsetLegend 成组，语义清楚且禁用态自动传播。",
  ],
  donts: [
    "不要在应用里重复手写 label/for、aria-describedby 与错误 id；交给 Field 族自动连接。",
    "不要把 Field 当成表单状态库——复杂表单状态仍由 React Hook Form / TanStack Form / 应用管理。",
    "不要只改边框颜色表达错误，也不要省略错误文字或把错误藏起来只留颜色。",
  ],
};

export const fieldCopy = { en, "zh-CN": zh };
