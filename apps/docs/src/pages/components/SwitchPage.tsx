import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Switch } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { switchCopy } from "../../content/components/switch";

export function SwitchPage() {
  const copy = pickCopy(useDocsLocale(), switchCopy);
  const [autoSave, setAutoSave] = useState(true);
  const [digest, setDigest] = useState(false);
  const [updates, setUpdates] = useState(false);
  const enabledCount = [autoSave, digest, updates].filter(Boolean).length;

  return (
    <>
      <SpecimenHeader slug="components/switch" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel}>
          <div className="docs-setting-list">
            <Switch
              label={copy.autoSaveLabel}
              description={copy.autoSaveDescription}
              checked={autoSave}
              onCheckedChange={setAutoSave}
            />
            <Switch
              label={copy.digestLabel}
              description={copy.digestDescription}
              checked={digest}
              onCheckedChange={setDigest}
            />
            <Switch
              label={copy.updatesLabel}
              description={copy.updatesDescription}
              checked={updates}
              onCheckedChange={setUpdates}
            />
          </div>
          <span className="docs-live" role="status" aria-live="polite">
            {copy.enabledStatus(enabledCount)}
          </span>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateOffLabel,
              children: <Switch label={copy.autoSaveLabel} />,
            },
            {
              label: copy.stateOnLabel,
              children: <Switch label={copy.autoSaveLabel} defaultChecked />,
            },
            {
              label: copy.stateWithDescLabel,
              children: (
                <Switch
                  label={copy.digestLabel}
                  description={copy.stateDigestDescription}
                  defaultChecked
                />
              ),
            },
            {
              label: copy.stateDisabledOffLabel,
              children: <Switch label={copy.autoSaveLabel} disabled />,
            },
            {
              label: copy.stateDisabledOnLabel,
              children: <Switch label={copy.autoSaveLabel} disabled defaultChecked />,
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            { name: "label", type: "ReactNode", description: copy.propLabelDesc },
            {
              name: "description",
              type: "ReactNode",
              description: copy.propDescriptionDesc,
            },
            {
              name: "checked / defaultChecked",
              type: "boolean",
              description: copy.propCheckedDesc,
            },
            {
              name: "onCheckedChange",
              type: "(checked: boolean, details) => void",
              description: copy.propOnCheckedChangeDesc,
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: copy.propDisabledDesc,
            },
            {
              name: "readOnly / required",
              type: "boolean",
              default: "false",
              description: copy.propReadOnlyDesc,
            },
            {
              name: "name / value",
              type: "string",
              description: copy.propNameDesc,
            },
            {
              name: "id / className",
              type: "string",
              description: copy.propIdDesc,
            },
          ]}
        />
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
