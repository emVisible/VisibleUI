import type { ComboboxOption } from "@visible-ui/react";
import type { DocsLocale } from "../routes";
import { patternsCopy } from "../content/patterns";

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

export function getRoleLabels(locale: DocsLocale): Record<MemberRole, string> {
  return patternsCopy[locale].workspace.roleLabels;
}

export function getStatusLabels(locale: DocsLocale): Record<MemberStatus, string> {
  return patternsCopy[locale].workspace.statusLabels;
}

export function getPeopleOptions(locale: DocsLocale): ComboboxOption[] {
  const { peopleRoleLabels } = patternsCopy[locale].workspace;
  return MEMBERS.map((member) => ({
    value: member.id.replace(/^m-/, ""),
    label: member.name,
    description: `${member.email} · ${peopleRoleLabels[member.role]}`,
  }));
}

export function getChannelOptions(locale: DocsLocale): ComboboxOption[] {
  return patternsCopy[locale].workspace.channelOptions.map((option) => ({
    value: option.value,
    label: option.label,
    description: option.description,
  }));
}

/** Legacy locale-agnostic exports kept for pages not yet migrated to localized copy. */
export const ROLE_LABELS = getRoleLabels("zh-CN");
export const STATUS_LABELS = getStatusLabels("zh-CN");
export const PEOPLE_OPTIONS = getPeopleOptions("zh-CN");
export const CHANNEL_OPTIONS = getChannelOptions("zh-CN");
