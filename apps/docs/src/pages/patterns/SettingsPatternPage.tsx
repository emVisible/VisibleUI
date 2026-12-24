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
  Section,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { patternsCopy, type PatternsCopy } from "../../content/patterns";
import {
  getChannelOptions,
  getPeopleOptions,
  getRoleLabels,
  getStatusLabels,
  MEMBERS,
  type MemberRole,
  type WorkspaceMember,
} from "../../demos/workspaceData";

function createMemberColumns(
  copy: PatternsCopy["settings"],
  roleLabels: Record<MemberRole, string>,
  statusLabels: Record<WorkspaceMember["status"], string>,
): DataTableColumn<WorkspaceMember>[] {
  return [
    {
      id: "name",
      header: copy.memberColumns.name,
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
      header: copy.memberColumns.role,
      value: (row) => roleLabels[row.role],
      cell: (row) => roleLabels[row.role],
    },
    {
      id: "status",
      header: copy.memberColumns.status,
      value: (row) => statusLabels[row.status],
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
          {statusLabels[row.status]}
        </Badge>
      ),
    },
    {
      id: "lastActive",
      header: copy.memberColumns.lastActive,
      sortable: true,
      numeric: true,
      value: (row) => row.lastActive,
      cell: (row) => row.lastActive,
    },
  ];
}

