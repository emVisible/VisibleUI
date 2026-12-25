# 模式

八个真实任务页，展示如何用 VisibleUI 组合出完整的交互与状态闭环。

## 实时示例

完整工作区设置：表单校验 → pending → 保存成功/服务端错误；成员表支持搜索、筛选、排序、分页、选择、添加抽屉与确认移除撤销。

## 状态与规格

任务页覆盖的交互与反馈状态，可在上方「演示状态」直接复现。

- **保存流程**: 等待保存 → 正在保存（按钮 loading + aria-busy）→ 已保存 Toast；字段错误显示 FieldError + 摘要 Alert；服务端错误映射回工作区名称并弹出错误 Toast。
- **成员表状态**: 正常（搜索 / 角色与状态筛选 / 排序 / 分页 / 选择）、加载中（role=status 骨架）、错误（role=alert + 重试）、空结果（清除筛选按钮）、紧凑密度。
- **抽屉与确认**: 添加成员使用右侧 Drawer（焦点陷阱、Esc/遮罩关闭、滚动锁、关闭后归还焦点）；移除所选进入 role=alertdialog 确认，取消按钮初始聚焦。
- **撤销与异步目录**: 移除确认后弹出带「撤销」的 Toast，撤销恢复成员行；审批人搜索 200ms 延迟显示加载行，目录错误显示 loadError 且不误报空结果。

## 契约与结构

整页只组合已公开的 VisibleUI API，没有内联行为补丁或未导出的内部原语。

- **表单：** Field / Fieldset / NumberField / Combobox（单选异步 + 多选标签）/ Switch / Button；校验、错误关联与 pending 状态全部由组件契约完成。
- **数据：** DataTable（基于 Table + TextField + Select + Checkbox + Skeleton）；行为列与筛选谓词由页面提供，DataTable 保持非受控分页与受控选择两种模式。
- **反馈与浮层：** Drawer（右侧面板）、Dialog（role=alertdialog，size=sm，隐藏右上角关闭）、Toast（Provider 在应用根部，页面通过 useToast 添加）。
- **布局与样式：** 页面只使用文档布局类与组件自带类（.vis-*）；颜色、间距、字体与圆角全部来自令牌，不新增主题。

## 无障碍与键盘

### 无障碍

- 表单错误通过 Field/FieldError 的 aria-invalid、aria-describedby 与 role="alert" 播报；FieldsetLegend 为每组控件命名。
- 保存按钮 loading 时 aria-busy 并禁用；保存状态在 role="status" 区域礼貌播报；服务端错误同时在 Alert 与字段错误出现。
- Combobox 支持输入筛选、方向键高亮、Enter 选择、Esc 关闭回到输入框；多选标签可 Backspace 移除，异步加载/错误行可被读屏听到。
- 成员表使用原生表格语义；可排序表头带 aria-sort，筛选/搜索/分页/行选择均有可访问名称；行选择全选在当前页范围生效。
- 移除确认是 role="alertdialog" 且取消按钮初始聚焦；Drawer 打开时焦点受限，关闭后归还给「添加成员」按钮；Toast 通过 live region 播报并提供撤销动作。

### 键盘

- **`Tab`**: 在表单、成员表与操作按钮间移动
- **`Enter` + `Space`**: 提交表单、切换 Switch、打开成员抽屉/确认框
- **`ArrowUp` + `ArrowDown`**: 步骤 NumberField 与移动 Combobox 选项
- **`Esc`**: 关闭 Combobox、Drawer 或确认对话框

## Do / Don't

### 推荐

- 把保存成功、失败与待处理状态放在同一任务上下文：按钮 loading + 表单内错误 + Toast 全局反馈。
- 删除或批量移除成员前确认，并在确认后提供可撤销 Toast；保留服务端失败路径。
- 异步目录搜索保留已选项并用 loading/loadError 反馈，不把空结果与错误混成同一文案。

### 避免

