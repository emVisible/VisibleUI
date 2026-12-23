import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Alert,
  Badge,
  Button,
  Combobox,
  DataTable,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  NumberField,
  Select,
  Switch,
  useToast,
} from "@visible-ui/react";
import type {
  ComboboxOption,
  DataTableColumn,
  DataTableFilter,
} from "@visible-ui/react";
import {
  A11y,
  DoDont,
  PageHeader,
  Section,
} from "../../components/PageBlocks";
import {
  CHANNEL_OPTIONS,
  MEMBERS,
  PEOPLE_OPTIONS,
  ROLE_LABELS,
  STATUS_LABELS,
  type MemberRole,
  type WorkspaceMember,
} from "../../demos/workspaceData";

const memberColumns: DataTableColumn<WorkspaceMember>[] = [
  {
    id: "name",
    header: "成员",
    sortable: true,
    value: (row) => row.name,
    cell: (row) => (
      <span className="docs-cell-primary">
        <span>{row.name}</span>
        <span className="docs-cell-secondary">{row.email}</span>
      </span>
    ),
  },
  {
    id: "role",
    header: "角色",
    value: (row) => ROLE_LABELS[row.role],
    cell: (row) => ROLE_LABELS[row.role],
  },
  {
    id: "status",
    header: "状态",
    value: (row) => STATUS_LABELS[row.status],
    cell: (row) => (
      <Badge
        tone={
          row.status === "suspended"
            ? "danger"
            : row.status === "invited"
              ? "warning"
              : "success"
        }
      >
        {STATUS_LABELS[row.status]}
      </Badge>
    ),
  },
  {
    id: "lastActive",
    header: "最近活跃",
    sortable: true,
    numeric: true,
    value: (row) => row.lastActive,
    cell: (row) => row.lastActive,
  },
];

const memberFilters: DataTableFilter<WorkspaceMember>[] = [
  {
    id: "role",
    label: "角色",
    allLabel: "全部角色",
    options: Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })),
    predicate: (row, value) => row.role === value,
  },
  {
    id: "status",
    label: "状态",
    allLabel: "全部状态",
    options: Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label })),
    predicate: (row, value) => row.status === value,
  },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function keepSelected(
  options: ComboboxOption[],
  selected: string | null,
): ComboboxOption[] {
  if (!selected) return options;
  const selectedOption = PEOPLE_OPTIONS.find((option) => option.value === selected);
  if (!selectedOption || options.some((option) => option.value === selected)) {
    return options;
  }
  return [selectedOption, ...options];
}

