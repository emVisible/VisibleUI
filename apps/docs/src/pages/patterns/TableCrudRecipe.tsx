import { useRef, useState } from "react";
import {
  Button,
  DataTable,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Select,
  TextField,
  useToast,
} from "@visible-ui/react";
import type { DataTableColumn } from "@visible-ui/react";
import { Pencil, Plus, Trash2 } from "@visible-ui/icons";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { recipesCopy } from "../../content/recipes";

interface Member {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

const INITIAL: Member[] = [
  { id: "m1", name: "Ada Lovelace", email: "ada@acme.test", role: "admin" },
  { id: "m2", name: "Grace Hopper", email: "grace@acme.test", role: "editor" },
  { id: "m3", name: "Alan Turing", email: "alan@acme.test", role: "viewer" },
];

export function TableCrudRecipe() {
  const copy = pickCopy(useDocsLocale(), recipesCopy);
  const toast = useToast();
  const [rows, setRows] = useState<Member[]>(INITIAL);
  const [editing, setEditing] = useState<Member | null>(null);
  const [deleting, setDeleting] = useState<Member | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", email: "", role: "viewer" as Member["role"] });
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string }>({});
  const nextId = useRef(INITIAL.length + 1);

  const roleLabels: Record<Member["role"], string> = {
    admin: copy.roleAdmin,
    editor: copy.roleEditor,
    viewer: copy.roleViewer,
  };

  const openAdd = () => {
    setEditing(null);
    setDraft({ name: "", email: "", role: "viewer" });
    setFormErrors({});
    setFormOpen(true);
  };
  const openEdit = (member: Member) => {
    setEditing(member);
    setDraft({ name: member.name, email: member.email, role: member.role });
    setFormErrors({});
    setFormOpen(true);
  };
  const saveMember = () => {
    const errors: { name?: string; email?: string } = {};
    if (!draft.name.trim()) errors.name = copy.nameError;
    if (!draft.email.includes("@")) errors.email = copy.emailError;
    if (errors.name || errors.email) {
      setFormErrors(errors);
      return;
    }
    if (editing) {
      setRows((current) => current.map((row) => (row.id === editing.id ? { ...row, ...draft } : row)));
      toast.add({ title: copy.toastUpdated, type: "success" });
    } else {
      setRows((current) => [...current, { id: `m${nextId.current++}`, ...draft }]);
      toast.add({ title: copy.toastCreated, type: "success" });
    }
    setFormOpen(false);
  };
  const deleteMember = () => {
    if (!deleting) return;
    setRows((current) => current.filter((row) => row.id !== deleting.id));
    toast.add({ title: copy.toastDeleted, type: "info" });
    setDeleting(null);
  };

  const columns: DataTableColumn<Member>[] = [
    { id: "name", header: copy.memberName, cell: (row) => row.name, value: (row) => row.name, sortable: true },
    { id: "email", header: copy.memberEmail, cell: (row) => row.email, value: (row) => row.email },
    { id: "role", header: copy.roleLabel, cell: (row) => roleLabels[row.role], value: (row) => roleLabels[row.role] },
    {
      id: "actions",
      header: "",
      cell: (row) => (
        <div className="docs-recipe-actions">
          <Button size="sm" variant="ghost" iconStart={<Pencil size={13} />} onClick={() => openEdit(row)}>
            {copy.editMember}
          </Button>
          <Button size="sm" variant="ghost" iconStart={<Trash2 size={13} />} onClick={() => setDeleting(row)}>
            {copy.deleteMember}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="docs-recipe-stack">
      <div className="docs-recipe-toolbar">
        <Button iconStart={<Plus size={14} />} onClick={openAdd}>{copy.addMember}</Button>
      </div>
      <DataTable
        label={copy.crudTitle}
        columns={columns}
        rows={rows}
        rowKey={(row) => row.id}
        pageSizeOptions={[5, 10]}
        searchable
        searchLabel={copy.memberEmail}
        emptyMessage={copy.emptyMembers}
      />
      <p className="docs-caption">{copy.crudNote}</p>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{editing ? copy.editMemberTitle : copy.addMemberTitle}</DialogTitle>
            <DialogDescription>{copy.crudDescription}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <div className="docs-recipe-form">
              <TextField
                label={copy.memberName}
                value={draft.name}
                onChange={(event) => {
                  setDraft({ ...draft, name: event.target.value });
                  if (formErrors.name) setFormErrors((current) => ({ ...current, name: undefined }));
                }}
                error={formErrors.name}
                required
              />
              <TextField
                label={copy.memberEmail}
                type="email"
                value={draft.email}
                onChange={(event) => {
                  setDraft({ ...draft, email: event.target.value });
                  if (formErrors.email) setFormErrors((current) => ({ ...current, email: undefined }));
                }}
                error={formErrors.email}
                required
              />
              <Select
                label={copy.roleLabel}
                value={draft.role}
                onValueChange={(value) => setDraft({ ...draft, role: (value ?? "viewer") as Member["role"] })}
                options={[
                  { value: "admin", label: copy.roleAdmin },
                  { value: "editor", label: copy.roleEditor },
                  { value: "viewer", label: copy.roleViewer },
                ]}
              />
            </div>
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>{copy.cancel}</DialogClose>
            <Button onClick={saveMember}>{copy.saveMember}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleting)} onOpenChange={(open) => { if (!open) setDeleting(null); }}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{copy.confirmDeleteTitle}</DialogTitle>
            <DialogDescription>{copy.confirmDeleteDescription}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <p>{deleting ? `${deleting.name} · ${deleting.email}` : ""}</p>
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>{copy.cancel}</DialogClose>
            <Button variant="danger" onClick={deleteMember}>{copy.delete}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