- 不要为了演示而在页面里复制一套 Dialog/Drawer/Toast 行为；使用公开组件和状态属性。
- 不要把成员表筛选或分页交给未受控的隐藏状态；选择、筛选和排序的变化应可通过回调或受控 prop 获取。
- 不要在表单里用 Toast 替代字段错误；需要修改的字段必须在原处标红并关联错误消息。

## 性能与边界

- 页面无新增第三方依赖；DataTable 使用客户端数组排序与过滤，适合文档/设置页数百行内；超过约 1000 行或复杂查询建议服务端过滤/分页并仅传入当前页。
- 保存、添加成员与异步搜索的模拟计时器在卸载时清理；Toast 自动关闭与动画只用 CSS 过渡，无 JS 动画库。
- 真实部署中 CSS/组件体积见构建门禁；若接入真实后端，把 420ms/260ms 的模拟替换为服务端 action 或 API 请求，并保留相同 loading/错误/撤销语义。

## 实时示例

尝试清空邮箱、输入错误格式、把席位调到 1–10 之外、取消角色或打开服务端错误后提交。

```
<form noValidate onSubmit={handleSubmit}>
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
</form>
```

## 状态与规格

表单错误的五个关键状态；同一错误文案始终出现在字段附近。

- **初始 / 加载 / 成功**: 初始无错误；提交后按钮 loading 并禁用重复提交；成功后按钮恢复、状态文本更新，并用 Toast 给出完成反馈。
- **字段校验错误**: FieldName + FieldError（role=alert）+ aria-invalid/aria-describedby；错误文本同时出现在摘要 Alert 顶部。
- **服务端错误**: 服务端把错误映射回具体字段（如邮箱重复）；保留用户输入、不重置表单，并在页面级 Alert 重复说明。
- **禁用与只读**: 禁用字段用 disabled/Fieldset disabled，保留描述但不显示必填星号；只读值用 readOnly 或禁用态展示。

## React Hook Form 与 TanStack Form 集成

表单状态仍由应用或表单库管理；VisibleUI 只提供字段语义、错误/描述关联与受控输入。以下示例已按相同 API 在 packages/react/test/forms.test.tsx 中接入两个库执行验证。

**React Hook Form**

```
import { Controller, useForm } from "react-hook-form";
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
        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "邮箱格式不正确" },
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
</form>
```

**TanStack Form**

```
import { useForm } from "@tanstack/react-form";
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
          onSubmit: ({ value }) => (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "邮箱格式不正确" : undefined),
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
}
```

Controller / `form.Field` 把 `value`、`onChange` 与 `onBlur` 接到 NumberField/Combobox；Field 的 `invalid` 与 `FieldError match` 使用同一个错误布尔值，避免两套显示状态。

## 服务端错误与 RSC action

React 19 Server Action 可以配合原生 form 提交；展示 action 返回字段错误需要一个小型客户端边界。

**RSC action + FieldError**

```
// app/invite/actions.ts (server)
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
<Button type="submit" loading={pending}>发送邀请</Button>
```

- Server Action 返回可序列化的 `{ ok, fieldErrors }`，客户端边界用 `useActionState` 接收并映射到 Field 的 invalid / FieldError。
- 提交 pending 使用 `useActionState` 的 `isPending` 或 `useFormStatus` 的 pending，传给 Button 的 loading 属性；不要自行禁用整个表单导致错误不可修正。
- 原生约束字段与错误提示保持 name/id 对应；需要即时校验时仍可在客户端边界内使用 RHF / TanStack Form，再调用 Server Action。
- Server Action 文件只在服务端导入数据层；客户端组件只接收 action 函数与可序列化状态，不要把服务端凭据/函数传入客户端组件。

## 无障碍与键盘

### 无障碍

- 每个字段有可见标签；FieldLabel required 显示 aria-hidden 星号，同时控件设置 required。
- 错误与描述通过 FieldError/FieldDescription 自动进入 aria-describedby；提交后 aria-invalid 设为 true，错误容器默认 role="alert"。
- 摘要 Alert 与字段错误同时在 DOM 中，但摘要不抢焦点；焦点停留在提交按钮或首个错误字段由应用决定，示例保留用户输入。
- Combobox 与 NumberField 的键盘行为沿用各自组件：方向键移动/步进，Esc 关闭，Tab 离开字段。

