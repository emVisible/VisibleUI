"use client";

import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { enUS } from "./locales/en-US";
import { zhCN } from "./locales/zh-CN";

/** Component-owned copy. Local component props always override these values. */
export interface VisibleUIMessages {
  alertDismiss: string;
  codeCopy: string;
  codeCopied: string;
  codeCopyFailed: string;
  dialogClose: string;
  linkExternalHint: string;
  numberFieldDecrement: string;
  numberFieldIncrement: string;
  comboboxClear: string;
  comboboxToggle: string;
  comboboxRemove: string;
  comboboxEmptyMessage: string;
  comboboxLoadingMessage: string;
  selectEmptyMessage: string;
  toastDismiss: string;
  toastRegion: string;
  breadcrumbLabel: string;
  paginationLabel: string;
  paginationPrevious: string;
  paginationNext: string;
  paginationPage: (page: number) => string;
  progressLabel: string;
  dataTableLabel: string;
  dataTableSearchPlaceholder: string;
  dataTableSearchLabel: string;
  dataTableClearSearchLabel: string;
  dataTableLoadingLabel: string;
  dataTableRetryLabel: string;
  dataTableEmptyMessage: string;
  dataTableClearFiltersLabel: string;
  dataTableAllLabel: string;
  dataTableSelectAllLabel: string;
  dataTableSelectRowLabel: (row: unknown) => string;
  dataTablePreviousPageLabel: string;
  dataTableNextPageLabel: string;
  dataTablePageSizeLabel: string;
  dataTablePageStatus: (page: number, totalPages: number) => string;
}

export type PartialVisibleUIMessages = Partial<VisibleUIMessages>;

export const DEFAULT_MESSAGES: VisibleUIMessages = enUS;

const MessagesContext = createContext<VisibleUIMessages | null>(null);
const LocaleContext = createContext<string>("en-US");

function resolveLocaleMessages(locale: string): VisibleUIMessages {
  return /^zh(?:-|$)/i.test(locale.trim()) ? zhCN : enUS;
}

function mergeMessages(
  base: VisibleUIMessages,
  overrides?: PartialVisibleUIMessages
): VisibleUIMessages {
  if (!overrides) return base;
  const merged = { ...base };
  for (const key of Object.keys(overrides) as (keyof VisibleUIMessages)[]) {
    const value = overrides[key];
    if (value !== undefined) {
      (merged as Record<string, unknown>)[key] = value;
    }
  }
  return merged;
}

export interface VisibleUIProviderProps {
  /** BCP 47 locale used to pick built-in copy and as the default NumberField locale. @default "en-US" */
  locale?: string;
  messages?: PartialVisibleUIMessages;
  children: ReactNode;
}

/**
 * Optional locale and copy provider. Merge order: component local props >
 * provider `messages` > built-in locale pack (`en-US` / `zh-CN`) > English
 * defaults. Pass an explicit locale in SSR to keep server and client markup
 * identical.
 */
export function VisibleUIProvider({
  locale = "en-US",
  messages,
  children,
}: VisibleUIProviderProps) {
  const resolvedLocale = locale.trim() || "en-US";
  const value = useMemo(
    () => mergeMessages(resolveLocaleMessages(resolvedLocale), messages),
    [resolvedLocale, messages]
  );
  return (
    <LocaleContext.Provider value={resolvedLocale}>
      <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>
    </LocaleContext.Provider>
  );
}

export function useMessages(): VisibleUIMessages {
  return useContext(MessagesContext) ?? DEFAULT_MESSAGES;
}

export function useLocale(): string {
  return useContext(LocaleContext);
}

export function useMessage<K extends keyof VisibleUIMessages>(key: K): VisibleUIMessages[K] {
  return useMessages()[key];
}