export function SettingsPatternPage() {
  const toast = useToast();

  // Profile + notification form
  const [name, setName] = useState("Ametrine");
  const [seats, setSeats] = useState<number | null>(4);
  const [retention, setRetention] = useState<number | null>(30);
  const [approver, setApprover] = useState<string | null>("ada");
  const [channels, setChannels] = useState<string[]>(["email", "slack"]);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [serverFieldError, setServerFieldError] = useState<string | null>(null);
  const [simulateServerFailure, setSimulateServerFailure] = useState(false);

  // Async approver directory
  const [peopleOptions, setPeopleOptions] = useState<ComboboxOption[]>(PEOPLE_OPTIONS);
  const [peopleLoading, setPeopleLoading] = useState(false);
  const [directoryError, setDirectoryError] = useState(false);
  const searchTimer = useRef<number | undefined>(undefined);
  const saveTimer = useRef<number | undefined>(undefined);
  const addTimer = useRef<number | undefined>(undefined);

  // Members table + drawer + confirm dialog
  const [members, setMembers] = useState<WorkspaceMember[]>(MEMBERS);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [tableLoading, setTableLoading] = useState(false);
  const [tableError, setTableError] = useState(false);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [memberDrawerOpen, setMemberDrawerOpen] = useState(false);
  const [memberName, setMemberName] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberRole, setMemberRole] = useState<MemberRole>("editor");
  const [memberSubmitted, setMemberSubmitted] = useState(false);
  const [memberPending, setMemberPending] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const removedRef = useRef<WorkspaceMember[]>([]);

  useEffect(() => {
    return () => {
      window.clearTimeout(searchTimer.current);
      window.clearTimeout(saveTimer.current);
      window.clearTimeout(addTimer.current);
    };
  }, []);

  const nameMissing = submitted && !name.trim();
  const seatsInvalid = submitted && (seats == null || seats < 1 || seats > 20);
  const retentionInvalid = submitted && (retention == null || retention < 7 || retention > 90);
  const approverMissing = submitted && !approver;
  const channelsInvalid = submitted && channels.length === 0;
  const hasFieldErrors =
    nameMissing || seatsInvalid || retentionInvalid || approverMissing || channelsInvalid;
  const nameError = serverFieldError ?? (nameMissing ? "工作区名称为必填项。" : undefined);
  const saveStateText = pending
    ? "正在保存…"
    : saved
      ? "已保存"
      : serverFieldError || (submitted && hasFieldErrors)
        ? "保存失败"
        : "等待保存";

  const markDirty = () => {
    setSaved(false);
    setServerFieldError(null);
  };

  const searchPeople = (next: string) => {
    setPeopleLoading(true);
    window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => {
      setPeopleLoading(false);
      if (directoryError) {
        setPeopleOptions(keepSelected([], approver));
        return;
      }
      const query = next.trim().toLowerCase();
      const base = query
        ? PEOPLE_OPTIONS.filter((option) =>
            `${option.label} ${String(option.description ?? "")}`
              .toLowerCase()
              .includes(query),
          )
        : PEOPLE_OPTIONS;
      setPeopleOptions(keepSelected(base, approver));
    }, 200);
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaved(false);
    setServerFieldError(null);
    if (nameMissingNow() || seats == null || seats < 1 || seats > 20) return;
    if (retention == null || retention < 7 || retention > 90) return;
    if (!approver || channels.length === 0) return;
    setPending(true);
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      setPending(false);
      if (simulateServerFailure) {
        setServerFieldError(`名称「${name.trim()}」已被其他工作区使用。`);
        toast.add({
          title: "保存失败",
          description: "服务端校验未通过，请检查工作区名称。",
          type: "danger",
        });
        return;
      }
      setSaved(true);
      toast.add({
        title: "工作区设置已保存",
        description: "名称、席位与通知偏好已更新。",
        type: "success",
      });
    }, 420);
  };

  function nameMissingNow() {
    return !name.trim();
  }

  const resetForm = () => {
    window.clearTimeout(saveTimer.current);
    setName("Ametrine");
    setSeats(4);
    setRetention(30);
    setApprover("ada");
    setChannels(["email", "slack"]);
    setWeeklyDigest(true);
    setSecurityAlerts(true);
    setSubmitted(false);
    setPending(false);
    setSaved(false);
    setServerFieldError(null);
    setSimulateServerFailure(false);
    setPeopleOptions(PEOPLE_OPTIONS);
    setDirectoryError(false);
  };

  const memberNameMissing = memberSubmitted && !memberName.trim();
  const memberEmailMissing = memberSubmitted && !memberEmail.trim();
  const memberEmailInvalid = memberSubmitted && Boolean(memberEmail.trim()) && !emailPattern.test(memberEmail.trim());

  const openMemberDrawer = () => {
    setMemberSubmitted(false);
    setMemberName("");
    setMemberEmail("");
    setMemberRole("editor");
    setMemberPending(false);
    setMemberDrawerOpen(true);
  };

  const submitMember = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMemberSubmitted(true);
    if (!memberName.trim() || !memberEmail.trim() || !emailPattern.test(memberEmail.trim())) {
      return;
    }
    setMemberPending(true);
    window.clearTimeout(addTimer.current);
    addTimer.current = window.setTimeout(() => {
      setMemberPending(false);
      const next: WorkspaceMember = {
        id: `m-${Date.now()}`,
        name: memberName.trim(),
        email: memberEmail.trim(),
        role: memberRole,
        status: "invited",
        seats: members.length + 1,
        lastActive: "—",
      };
      setMembers((prev) => [...prev, next]);
      setMemberDrawerOpen(false);
      toast.add({
        title: "已添加成员",
        description: `已向 ${next.email} 发送邀请。`,
        type: "success",
      });
    }, 260);
  };

  const confirmRemove = () => {
    const removed = members.filter((member) => selectedIds.includes(member.id));
    if (removed.length === 0) {
      setConfirmOpen(false);
      return;
    }
    removedRef.current = removed;
    setMembers((prev) => prev.filter((member) => !selectedIds.includes(member.id)));
    setSelectedIds([]);
    setConfirmOpen(false);
    toast.add({
      title: `已移除 ${removed.length} 名成员`,
      description: "对方将立即失去工作区访问权限。",
      type: "danger",
      timeout: 8000,
      actionProps: {
        children: "撤销",
        onClick: () => {
          setMembers((prev) => {
            const existing = new Set(prev.map((member) => member.id));
            const restored = removedRef.current.filter((member) => !existing.has(member.id));
            return [...prev, ...restored].sort((a, b) => a.seats - b.seats);
          });
          toast.add({
            title: "已恢复成员",
            description: "访问权限已恢复。",
            type: "info",
          });
        },
      },
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="PATTERNS · SETTINGS"
        title="设置页"
        lead="v0.4 真实任务页：工作区资料、通知与审批、成员表与危险操作在同一条任务链里完成，全部由 VisibleUI 组件组成、无行为补丁。可在「演示状态」切换服务端错误、成员表加载/错误与目录错误，验证空/载/错/成功/pending/禁用与撤销状态。"
      />

      <Section
        title="实时示例"
        description="完整工作区设置：表单校验 → pending → 保存成功/服务端错误；成员表支持搜索、筛选、排序、分页、选择、添加抽屉与确认移除撤销。"
      >
        <div className="docs-task-page">
          <div className="docs-sim-controls" role="group" aria-label="演示状态控制">
            <span className="docs-sim-controls__title">演示状态</span>
            <Switch
              label="服务端错误"
              checked={simulateServerFailure}
              onCheckedChange={(checked) => {
                setSimulateServerFailure(checked);
                setServerFieldError(null);
                setSaved(false);
              }}
            />
            <Switch
              label="目录错误"
              checked={directoryError}
              onCheckedChange={(checked) => {
                setDirectoryError(checked);
                if (checked) {
                  setPeopleOptions(keepSelected([], approver));
                } else {
                  setPeopleOptions(PEOPLE_OPTIONS);
                }
              }}
            />
            <Switch
              label="成员表加载中"
              checked={tableLoading}
              onCheckedChange={(checked) => {
                setTableLoading(checked);
                if (checked) setTableError(false);
              }}
            />
            <Switch
              label="成员表错误"
              checked={tableError}
              onCheckedChange={(checked) => {
                setTableError(checked);
                if (checked) setTableLoading(false);
              }}
            />
            <div className="docs-sim-controls__density">
              <Select
                size="sm"
                aria-label="成员表密度"
                options={[
                  { value: "comfortable", label: "舒适密度" },
                  { value: "compact", label: "紧凑密度" },
                ]}
                value={density}
                onValueChange={(value) => {
                  if (value) setDensity(value as "comfortable" | "compact");
                }}
              />
            </div>
          </div>

          <form className="docs-settings-form" noValidate onSubmit={handleSave}>
            {serverFieldError ? (
              <Alert tone="danger" title="保存失败" role="alert">
                {serverFieldError}
              </Alert>
            ) : submitted && hasFieldErrors ? (
              <Alert tone="warning" title="请修正表单中的错误">
                检查标红的字段后再保存；错误消息会同时被读屏播报。
              </Alert>
            ) : null}

            <Fieldset>
              <FieldsetLegend>工作区资料</FieldsetLegend>
              <div className="docs-form-grid">
                <Field name="workspace" invalid={Boolean(nameError)}>
                  <FieldLabel required>工作区名称</FieldLabel>
                  <FieldControl
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      markDirty();
                    }}
                    required
                  />
                  <FieldDescription>显示在侧边栏与邀请邮件中。</FieldDescription>
                  <FieldError match={Boolean(nameError)}>{nameError}</FieldError>
                </Field>
                <Field name="slug" disabled>
                  <FieldLabel>工作区标识</FieldLabel>
                  <FieldControl defaultValue="ametrine" disabled />
                  <FieldDescription>创建后不可修改。</FieldDescription>
                </Field>
                <NumberField
                  label="席位数"
                  required
                  min={1}
                  max={20}
                  step={1}
                  value={seats}
                  onValueChange={(value) => {
                    setSeats(value);
                    markDirty();
                  }}
                  description="包含所有者与待接受邀请。"
                  error={seatsInvalid ? "席位数必须在 1–20 之间。" : undefined}
                />
                <NumberField
                  label="数据保留（天）"
                  required
                  min={7}
                  max={90}
                  step={1}
                  value={retention}
                  onValueChange={(value) => {
                    setRetention(value);
                    markDirty();
                  }}
                  description="超过 90 天需单独申请。"
                  error={retentionInvalid ? "保留天数必须在 7–90 之间。" : undefined}
                />
              </div>
            </Fieldset>

            <Fieldset>
              <FieldsetLegend>通知与审批</FieldsetLegend>
              <div className="docs-form-grid">
                <Combobox
                  label="审批人"
                  required
                  options={peopleOptions}
                  value={approver}
                  onValueChange={(value) => {
                    setApprover(typeof value === "string" || value === null ? value : null);
                    markDirty();
                  }}
                  onInputValueChange={searchPeople}
                  loading={peopleLoading}
                  loadError={directoryError ? "目录服务暂不可用，请稍后重试。" : undefined}
                  error={approverMissing ? "请选择一名审批人。" : undefined}
                  description="异步搜索目录成员，用于审批部署申请。"
                  placeholder="搜索成员…"
                />
                <Combobox
                  label="通知渠道"
                  required
                  multiple
                  options={CHANNEL_OPTIONS}
                  value={channels}
                  onValueChange={(value) => {
                    setChannels(Array.isArray(value) ? value : []);
                    markDirty();
                  }}
                  error={channelsInvalid ? "至少选择一个通知渠道。" : undefined}
                  description="保存成功或失败时通知这里选择的渠道。"
                  placeholder="添加渠道…"
                />
              </div>
              <div className="docs-choice-stack">
                <Switch
                  label="每周摘要"
                  checked={weeklyDigest}
                  onCheckedChange={(checked) => {
                    setWeeklyDigest(checked);
                    markDirty();
                  }}
                />
                <Switch
                  label="安全告警"
                  checked={securityAlerts}
                  onCheckedChange={(checked) => {
                    setSecurityAlerts(checked);
                    markDirty();
                  }}
                />
              </div>
            </Fieldset>

            <div className="docs-form-actions">
              <Button type="submit" loading={pending}>
                保存设置
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm} disabled={pending}>
                重置
              </Button>
              <span className="docs-live" role="status" aria-live="polite">
                {saveStateText}
              </span>
            </div>
          </form>

          <section className="docs-task-section" aria-labelledby="settings-members-heading">
            <div className="docs-task-section__head">
              <div>
                <h2 id="settings-members-heading">成员</h2>
                <p>搜索、筛选、排序与分页管理席位；添加成员使用右侧 Drawer，移除前进入确认对话框并可撤销。</p>
              </div>
            </div>
            <DataTable
              label="工作区成员"
              columns={memberColumns}
              rows={members}
              rowKey={(row) => row.id}
              filters={memberFilters}
              searchPlaceholder="搜索成员姓名或邮箱…"
              searchLabel="搜索成员"
              clearSearchLabel="清空搜索"
              selectable
              selectedKeys={selectedIds}
              onSelectionChange={setSelectedIds}
              selectAllLabel="选择当前页全部成员"
              selectRowLabel={(row) => `选择 ${row.name}`}
              pageSizeOptions={[3, 5]}
              defaultPageSize={3}
              density={density}
              loading={tableLoading}
              loadingLabel="正在加载成员…"
              error={tableError ? "无法加载成员列表，请重试。" : undefined}
              retryLabel="重试"
              onRetry={() => setTableError(false)}
              emptyMessage="没有匹配的成员"
              clearFiltersLabel="清除筛选"
              previousPageLabel="上一页"
              nextPageLabel="下一页"
              pageSizeLabel="每页"
              actions={
                <span className="docs-inline-flex">
                  {selectedIds.length > 0 ? (
                    <>
                      <Badge tone="accent">已选 {selectedIds.length}</Badge>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => setConfirmOpen(true)}
                      >
                        移除所选
                      </Button>
                    </>
                  ) : null}
                  <Button variant="secondary" size="sm" onClick={openMemberDrawer}>
                    添加成员
                  </Button>
                </span>
              }
            />
          </section>
        </div>

        <Drawer open={memberDrawerOpen} onOpenChange={setMemberDrawerOpen}>
          <DrawerContent placement="right" size="md" closeLabel="关闭添加成员">
            <DrawerHeader>
              <DrawerTitle>添加成员</DrawerTitle>
              <DrawerDescription>
                发送邀请链接；对方接受后占用一个席位。
              </DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <form
                id="settings-add-member"
                className="docs-form-stack"
                noValidate
                onSubmit={submitMember}
              >
                <Field name="member-name" invalid={memberNameMissing}>
                  <FieldLabel required>姓名</FieldLabel>
                  <FieldControl
                    value={memberName}
                    onChange={(event) => setMemberName(event.target.value)}
                    required
                  />
                  <FieldError match={memberNameMissing}>请输入成员姓名。</FieldError>
                </Field>
                <Field name="member-email" invalid={memberEmailMissing || memberEmailInvalid}>
                  <FieldLabel required>邮箱</FieldLabel>
                  <FieldControl
                    type="email"
                    value={memberEmail}
                    placeholder="name@company.com"
                    onChange={(event) => setMemberEmail(event.target.value)}
                    required
                  />
                  <FieldDescription>邀请链接发送到这个地址。</FieldDescription>
                  <FieldError match={memberEmailMissing || memberEmailInvalid}>
                    {memberEmailMissing ? "请输入邮箱。" : "请输入有效的邮箱地址。"}
                  </FieldError>
                </Field>
                <Select
                  label="角色"
                  options={[
                    { value: "admin", label: "管理员" },
                    { value: "editor", label: "编辑" },
                    { value: "viewer", label: "只读" },
                  ]}
                  value={memberRole}
                  onValueChange={(value) => {
                    if (value) setMemberRole(value as MemberRole);
                  }}
                />
              </form>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button variant="secondary" />}>取消</DrawerClose>
              <Button type="submit" form="settings-add-member" loading={memberPending}>
                发送邀请
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
          <DialogContent role="alertdialog" size="sm" showClose={false}>
            <DialogHeader>
              <DialogTitle>移除 {selectedIds.length} 名成员？</DialogTitle>
              <DialogDescription>
                移除后对方将立即失去工作区访问权限；确认后可在提示中撤销。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="secondary" autoFocus onClick={() => setConfirmOpen(false)}>
                取消
              </Button>
              <Button variant="danger" onClick={confirmRemove}>
                确认移除
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Section>

      <Section title="状态与规格" description="任务页覆盖的交互与反馈状态，可在上方「演示状态」直接复现。">
        <div className="docs-state-stack docs-state-stack--two">
          <div className="docs-state">
            <span className="docs-state__label">保存流程</span>
            <span className="docs-state__text">
              等待保存 → 正在保存（按钮 loading + aria-busy）→ 已保存 Toast；字段错误显示 FieldError + 摘要 Alert；服务端错误映射回工作区名称并弹出错误 Toast。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">成员表状态</span>
            <span className="docs-state__text">
              正常（搜索 / 角色与状态筛选 / 排序 / 分页 / 选择）、加载中（role=status 骨架）、错误（role=alert + 重试）、空结果（清除筛选按钮）、紧凑密度。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">抽屉与确认</span>
            <span className="docs-state__text">
              添加成员使用右侧 Drawer（焦点陷阱、Esc/遮罩关闭、滚动锁、关闭后归还焦点）；移除所选进入 role=alertdialog 确认，取消按钮初始聚焦。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">撤销与异步目录</span>
            <span className="docs-state__text">
              移除确认后弹出带「撤销」的 Toast，撤销恢复成员行；审批人搜索 200ms 延迟显示加载行，目录错误显示 loadError 且不误报空结果。
            </span>
          </div>
        </div>
      </Section>

      <Section title="契约与结构" description="整页只组合已公开的 VisibleUI API，没有内联行为补丁或未导出的内部原语。">
        <ul className="docs-note-list">
          <li>
            <strong>表单：</strong> Field / Fieldset / NumberField / Combobox（单选异步 + 多选标签）/ Switch / Button；校验、错误关联与 pending 状态全部由组件契约完成。
          </li>
          <li>
            <strong>数据：</strong> DataTable（基于 Table + TextField + Select + Checkbox + Skeleton）；行为列与筛选谓词由页面提供，DataTable 保持非受控分页与受控选择两种模式。
          </li>
          <li>
            <strong>反馈与浮层：</strong> Drawer（右侧面板）、Dialog（role=alertdialog，size=sm，隐藏右上角关闭）、Toast（Provider 在应用根部，页面通过 useToast 添加）。
          </li>
          <li>
            <strong>布局与样式：</strong> 页面只使用文档布局类与组件自带类（.vis-*）；颜色、间距、字体与圆角全部来自令牌，不新增主题。
          </li>
        </ul>
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "表单错误通过 Field/FieldError 的 aria-invalid、aria-describedby 与 role=\"alert\" 播报；FieldsetLegend 为每组控件命名。",
            "保存按钮 loading 时 aria-busy 并禁用；保存状态在 role=\"status\" 区域礼貌播报；服务端错误同时在 Alert 与字段错误出现。",
            "Combobox 支持输入筛选、方向键高亮、Enter 选择、Esc 关闭回到输入框；多选标签可 Backspace 移除，异步加载/错误行可被读屏听到。",
            "成员表使用原生表格语义；可排序表头带 aria-sort，筛选/搜索/分页/行选择均有可访问名称；行选择全选在当前页范围生效。",
            "移除确认是 role=\"alertdialog\" 且取消按钮初始聚焦；Drawer 打开时焦点受限，关闭后归还给「添加成员」按钮；Toast 通过 live region 播报并提供撤销动作。",
          ]}
          keys={[
            { keys: ["Tab"], action: "在表单、成员表与操作按钮间移动" },
            { keys: ["Enter", "Space"], action: "提交表单、切换 Switch、打开成员抽屉/确认框" },
            { keys: ["ArrowUp", "ArrowDown"], action: "步骤 NumberField 与移动 Combobox 选项" },
            { keys: ["Esc"], action: "关闭 Combobox、Drawer 或确认对话框" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "把保存成功、失败与待处理状态放在同一任务上下文：按钮 loading + 表单内错误 + Toast 全局反馈。",
            "删除或批量移除成员前确认，并在确认后提供可撤销 Toast；保留服务端失败路径。",
            "异步目录搜索保留已选项并用 loading/loadError 反馈，不把空结果与错误混成同一文案。",
          ]}
          donts={[
            "不要为了演示而在页面里复制一套 Dialog/Drawer/Toast 行为；使用公开组件和状态属性。",
            "不要把成员表筛选或分页交给未受控的隐藏状态；选择、筛选和排序的变化应可通过回调或受控 prop 获取。",
            "不要在表单里用 Toast 替代字段错误；需要修改的字段必须在原处标红并关联错误消息。",
          ]}
        />
      </Section>

      <Section title="性能与边界">
        <ul className="docs-note-list">
          <li>页面无新增第三方依赖；DataTable 使用客户端数组排序与过滤，适合文档/设置页数百行内；超过约 1000 行或复杂查询建议服务端过滤/分页并仅传入当前页。</li>
          <li>保存、添加成员与异步搜索的模拟计时器在卸载时清理；Toast 自动关闭与动画只用 CSS 过渡，无 JS 动画库。</li>
          <li>真实部署中 CSS/组件体积见构建门禁；若接入真实后端，把 420ms/260ms 的模拟替换为服务端 action 或 API 请求，并保留相同 loading/错误/撤销语义。</li>
        </ul>
      </Section>
    </>
  );
}