### 键盘

- **`Tab`**: 在字段与操作按钮间移动
- **`Enter`**: 在提交按钮上触发表单提交
- **`Space`**: 切换 Switch 控件
- **`Esc`**: 关闭打开的 Combobox 弹层

## Do / Don't

### 推荐

- 把客户端校验规则与服务端错误写进同一个字段错误显示路径，用户始终在字段旁看到下一步。
- 服务端错误保留已输入值，只在成功提交后重置或关闭表单。
- pending 时给提交按钮 loading 状态并阻止重复提交；仍在字段级标记错误。

### 避免

- 不要只弹 Toast 说提交失败；用户不知道哪个字段需要修改。
- 不要为每个字段手写 aria-describedby 与 id 拼接，交给 Field/FieldError。
- 不要在错误态隐藏描述文本；错误出现时替换描述，修正后恢复。

## 实时示例

吊销一个令牌观察确认与撤销流程；全部吊销后可一键恢复演示数据。

```
<Dialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
  <DialogContent role="alertdialog" size="sm" showClose={false}>
    <DialogHeader>
      <DialogTitle>吊销「{target?.label}」？</DialogTitle>
      <DialogDescription>该令牌会立即失效，使用它的 CI 任务将失败。</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="secondary" autoFocus onClick={cancel}>取消</Button>
      <Button variant="danger" loading={pending} onClick={confirm}>确认吊销</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// 确认后：移除条目 + 带撤销动作的 Toast
toast.add({
  title: "已吊销 " + token.label,
  type: "danger",
  timeout: 0,
  actionProps: { children: "撤销", onClick: restore },
});
```

## 状态与规格

确认流、pending 与撤销的完整状态。

- **打开确认**: role=alertdialog 且 aria-modal，标题与描述通过 DialogTitle/DialogDescription 关联；初始焦点在「取消」。
- **取消 / Esc**: 不执行任何删除，关闭对话框后焦点归还触发「吊销」按钮（由 Base UI 焦点管理负责）。
- **确认 pending**: 确认按钮进入 loading 并阻止重复提交与关闭对话框；完成后条目立即从列表移除，焦点移到令牌列表区域。
- **移除后可撤销**: Toast 带「撤销」action，点击后条目恢复原位并播报恢复成功；空列表提供「恢复全部令牌」。

## 契约与结构

只使用现有 Dialog 与 Toast 的公开能力，不新增确认弹窗 API。

**Dialog (alertdialog) + Toast action**

```
// 确认对话框复用 Dialog，用 role="alertdialog" 表达破坏性语义
<DialogContent role="alertdialog" size="sm" showClose={false}>
  <DialogHeader>…</DialogHeader>
  <DialogFooter>
    <Button variant="secondary" autoFocus>取消</Button>
    <Button variant="danger" loading={pending}>确认吊销</Button>
  </DialogFooter>
</DialogContent>

// 执行后：Toast action 负责撤销
toast.add({ title: "已吊销", type: "danger", timeout: 0,
  actionProps: { children: "撤销", onClick: restore } });
```

确认按钮使用 Button 的 `variant="danger"` 与 `loading`；取消按钮传 `autoFocus` 让焦点从安全选项开始。Toast 的撤销按钮是可聚焦的真实 button，并通过 live region 播报新增与撤销结果。

## 无障碍与键盘

### 无障碍

- role="alertdialog" 配合 aria-modal="true" 与标题/描述关联；打开后焦点进入对话框并被限制在取消/确认之间。
- 初始焦点位于「取消」而不是危险动作，降低误触风险；Esc 与取消按钮都不改变数据。
- 确认按钮 loading 时 disabled 且 aria-busy，避免重复提交；对话框关闭后焦点归还触发按钮；条目被移除后焦点转到令牌列表区域。
- Toast 在 role="region" 的 live region 内播报，撤销动作可从键盘 Tab 到达；错误/危险语气通过左侧色条与图标辅助表达，不仅依赖颜色。

