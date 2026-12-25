import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Checkbox } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { checkboxCopy } from "../../content/components/checkbox";

export function CheckboxPage() {
  const copy = pickCopy(useDocsLocale(), checkboxCopy);
  const items = copy.items;
  const [selected, setSelected] = useState<string[]>([copy.items[0]]);
  const all = selected.length === items.length;
  const some = selected.length > 0 && !all;

  return (
    <>
      <SpecimenHeader slug="components/checkbox" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel}>
          <div className="docs-choice-stack">
            <Checkbox
              label={copy.allLabel}
              description={copy.allDescription}
              checked={all}
              indeterminate={some}
              onCheckedChange={(checked) => setSelected(checked ? [...items] : [])}
            />
            <div className="docs-choice-group">
              {items.map((item) => (
                <Checkbox
                  key={item}
                  label={item}
                  checked={selected.includes(item)}
                  onCheckedChange={(checked) =>
                    setSelected((previous) =>
                      checked ? [...previous, item] : previous.filter((value) => value !== item)
                    )
                  }
                />
              ))}
            </div>
          </div>
          <span className="docs-live" role="status" aria-live="polite">
            {copy.selectedStatus(selected.length, items.length)}
          </span>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateUncheckedLabel,
              children: <Checkbox label={copy.emailLabel} />,
            },
            {
              label: copy.stateCheckedLabel,
              children: <Checkbox label={copy.emailLabel} defaultChecked />,
            },
            {
              label: copy.stateIndeterminateLabel,
              children: <Checkbox label={copy.allLabel} indeterminate />,
            },
            {
              label: copy.stateWithDescLabel,
              children: (
                <Checkbox
                  label={copy.digestLabel}
                  description={copy.digestDescription}
                  defaultChecked
                />
              ),
            },
            {
              label: copy.stateDisabledUncheckedLabel,
              children: <Checkbox label={copy.emailLabel} disabled />,
            },
            {
              label: copy.stateDisabledCheckedLabel,
              children: <Checkbox label={copy.emailLabel} disabled defaultChecked />,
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
              name: "indeterminate",
              type: "boolean",
              default: "false",
              description: copy.propIndeterminateDesc,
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
