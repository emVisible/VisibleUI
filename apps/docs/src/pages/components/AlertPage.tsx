import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Alert, Button } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { alertCopy } from "../../content/components/alert";

const ALL = ["info", "success", "warning", "danger"] as const;

export function AlertPage() {
  const copy = pickCopy(useDocsLocale(), alertCopy);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const dismiss = (tone: string) => setDismissed((prev) => [...prev, tone]);
  const visible = ALL.filter((tone) => !dismissed.includes(tone));

  return (
    <>
      <SpecimenHeader slug="components/alert"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel}>
          {visible.length === 0 ? (
            <div className="docs-row">
              <span className="docs-live">{copy.allDismissed}</span>
              <Button variant="secondary" size="sm" onClick={() => setDismissed([])}>
                {copy.restoreAll}
              </Button>
            </div>
          ) : (
            <div className="docs-alert-stack">
              {visible.includes("info") && (
                <Alert
                  tone="info"
                  title={copy.info.title}
                  dismissLabel={copy.info.dismissLabel}
                  onDismiss={() => dismiss("info")}
                  action={
                    <Button variant="ghost" size="sm">
                      {copy.info.action}
                    </Button>
                  }
                >
                  {copy.info.body}
                </Alert>
              )}
              {visible.includes("success") && (
                <Alert
                  tone="success"
                  title={copy.success.title}
                  dismissLabel={copy.success.dismissLabel}
                  onDismiss={() => dismiss("success")}
                >
                  {copy.success.body}
                </Alert>
              )}
              {visible.includes("warning") && (
                <Alert
                  tone="warning"
                  title={copy.warning.title}
                  dismissLabel={copy.warning.dismissLabel}
                  onDismiss={() => dismiss("warning")}
                >
                  {copy.warning.body}
                </Alert>
              )}
              {visible.includes("danger") && (
                <Alert
                  tone="danger"
                  title={copy.danger.title}
                  dismissLabel={copy.danger.dismissLabel}
                  onDismiss={() => dismiss("danger")}
                >
                  {copy.danger.body}
                </Alert>
              )}
            </div>
          )}
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateBodyOnlyLabel,
              children: (
                <Alert tone="info">{copy.stateBodyOnlyText}</Alert>
              ),
            },
            {
              label: copy.stateIconOnlyLabel,
              children: (
                <Alert tone="warning">{copy.stateIconOnlyText}</Alert>
              ),
            },
            {
              label: copy.stateHideIconLabel,
              children: (
                <Alert tone="success" icon={null} title={copy.stateHideIconTitle}>
                  {copy.stateHideIconText}
                </Alert>
              ),
            },
            {
              label: copy.stateActionLabel,
              children: (
                <Alert
                  tone="danger"
                  title={copy.stateActionTitle}
                  action={
                    <Button variant="secondary" size="sm">
                      {copy.retry}
                    </Button>
                  }
                >
                  {copy.stateActionText}
                </Alert>
              ),
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "tone",
              type: '"info" | "success" | "warning" | "danger"',
              default: '"info"',
              description: copy.propsToneDesc,
            },
            { name: "title", type: "ReactNode", description: copy.propsTitleDesc },
            {
              name: "icon",
              type: "ReactNode | null",
              default: copy.propsIconDefault,
              description: copy.propsIconDesc,
            },
            {
              name: "action",
              type: "ReactNode",
              description: copy.propsActionDesc,
            },
            {
              name: "onDismiss",
              type: "() => void",
              description: copy.propsOnDismissDesc,
            },
            {
              name: "dismissLabel",
              type: "string",
              default: '"Dismiss"',
              description: copy.propsDismissLabelDesc,
            },
            {
              name: "role",
              type: "string",
              default: copy.propsRoleDefault,
              description: copy.propsRoleDesc,
            },
            {
              name: "…rest",
              type: "HTMLAttributes<HTMLDivElement>",
              description: copy.propsRestDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.a11yKeys} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