### 键盘

- **`Tab` + `Shift+Tab`**: 在确认对话框按钮间移动
- **`Enter` + `Space`**: 激活取消或确认吊销
- **`Esc`**: 关闭确认对话框，不执行删除
- **`F6`**: 进入 Toast 视口并聚焦撤销动作

## Do / Don't

### 推荐

- 确认框标题写清对象与动作（吊销「生产部署令牌」？），描述写清后果与可逆性。
- 危险动作使用 danger 变体、初始焦点放在取消；确认后给明确结果与撤销入口。
- 对批量/长耗时删除，确认按钮显示 loading 并保持对话框打开直到完成。

### 避免

- 不要用普通 Dialog 不加 alertdialog 语义表达删除确认，也不要把默认焦点放在危险按钮上。
- 不要确认后静默消失；保留列表状态并提供撤销或明确不可撤销说明。
- 不要让撤销 Toast 几秒就消失到用户来不及反应——给 timeout 0 或足够时长，并提供持久恢复入口。

## 实时示例

输入不存在的成员名触发空结果与清除筛选；切换加载/错误/密度；勾选成员后在工具栏右侧执行批量操作。

```
<DataTable
  label="工作区成员"
  columns={columns}
  rows={rows}
  rowKey={(row) => row.id}
  searchable
  filters={filters}
  pageSizeOptions={[3, 5]}
  defaultPageSize={3}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  loading={loading}
  error={error}
  onRetry={retry}
  emptyMessage="没有匹配的成员"
  clearFiltersLabel="清除筛选"
  density={density}
  actions={<Button size="sm">添加成员</Button>}
/>
```

## 状态与规格

工具栏始终保留上下文，状态区占据表格位置，避免布局跳动与筛选不可用。

- **工具栏**: 左侧搜索框 + 多个 Select 筛选；右侧 actions 槽位放批量操作或添加按钮；换行时保持底部对齐。
- **空结果**: 有搜索/筛选时显示空态说明与「清除筛选」按钮，点击后回到第一页并恢复全部行；没有筛选时仍显示空态说明。
- **加载与错误**: 加载态使用 Skeleton（role=status + aria-live）；错误态使用 role=alert 与重试按钮；根容器同步 aria-busy。
- **排序 / 分页 / 选择**: 表头按钮切换升序/降序并设置 aria-sort；页脚显示起止与总数、上下页、每页条数；表头复选框只全选当前页并支持不确定态。

## 契约与结构

DataTable 是组合层而不是新的表格原语；基础 Table 的语义与 API 保持不变。

- **组合来源：** Table / TableHeader / TableBody / TableRow / TableHead / TableCell + TextField（搜索）+ Select（筛选与每页条数）+ Checkbox（选择）+ Skeleton（加载）+ Button（分页/重试/清除）。
- **占位与样式：** 根.vis-data-table + data-density；工具栏.vis-data-table__toolbar；状态.vis-data-table__state；页脚.vis-data-table__footer。所有间距/颜色来自 --vis-data-table-* 与全局令牌。
- **状态所有权：** 搜索、筛选、排序、分页可由 DataTable 内部管理，选择支持受控 selectedKeys；异步数据由调用方传入 loading/error/onRetry，不耦合具体数据请求库。
- **不纳入核心：** 虚拟滚动、列宽拖拽、列显隐持久化、分组聚合、导出 CSV 等留给独立 Scene/Pattern；无新增第三方数据组件依赖。

## 无障碍与键盘

### 无障碍

