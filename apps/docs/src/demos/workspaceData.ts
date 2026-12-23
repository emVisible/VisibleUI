import type { ComboboxOption } from "@visible-ui/react";

export type MemberRole = "owner" | "admin" | "editor" | "viewer";
export type MemberStatus = "active" | "invited" | "suspended";

export interface WorkspaceMember {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  status: MemberStatus;
  seats: number;
  lastActive: string;
}

export const ROLE_LABELS: Record<MemberRole, string> = {
  owner: "所有者",
  admin: "管理员",
  editor: "编辑",
  viewer: "只读",
};

export const STATUS_LABELS: Record<MemberStatus, string> = {
  active: "已启用",
  invited: "待接受",
  suspended: "已停用",
};

export const MEMBERS: WorkspaceMember[] = [
  {
    id: "m-ada",
    name: "Ada Lovelace",
    email: "ada@ametrine.dev",
    role: "owner",
    status: "active",
    seats: 1,
    lastActive: "2026-12-23 09:42",
  },
  {
    id: "m-grace",
    name: "Grace Hopper",
    email: "grace@ametrine.dev",
    role: "admin",
    status: "active",
    seats: 2,
    lastActive: "2026-12-23 08:15",
  },
  {
    id: "m-linus",
    name: "Linus Torvalds",
    email: "linus@ametrine.dev",
    role: "editor",
    status: "active",
    seats: 3,
    lastActive: "2026-12-22 21:08",
  },
  {
    id: "m-margaret",
    name: "Margaret Hamilton",
    email: "margaret@ametrine.dev",
    role: "editor",
    status: "invited",
    seats: 4,
    lastActive: "—",
  },
  {
    id: "m-alan",
    name: "Alan Turing",
    email: "alan@ametrine.dev",
    role: "viewer",
    status: "active",
    seats: 5,
    lastActive: "2026-12-21 16:30",
  },
  {
    id: "m-barbara",
    name: "Barbara Liskov",
    email: "barbara@ametrine.dev",
    role: "admin",
    status: "suspended",
    seats: 6,
    lastActive: "2026-12-18 11:04",
  },
  {
    id: "m-donald",
    name: "Donald Knuth",
    email: "donald@ametrine.dev",
    role: "viewer",
    status: "active",
    seats: 7,
    lastActive: "2026-12-20 14:52",
  },
  {
    id: "m-katherine",
    name: "Katherine Johnson",
    email: "katherine@ametrine.dev",
    role: "editor",
    status: "invited",
    seats: 8,
    lastActive: "—",
  },
];

export const PEOPLE_OPTIONS: ComboboxOption[] = [
  { value: "ada", label: "Ada Lovelace", description: "ada@ametrine.dev · Owner" },
  { value: "grace", label: "Grace Hopper", description: "grace@ametrine.dev · Admin" },
  { value: "linus", label: "Linus Torvalds", description: "linus@ametrine.dev · Editor" },
  { value: "margaret", label: "Margaret Hamilton", description: "margaret@ametrine.dev · Editor" },
  { value: "alan", label: "Alan Turing", description: "alan@ametrine.dev · Viewer" },
  { value: "barbara", label: "Barbara Liskov", description: "barbara@ametrine.dev · Admin" },
  { value: "donald", label: "Donald Knuth", description: "donald@ametrine.dev · Viewer" },
  { value: "katherine", label: "Katherine Johnson", description: "katherine@ametrine.dev · Editor" },
];

export const CHANNEL_OPTIONS: ComboboxOption[] = [
  { value: "email", label: "邮件", description: "发送到工作区所有管理员" },
  { value: "slack", label: "Slack", description: "#workspace-alerts 频道" },
  { value: "webhook", label: "Webhook", description: "POST 到已配置的 HTTPS 端点" },
  { value: "sms", label: "短信", description: "仅用于严重事故（需开启）" },
];
