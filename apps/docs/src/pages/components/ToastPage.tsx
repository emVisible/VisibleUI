import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Button, useToast } from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { chromeCopy } from "../../content/chrome";
import { toastCopy } from "../../content/components/toast";

function StaticToast({
  tone,
  title,
  description,
  action,
}: {
  tone: "info" | "success" | "warning" | "danger";
  title: string;
  description: string;
  action?: string;
}) {
  return (
    <div className="vis-toast" data-tone={tone} aria-hidden="true">
      <div className="vis-toast__content">
        <span className="docs-toast-dot" data-tone={tone} />
        <span className="vis-toast__body">
          <span className="vis-toast__title">{title}</span>
          <span className="vis-toast__description">{description}</span>
        </span>
        {action ? <span className="vis-toast__action">{action}</span> : null}
      </div>
    </div>
  );
}

export function ToastPage() {
  const copy = pickCopy(useDocsLocale(), toastCopy);
  const chrome = chromeCopy[useDocsLocale()];
  const toast = useToast();
  const [undoCount, setUndoCount] = useState(0);
  const [promiseState, setPromiseState] = useState("idle");

  const showUndo = () => {
    toast.add({
      title: copy.toasts.memberRemoved.title,
      description: copy.toasts.memberRemoved.description,
      type: "danger",
      timeout: 0,
      actionProps: {
        children: copy.undoAction,
        onClick: () => {
          setUndoCount((count) => count + 1);
          toast.add({ title: copy.toasts.removalUndone.title, type: "info", timeout: 3000 });
        },
      },
    });
  };

  const showPromise = () => {
    setPromiseState("pending");
    const pending = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 300);
    });
    void toast.promise(pending, {
      loading: copy.promiseMessages.loading,
      success: () => {
        setPromiseState("success");
        return copy.promiseMessages.success;
      },
      error: copy.promiseMessages.error,
    });
  };

  return (
    <>
      <SpecimenHeader slug="components/toast"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.demoTitle}
        description={copy.demoDescription}
      >
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                {copy.statusLine(undoCount, promiseState)}
              </span>
              <Button variant="ghost" size="sm" onClick={() => toast.close()}>
                {copy.closeAll}
              </Button>
            </div>
          }
        >
          <div className="docs-button-row">
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: copy.toasts.saved.title,
                  description: copy.toasts.saved.description,
                  type: "success",
                })
              }
            >
              {copy.btnSaveSuccess}
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: copy.toasts.synced.title,
                  description: copy.toasts.synced.description,
                  type: "info",
                })
              }
            >
              {copy.btnInfo}
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: copy.toasts.quota.title,
                  description: copy.toasts.quota.description,
                  type: "warning",
                })
              }
            >
              {copy.btnWarning}
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: copy.toasts.saveFailed.title,
                  description: copy.toasts.saveFailed.description,
                  type: "danger",
                })
              }
            >
              {copy.btnError}
            </Button>
            <Button variant="secondary" onClick={showUndo}>
              {copy.btnUndo}
            </Button>
            <Button variant="secondary" onClick={showPromise}>
              {copy.btnPromise}
            </Button>
          </div>
        </Demo>
      </Section>

      <Section
        title={copy.statesTitle}
        description={copy.statesDescription}
      >
        <StateGrid
          items={[
            {
              label: copy.stateInfoLabel,
              children: (
                <StaticToast
                  tone="info"
                  title={copy.toasts.synced.title}
                  description={copy.toasts.synced.description}
                />
              ),
            },
            {
              label: copy.stateSuccessLabel,
              children: (
                <StaticToast
                  tone="success"
                  title={copy.toasts.saved.title}
                  description={copy.toasts.saved.description}
                />
              ),
            },
            {
              label: copy.stateWarningLabel,
              children: (
                <StaticToast
                  tone="warning"
                  title={copy.toasts.quota.title}
                  description={copy.toasts.quota.description}
                />
              ),
            },
            {
              label: copy.stateErrorActionLabel,
              children: (
                <StaticToast
                  tone="danger"
                  title={copy.toasts.memberRemoved.title}
                  description={copy.toasts.memberRemoved.description}
                  action={copy.undoAction}
                />
              ),
            },
          ]}
        />
      </Section>

      <Section
        title={copy.providerTitle}
        description={copy.providerDescription}
      >
        <CodeBlock code={copy.providerCode} filename={copy.providerFilename} />
        <p className="docs-note">
          <code>position</code> {copy.notePositionIntro}
          <code>bottom-right</code>{copy.noteSep}
          <code>bottom-left</code>{copy.noteSep}
          <code>top-right</code>{copy.noteSep}
          <code>top-left</code>{copy.noteSep}
          <code>bottom-center</code>{copy.noteAfterList}
          <code>calc(100vw - 32px)</code>{copy.noteAfterCalc}
          <code>role="region"</code>{copy.noteRoleJoin}
          <code>aria-live="polite"</code>{copy.noteHiddenIntro}
          <code>role="alert"</code>{copy.noteHiddenOutro}
        </p>
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "ToastProvider · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "ToastProvider · children",
              type: "ReactNode",
              description: copy.propsChildrenDesc,
            },
            {
              name: "ToastProvider · timeout / limit",
              type: "number",
              default: "5000 / 3",
              description: copy.propsTimeoutLimitDesc,
            },
            {
              name: "ToastProvider · position",
              type: '"bottom-right" | "bottom-left" | "top-right" | "top-left" | "bottom-center"',
              default: '"bottom-right"',
              description: copy.propsPositionDesc,
            },
            {
              name: "ToastProvider · toastManager",
              type: "ToastManager",
              description: copy.propsToastManagerDesc,
            },
            {
              name: "useToast().add(options)",
              type: "ToastObject",
              description: copy.propsAddDesc,
            },
            {
              name: "useToast().update(id, options)",
              type: "void",
              description: copy.propsUpdateDesc,
            },
            {
              name: "useToast().close(id?)",
              type: "void",
              description: copy.propsCloseDesc,
            },
            {
              name: "useToast().promise(promise, options)",
              type: "Promise<Value>",
              description: copy.propsPromiseDesc,
            },
            {
              name: "ToastProvider · viewportClassName / toastClassName",
              type: "string",
              description: copy.propsClassNamesDesc,
            },
            {
              name: copy.propsPartsName,
              type: "Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose, ToastViewport",
              description: copy.propsPartsDesc,
            },
            {
              name: copy.propsCopyName,
              type: "VisibleUIProvider messages",
              description: copy.propsCopyDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y
          items={copy.a11yItems}
          keys={copy.a11yKeys}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={copy.dos}
          donts={copy.donts}
        />
      </Section>
    </>
  );
}
