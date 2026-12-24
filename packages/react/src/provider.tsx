"use client";

import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";

/** Default copy used by components when no VisibleUIProvider is present. */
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
  toastDismiss: string;
  toastRegion: string;
}

export type PartialVisibleUIMessages = Partial<VisibleUIMessages>;

export const DEFAULT_MESSAGES: VisibleUIMessages = {
  alertDismiss: "Dismiss",
  codeCopy: "Copy",
  codeCopied: "Copied",
  codeCopyFailed: "Copy failed",
  dialogClose: "Close",
  linkExternalHint: "(opens in a new tab)",
  numberFieldDecrement: "Decrease",
  numberFieldIncrement: "Increase",
  comboboxClear: "Clear",
  comboboxToggle: "Toggle options",
  comboboxRemove: "Remove",
  toastDismiss: "Dismiss notification",
  toastRegion: "Notifications",
};

const MessagesContext = createContext<VisibleUIMessages | null>(null);

export interface VisibleUIProviderProps {
  messages?: PartialVisibleUIMessages;
  children: ReactNode;
}

/**
 * Optional copy provider. Components keep their default English copy and local
 * props still win; wrap the app to translate built-in labels once.
 */
export function VisibleUIProvider({ messages, children }: VisibleUIProviderProps) {
  const value = useMemo<VisibleUIMessages>(
    () => ({
      alertDismiss: messages?.alertDismiss ?? DEFAULT_MESSAGES.alertDismiss,
      codeCopy: messages?.codeCopy ?? DEFAULT_MESSAGES.codeCopy,
      codeCopied: messages?.codeCopied ?? DEFAULT_MESSAGES.codeCopied,
      codeCopyFailed: messages?.codeCopyFailed ?? DEFAULT_MESSAGES.codeCopyFailed,
      dialogClose: messages?.dialogClose ?? DEFAULT_MESSAGES.dialogClose,
      linkExternalHint: messages?.linkExternalHint ?? DEFAULT_MESSAGES.linkExternalHint,
      numberFieldDecrement:
        messages?.numberFieldDecrement ?? DEFAULT_MESSAGES.numberFieldDecrement,
      numberFieldIncrement:
        messages?.numberFieldIncrement ?? DEFAULT_MESSAGES.numberFieldIncrement,
      comboboxClear: messages?.comboboxClear ?? DEFAULT_MESSAGES.comboboxClear,
      comboboxToggle: messages?.comboboxToggle ?? DEFAULT_MESSAGES.comboboxToggle,
      comboboxRemove: messages?.comboboxRemove ?? DEFAULT_MESSAGES.comboboxRemove,
      toastDismiss: messages?.toastDismiss ?? DEFAULT_MESSAGES.toastDismiss,
      toastRegion: messages?.toastRegion ?? DEFAULT_MESSAGES.toastRegion,
    }),
    [
      messages?.alertDismiss,
      messages?.codeCopy,
      messages?.codeCopied,
      messages?.codeCopyFailed,
      messages?.dialogClose,
      messages?.linkExternalHint,
      messages?.numberFieldDecrement,
      messages?.numberFieldIncrement,
      messages?.comboboxClear,
      messages?.comboboxToggle,
      messages?.comboboxRemove,
      messages?.toastDismiss,
      messages?.toastRegion,
    ],
  );
  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}

export function useMessages(): VisibleUIMessages {
  return useContext(MessagesContext) ?? DEFAULT_MESSAGES;
}

export function useMessage(key: keyof VisibleUIMessages): string {
  return useMessages()[key];
}