- 表格区域有可访问名称（label），滚动容器可聚焦以便键盘横向滚动；表格保持原生列/行/单元格语义。
- 搜索框带 aria-label；筛选与每页条数使用 Select 的 combobox 键盘行为；空态/错误态有明确可读文本与操作按钮。
- 排序表头是 th 内的 button，选中列带 aria-sort；行选择为真实 checkbox 并带行名；全选仅作用于当前页。
- 分页按钮在首页/末页禁用；页脚范围文本与当前页/总页数可供读屏读取；加载与错误状态分别通过 role=status / role=alert 播报。

### 键盘

- **`Tab`**: 依次经过搜索、筛选、表头排序、行复选框与分页
- **`Enter` + `Space`**: 触发表头排序、行勾选或分页
- **`ArrowDown` + `Escape`**: 在筛选 Select 中移动 / 关闭弹层
- **`Tab`**: 在工具栏操作与表格之间移动

## Do / Don't

### 推荐

- 工具栏筛选与表格筛选共享同一数据源；空结果提供清除筛选，而不是让用户逐个手动清空。
- 加载与错误状态仍展示工具栏，用户可以直接改筛选或重试。
- 表格选择数量放在工具栏操作旁，危险批量操作前保留确认与撤销。

### 避免

- 不要在列头堆叠多项交互排序/筛选/菜单而无键盘可达名称。
- 不要用未受控的 DOM 操作过滤行；通过 columns[].value 与 filters[].predicate 保持单一数据来源。
- 不要在 <1000 行时引入虚拟滚动与复杂状态缓存；真实大数据场景另行评估 TanStack Virtual 并记录收益。

## 性能与边界

- 客户端筛选/排序/分页在每次状态变化时用 useMemo 计算；8–数百行规模足够，文档页与设置页无额外网络层。
- 超过约 1000 行或需要服务端搜索/分页时，使用 `loading`、外部 rows 与受控 `selectedKeys`，由服务端返回当前页即可；不在核心引入虚拟滚动，触发时优先复用成熟 headless 方案并记录体积/许可。
- 不使用 JS 动画库或运行时样式注入；筛选/分页控件沿用组件库 CSS 与令牌。

### 登录 Acme

使用工作邮箱；提交时校验，按钮展示加载态。

工作邮箱 *密码 *登录

演示在本地运行，不发送网络请求。

### 工作区偏好

修改工作区名称与通知默认值；更改只保存在当前演示。

显示名称

显示在评论、审计记录与邀请中。

每周摘要每周一发送活动摘要。

要求两步验证所有管理员下次登录时生效。

保存偏好

新增成员

| 姓名 | 邮箱 | 角色 |  |
| --- | --- | --- | --- |
| Ada Lovelace | ada@acme.test | 管理员 | 编辑删除 |
| Grace Hopper | grace@acme.test | 编辑 | 编辑删除 |
| Alan Turing | alan@acme.test | 只读 | 编辑删除 |

1–3 / 3

1

每页行数

5

行数据存放在组件状态中；接入 API 时保持相同 Table/Dialog/Toast 状态即可。

品牌

VisibleLedger

密度

舒适紧凑

形状

直角柔和

启用阴影

### 季度账本

切换品牌、密度、形状与阴影，预览同一批组件在不同主题契约下的样子。

显示名称

显示在评论、审计记录与邀请中。

每周摘要

要求两步验证

保存更改预览

Ledger 色板与对比度门禁使用同一份样例（Visible 194 + Ledger 194 组）。

重型表格能力——排序、列显隐与固定列——用 @tanstack/react-table headless + VisibleUI Table 原语组合。

列

成员

角色

席位

状态

重置视图

| 成员固定 | 角色固定 | 状态固定 |
| --- | --- | --- |
| Ada Lovelace | 管理员 | 已启用 |
| Grace Hopper | 编辑 | 已启用 |
| Alan Turing | 编辑 | 待接受 |
| Margaret Hamilton | 只读 | 已停用 |
| Katherine Johnson | 只读 | 已启用 |

需要固定列/列显隐/排序时使用本配方；轻量任务级表格继续用 DataTable。

---

[返回文档索引](/zh/llms.txt)
