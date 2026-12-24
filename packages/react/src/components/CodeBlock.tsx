"use client";

import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Check, Copy } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { useMessages } from "../provider";
import { Button } from "./Button";
import { detectLanguage, highlightCode, type CodeLanguage } from "../utils/highlight";

export type CodeBlockLanguage = CodeLanguage;

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "onCopy"> {
  /** Source code to highlight and copy. */
  code: string;
  /** Syntax language; auto-detect TSX, CSS, bash, JSON and HTML when "auto". @default "auto" */
  language?: CodeBlockLanguage;
  /** Header label (usually a filename); falls back to the resolved language. */
  filename?: ReactNode;
  /** Show the copy button. @default true */
  showCopy?: boolean;
  /** Copy button label; overrides VisibleUIProvider messages. */
  copyLabel?: string;
  /** Copied label and status text; overrides provider messages. */
  copiedLabel?: string;
  /** Failure label; overrides provider messages. */
  copyFailedLabel?: string;
  /** Milliseconds before the copy label resets. @default 1600 */
  copyResetDelay?: number;
  /** Called after a successful copy. */
  onCopy?: (code: string) => void;
}

async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall back to execCommand below */
    }
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = typeof document.execCommand === "function" && document.execCommand("copy");
    document.body.removeChild(area);
    return Boolean(ok);
  } catch {
    return false;
  }
}

type CopyState = "idle" | "copied" | "failed";

/** Syntax-highlighted code block with a copy button and visible copy feedback. */
export const CodeBlock = forwardRef<HTMLElement, CodeBlockProps>(function CodeBlock(
  {
    code,
    language = "auto",
    filename,
    showCopy = true,
    copyLabel,
    copiedLabel,
    copyFailedLabel,
    copyResetDelay = 1600,
    onCopy,
    className,
    ...rest
  },
  ref
) {
  const messages = useMessages();
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<number | undefined>(undefined);
  const resolvedLanguage = useMemo(
    () => (language === "auto" ? detectLanguage(code) : language),
    [code, language]
  );
  const tokens = useMemo(() => highlightCode(code, resolvedLanguage), [code, resolvedLanguage]);

  useEffect(
    () => () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    },
    []
  );

  const idleLabel = copyLabel ?? messages.codeCopy;
  const copiedText = copiedLabel ?? messages.codeCopied;
  const failedText = copyFailedLabel ?? messages.codeCopyFailed;
  const buttonLabel =
    copyState === "copied" ? copiedText : copyState === "failed" ? failedText : idleLabel;
  const statusText = copyState === "copied" ? copiedText : copyState === "failed" ? failedText : "";

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    setCopyState(ok ? "copied" : "failed");
    if (ok) onCopy?.(code);
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState("idle"), copyResetDelay);
  };

  return (
    <figure
      ref={ref}
      className={cx("vis-code-block", className)}
      data-language={resolvedLanguage}
      {...rest}
    >
      <div className="vis-code-block__header">
        <span className="vis-code-block__filename">{filename ?? resolvedLanguage.toUpperCase()}</span>
        {showCopy ? (
          <Button
            className="vis-code-block__copy"
            variant="ghost"
            size="sm"
            iconStart={copyState === "copied" ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            onClick={handleCopy}
          >
            {buttonLabel}
          </Button>
        ) : null}
      </div>
      <pre className="vis-code-block__pre" tabIndex={0}>
        <code>
          {tokens.map((token, index) =>
            token.type === "plain" ? (
              token.value
            ) : (
              <span
                key={index}
                className={`vis-code-block__token vis-code-block__token--${token.type}`}
              >
                {token.value}
              </span>
            )
          )}
        </code>
      </pre>
      {showCopy ? (
        <span className="vis-visually-hidden" role="status" aria-live="polite">
          {statusText}
        </span>
      ) : null}
    </figure>
  );
});