function createMemberFilters(
  copy: PatternsCopy["settings"],
  roleLabels: Record<MemberRole, string>,
  statusLabels: Record<WorkspaceMember["status"], string>,
): DataTableFilter<WorkspaceMember>[] {
  return [
    {
      id: "role",
      label: copy.filters.roleLabel,
      allLabel: copy.filters.roleAll,
      options: Object.entries(roleLabels).map(([value, label]) => ({ value, label })),
      predicate: (row, value) => row.role === value,
    },
    {
      id: "status",
      label: copy.filters.statusLabel,
      allLabel: copy.filters.statusAll,
      options: Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
      predicate: (row, value) => row.status === value,
    },
  ];
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function keepSelected(
  options: ComboboxOption[],
  allOptions: ComboboxOption[],
  selected: string | null,
): ComboboxOption[] {
  if (!selected) return options;
  const selectedOption = allOptions.find((option) => option.value === selected);
  if (!selectedOption || options.some((option) => option.value === selected)) {
    return options;
  }
  return [selectedOption, ...options];
}

export function SettingsPatternContent() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, patternsCopy).settings;
  const roleLabels = getRoleLabels(locale);
  const statusLabels = getStatusLabels(locale);
  const allPeopleOptions = getPeopleOptions(locale);
  const channelOptions = getChannelOptions(locale);
  const memberColumns = createMemberColumns(copy, roleLabels, statusLabels);
  const memberFilters = createMemberFilters(copy, roleLabels, statusLabels);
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
  const [peopleOptions, setPeopleOptions] = useState<ComboboxOption[]>(allPeopleOptions);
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
  const nameError =
    serverFieldError ?? (nameMissing ? copy.form.workspaceNameRequired : undefined);
  const saveStateText = pending
    ? copy.saveState.saving
    : saved
      ? copy.saveState.saved
      : serverFieldError || (submitted && hasFieldErrors)
        ? copy.saveState.failed
        : copy.saveState.idle;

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
        setPeopleOptions(keepSelected([], allPeopleOptions, approver));
        return;
      }
      const query = next.trim().toLowerCase();
      const base = query
        ? allPeopleOptions.filter((option) =>
            `${option.label} ${String(option.description ?? "")}`
              .toLowerCase()
              .includes(query),
          )
        : allPeopleOptions;
      setPeopleOptions(keepSelected(base, allPeopleOptions, approver));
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
        setServerFieldError(copy.form.workspaceNameTaken(name.trim()));
        toast.add({
          title: copy.toasts.saveFailedTitle,
          description: copy.toasts.saveFailedDescription,
          type: "danger",
        });
        return;
      }
      setSaved(true);
      toast.add({
        title: copy.toasts.savedTitle,
        description: copy.toasts.savedDescription,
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
    setPeopleOptions(allPeopleOptions);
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
        title: copy.toasts.memberAddedTitle,
        description: copy.toasts.memberInvited(next.email),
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
      title: copy.toasts.removedTitle(removed.length),
      description: copy.toasts.removedDescription,
      type: "danger",
      timeout: 8000,
      actionProps: {
        children: copy.toasts.undo,
        onClick: () => {
          setMembers((prev) => {
            const existing = new Set(prev.map((member) => member.id));
            const restored = removedRef.current.filter((member) => !existing.has(member.id));
            return [...prev, ...restored].sort((a, b) => a.seats - b.seats);
          });
          toast.add({
            title: copy.toasts.restoredTitle,
            description: copy.toasts.restoredDescription,
            type: "info",
          });
        },
      },
    });
  };

  return (
    <>
      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <div className="docs-task-page">
          <div
            className="docs-sim-controls"
            role="group"
            aria-label={copy.simGroupLabel}
          >
            <span className="docs-sim-controls__title">{copy.simTitle}</span>
            <Switch
              label={copy.serverErrorLabel}
              checked={simulateServerFailure}
              onCheckedChange={(checked) => {
                setSimulateServerFailure(checked);
                setServerFieldError(null);
                setSaved(false);
              }}
            />
            <Switch
              label={copy.directoryErrorLabel}
              checked={directoryError}
              onCheckedChange={(checked) => {
                setDirectoryError(checked);
                if (checked) {
                  setPeopleOptions(keepSelected([], allPeopleOptions, approver));
                } else {
                  setPeopleOptions(allPeopleOptions);
                }
              }}
            />
            <Switch
              label={copy.tableLoadingLabel}
              checked={tableLoading}
              onCheckedChange={(checked) => {
                setTableLoading(checked);
                if (checked) setTableError(false);
              }}
            />
            <Switch
              label={copy.tableErrorLabel}
              checked={tableError}
              onCheckedChange={(checked) => {
                setTableError(checked);
                if (checked) setTableLoading(false);
              }}
            />
            <div className="docs-sim-controls__density">
              <Select
                size="sm"
                aria-label={copy.densityAriaLabel}
                options={[
                  { value: "comfortable", label: copy.densityComfortable },
                  { value: "compact", label: copy.densityCompact },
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
              <Alert tone="danger" title={copy.alerts.saveFailedTitle} role="alert">
                {serverFieldError}
              </Alert>
            ) : submitted && hasFieldErrors ? (
              <Alert tone="warning" title={copy.alerts.fixErrorsTitle}>
                {copy.alerts.fixErrorsBody}
              </Alert>
            ) : null}

            <Fieldset>
              <FieldsetLegend>{copy.form.profileLegend}</FieldsetLegend>
              <div className="docs-form-grid">
                <Field name="workspace" invalid={Boolean(nameError)}>
                  <FieldLabel required>{copy.form.workspaceNameLabel}</FieldLabel>
                  <FieldControl
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      markDirty();
                    }}
                    required
                  />
                  <FieldDescription>{copy.form.workspaceNameDescription}</FieldDescription>
                  <FieldError match={Boolean(nameError)}>{nameError}</FieldError>
                </Field>
                <Field name="slug" disabled>
                  <FieldLabel>{copy.form.workspaceSlugLabel}</FieldLabel>
                  <FieldControl defaultValue="ametrine" disabled />
                  <FieldDescription>{copy.form.workspaceSlugDescription}</FieldDescription>
                </Field>
                <NumberField
                  label={copy.form.seatsLabel}
                  required
                  min={1}
                  max={20}
                  step={1}
                  value={seats}
                  onValueChange={(value) => {
                    setSeats(value);
                    markDirty();
                  }}
                  description={copy.form.seatsDescription}
                  error={seatsInvalid ? copy.form.seatsError : undefined}
                />
                <NumberField
                  label={copy.form.retentionLabel}
                  required
                  min={7}
                  max={90}
                  step={1}
                  value={retention}
                  onValueChange={(value) => {
                    setRetention(value);
                    markDirty();
                  }}
                  description={copy.form.retentionDescription}
                  error={retentionInvalid ? copy.form.retentionError : undefined}
                />
              </div>
            </Fieldset>

            <Fieldset>
              <FieldsetLegend>{copy.form.notificationsLegend}</FieldsetLegend>
              <div className="docs-form-grid">
                <Combobox
                  label={copy.form.approverLabel}
                  required
                  options={peopleOptions}
                  value={approver}
                  onValueChange={(value) => {
                    setApprover(typeof value === "string" || value === null ? value : null);
                    markDirty();
                  }}
                  onInputValueChange={searchPeople}
                  loading={peopleLoading}
                  loadError={directoryError ? copy.form.approverLoadError : undefined}
                  error={approverMissing ? copy.form.approverError : undefined}
                  description={copy.form.approverDescription}
                  placeholder={copy.form.approverPlaceholder}
                />
                <Combobox
                  label={copy.form.channelsLabel}
                  required
                  multiple
                  options={channelOptions}
                  value={channels}
                  onValueChange={(value) => {
                    setChannels(Array.isArray(value) ? value : []);
                    markDirty();
                  }}
                  error={channelsInvalid ? copy.form.channelsError : undefined}
                  description={copy.form.channelsDescription}
                  placeholder={copy.form.channelsPlaceholder}
                />
              </div>
              <div className="docs-choice-stack">
                <Switch
                  label={copy.form.weeklyDigest}
                  checked={weeklyDigest}
                  onCheckedChange={(checked) => {
                    setWeeklyDigest(checked);
                    markDirty();
                  }}
                />
                <Switch
                  label={copy.form.securityAlerts}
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
                {copy.form.save}
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm} disabled={pending}>
                {copy.form.reset}
              </Button>
              <span className="docs-live" role="status" aria-live="polite">
                {saveStateText}
              </span>
            </div>
          </form>

          <section className="docs-task-section" aria-labelledby="settings-members-heading">
            <div className="docs-task-section__head">
              <div>
                <h2 id="settings-members-heading">{copy.membersHeading}</h2>
                <p>{copy.membersDescription}</p>
              </div>
            </div>
            <DataTable
              label={copy.table.label}
              columns={memberColumns}
              rows={members}
              rowKey={(row) => row.id}
              filters={memberFilters}
              searchPlaceholder={copy.table.searchPlaceholder}
              searchLabel={copy.table.searchLabel}
              clearSearchLabel={copy.table.clearSearchLabel}
              selectable
              selectedKeys={selectedIds}
              onSelectionChange={setSelectedIds}
              selectAllLabel={copy.table.selectAllLabel}
              selectRowLabel={(row) => copy.table.selectRowLabel(row.name)}
              pageSizeOptions={[3, 5]}
              defaultPageSize={3}
              density={density}
              loading={tableLoading}
              loadingLabel={copy.table.loadingLabel}
              error={tableError ? copy.table.error : undefined}
              retryLabel={copy.table.retryLabel}
              onRetry={() => setTableError(false)}
              emptyMessage={copy.table.emptyMessage}
              clearFiltersLabel={copy.table.clearFiltersLabel}
              previousPageLabel={copy.table.previousPageLabel}
              nextPageLabel={copy.table.nextPageLabel}
              pageSizeLabel={copy.table.pageSizeLabel}
              actions={
                <span className="docs-inline-flex">
                  {selectedIds.length > 0 ? (
                    <>
                      <Badge tone="accent">
                        {copy.table.selectedCount(selectedIds.length)}
                      </Badge>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => setConfirmOpen(true)}
                      >
                        {copy.table.removeSelected}
                      </Button>
                    </>
                  ) : null}
                  <Button variant="secondary" size="sm" onClick={openMemberDrawer}>
                    {copy.table.addMember}
                  </Button>
                </span>
              }
            />
          </section>
        </div>

        <Drawer open={memberDrawerOpen} onOpenChange={setMemberDrawerOpen}>
          <DrawerContent placement="right" size="md" closeLabel={copy.drawer.closeLabel}>
            <DrawerHeader>
              <DrawerTitle>{copy.drawer.title}</DrawerTitle>
              <DrawerDescription>{copy.drawer.description}</DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <form
                id="settings-add-member"
                className="docs-form-stack"
                noValidate
                onSubmit={submitMember}
              >
                <Field name="member-name" invalid={memberNameMissing}>
                  <FieldLabel required>{copy.drawer.nameLabel}</FieldLabel>
                  <FieldControl
                    value={memberName}
                    onChange={(event) => setMemberName(event.target.value)}
                    required
                  />
                  <FieldError match={memberNameMissing}>{copy.drawer.nameError}</FieldError>
                </Field>
                <Field name="member-email" invalid={memberEmailMissing || memberEmailInvalid}>
                  <FieldLabel required>{copy.drawer.emailLabel}</FieldLabel>
                  <FieldControl
                    type="email"
                    value={memberEmail}
                    placeholder={copy.drawer.emailPlaceholder}
                    onChange={(event) => setMemberEmail(event.target.value)}
                    required
                  />
                  <FieldDescription>{copy.drawer.emailDescription}</FieldDescription>
                  <FieldError match={memberEmailMissing || memberEmailInvalid}>
                    {memberEmailMissing ? copy.drawer.emailMissing : copy.drawer.emailInvalid}
                  </FieldError>
                </Field>
                <Select
                  label={copy.drawer.roleLabel}
                  options={[
                    { value: "admin", label: roleLabels.admin },
                    { value: "editor", label: roleLabels.editor },
                    { value: "viewer", label: roleLabels.viewer },
                  ]}
                  value={memberRole}
                  onValueChange={(value) => {
                    if (value) setMemberRole(value as MemberRole);
                  }}
                />
              </form>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button variant="secondary" />}>
                {copy.drawer.cancel}
              </DrawerClose>
              <Button type="submit" form="settings-add-member" loading={memberPending}>
                {copy.drawer.submit}
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
          <DialogContent role="alertdialog" size="sm" showClose={false}>
            <DialogHeader>
              <DialogTitle>{copy.confirm.title(selectedIds.length)}</DialogTitle>
              <DialogDescription>{copy.confirm.description}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="secondary" autoFocus onClick={() => setConfirmOpen(false)}>
                {copy.confirm.cancel}
              </Button>
              <Button variant="danger" onClick={confirmRemove}>
                {copy.confirm.confirmRemove}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <div className="docs-state-stack docs-state-stack--two">
          {copy.states.map((state) => (
            <div className="docs-state" key={state.label}>
              <span className="docs-state__label">{state.label}</span>
              <span className="docs-state__text">{state.text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.contractTitle} description={copy.contractDescription}>
        <ul className="docs-note-list">
          {copy.contractNotes.map((note) => (
            <li key={note.title}>
              <strong>{note.title}</strong>
              {note.body}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.keys} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>

      <Section title={copy.performanceTitle}>
        <ul className="docs-note-list">
          {copy.performanceNotes.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
