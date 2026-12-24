import { Fragment, useEffect, useRef, useState } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  useToast,
} from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Demo,
  DoDont,
  Section,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { patternsCopy, type RichText } from "../../content/patterns";

const TOKEN_DEFS = [
  {
    id: "tok-deploy",
    labelKey: "deploy",
    scope: "deploy:write",
    lastUsed: "2026-12-23 09:10",
  },
  {
    id: "tok-ci",
    labelKey: "ci",
    scope: "read:all",
    lastUsed: "2026-12-22 18:44",
  },
  {
    id: "tok-backup",
    labelKey: "backup",
    scope: "backup:export",
    lastUsed: "2026-12-20 03:00",
  },
] as const;

type TokenId = (typeof TOKEN_DEFS)[number]["id"];

const INITIAL_TOKEN_IDS: TokenId[] = ["tok-deploy", "tok-ci", "tok-backup"];

function tokenDef(id: TokenId) {
  return TOKEN_DEFS.find((token) => token.id === id)!;
}

function RichLine({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <Fragment key={index}>{part}</Fragment>
        ) : (
          <code key={index}>{part.code}</code>
        ),
      )}
    </>
  );
}

export function ConfirmUndoPatternContent() {
  const copy = pickCopy(useDocsLocale(), patternsCopy).confirmUndo;
  const toast = useToast();
  const [tokens, setTokens] = useState<TokenId[]>(INITIAL_TOKEN_IDS);
  const [target, setTarget] = useState<TokenId | null>(null);
  const [pending, setPending] = useState(false);
  const [revokedCount, setRevokedCount] = useState(0);
  const [restoredCount, setRestoredCount] = useState(0);
  const removedRef = useRef<TokenId | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const confirmTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(confirmTimer.current);
  }, []);

  const restoreTriggerFocus = () => {
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  const closeDialog = () => {
    if (pending) return;
    setTarget(null);
    restoreTriggerFocus();
  };

  const confirmRevoke = () => {
    if (!target) return;
    const current = target;
    setPending(true);
    window.clearTimeout(confirmTimer.current);
    confirmTimer.current = window.setTimeout(() => {
      setPending(false);
      setTarget(null);
      removedRef.current = current;
      setTokens((prev) => prev.filter((tokenId) => tokenId !== current));
      setRevokedCount((count) => count + 1);
      const currentLabel = copy.tokenLabels[tokenDef(current).labelKey];
      toast.add({
        title: copy.toasts.revokedTitle(currentLabel),
        description: copy.toasts.revokedDescription,
        type: "danger",
        timeout: 0,
        actionProps: {
          children: copy.toasts.undo,
          onClick: () => {
            const restored = removedRef.current;
            if (!restored) return;
            setTokens((prev) =>
              prev.includes(restored) ? prev : [...prev, restored],
            );
            setRestoredCount((count) => count + 1);
            const restoredLabel = copy.tokenLabels[tokenDef(restored).labelKey];
            toast.add({
              title: copy.toasts.restoredTitle(restoredLabel),
              description: copy.toasts.restoredDescription,
              type: "info",
              timeout: 4000,
            });
          },
        },
      });
      window.requestAnimationFrame(() => listRef.current?.focus());
    }, 220);
  };

  const restoreAll = () => {
    setTokens(INITIAL_TOKEN_IDS);
    toast.add({
      title: copy.toasts.restoredAllTitle,
      description: copy.toasts.restoredAllDescription,
      type: "info",
      timeout: 3000,
    });
  };

  const empty = tokens.length === 0;
  const targetLabel = target ? copy.tokenLabels[tokenDef(target).labelKey] : "";

  return (
    <>
      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code}>
          <div className="docs-confirm-demo">
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                {copy.statusLine(revokedCount, restoredCount, tokens.length)}
              </span>
            </div>
            {empty ? (
              <div className="docs-confirm-empty">
                <p>{copy.emptyMessage}</p>
                <Button variant="secondary" size="sm" onClick={restoreAll}>
                  {copy.restoreAll}
                </Button>
              </div>
            ) : (
              <div
                className="docs-confirm-list"
                ref={listRef}
                tabIndex={-1}
                role="group"
                aria-label={copy.listLabel}
              >
                {tokens.map((tokenId) => {
                  const def = tokenDef(tokenId);
                  return (
                    <div className="docs-confirm-row" key={tokenId}>
                      <div className="docs-confirm-row__body">
                        <span className="docs-confirm-row__title">
                          {copy.tokenLabels[def.labelKey]}
                        </span>
                        <span className="docs-confirm-row__meta">
                          <code>{def.scope}</code>
                          <span>
                            {copy.lastUsedPrefix}
                            {def.lastUsed}
                          </span>
                        </span>
                      </div>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={(event) => {
                          triggerRef.current = event.currentTarget;
                          setTarget(tokenId);
                        }}
                      >
                        {copy.revoke}
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Demo>
      </Section>

      <Dialog
        open={Boolean(target)}
        onOpenChange={(open) => {
          if (!open && !pending) {
            setTarget(null);
            restoreTriggerFocus();
          }
        }}
      >
        <DialogContent role="alertdialog" size="sm" showClose={false}>
          <DialogHeader>
            <DialogTitle>{copy.dialog.title(targetLabel)}</DialogTitle>
            <DialogDescription>{copy.dialog.description}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" autoFocus onClick={closeDialog} disabled={pending}>
              {copy.dialog.cancel}
            </Button>
            <Button variant="danger" loading={pending} onClick={confirmRevoke}>
              {copy.dialog.confirm}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
        <CodeBlock code={copy.contractCode} filename={copy.contractFilename} />
        <p className="docs-note">
          <RichLine parts={copy.contractNote} />
        </p>
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.keys} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
