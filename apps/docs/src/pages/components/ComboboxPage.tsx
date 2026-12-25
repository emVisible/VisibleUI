import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useEffect, useRef, useState } from "react";
import { Button, Combobox, Switch } from "@visible-ui/react";
import type { ComboboxOption } from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Control,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { chromeCopy } from "../../content/chrome";
import { comboboxCopy } from "../../content/components/combobox";
import { PEOPLE_OPTIONS } from "../../demos/workspaceData";

export function ComboboxPage() {
  const copy = pickCopy(useDocsLocale(), comboboxCopy);
  const chrome = chromeCopy[useDocsLocale()];
  const [value, setValue] = useState<string | null>("ada");
  const [options, setOptions] = useState<ComboboxOption[]>(PEOPLE_OPTIONS);
  const [loading, setLoading] = useState(false);
  const [directoryError, setDirectoryError] = useState(false);
  const [fieldError, setFieldError] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  const search = (next: string) => {
    setLoading(true);
    setFieldError(false);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setLoading(false);
      if (directoryError) {
        setOptions([]);
        return;
      }
      const query = next.trim().toLowerCase();
      const base = query
        ? PEOPLE_OPTIONS.filter((option) =>
            `${option.label} ${String(option.description ?? "")}`.toLowerCase().includes(query),
          )
        : PEOPLE_OPTIONS;
      const selected = PEOPLE_OPTIONS.find((option) => option.value === value);
      setOptions(
        selected && !base.some((option) => option.value === selected.value)
          ? [selected, ...base]
          : base,
      );
    }, 220);
  };

  return (
    <>
      <SpecimenHeader slug="components/combobox" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
              <Control label={copy.controlAsyncLabel}>
                <Switch
                  label={copy.directoryErrorLabel}
                  checked={directoryError}
                  onCheckedChange={(checked) => {
                    setDirectoryError(checked);
                    setOptions(checked ? [] : PEOPLE_OPTIONS);
                  }}
                />
              </Control>
              <Control label={copy.controlValidationLabel}>
                <Switch
                  label={copy.requiredErrorLabel}
                  checked={fieldError}
                  onCheckedChange={setFieldError}
                />
              </Control>
            </>
          }
        >
          <div className="docs-form-stack">
            <Combobox
              label={copy.approverLabel}
              required
              options={options}
              value={value}
              onValueChange={(next) =>
                setValue(typeof next === "string" || next === null ? next : null)
              }
              onInputValueChange={search}
              loading={loading}
              loadError={directoryError ? copy.directoryErrorText : undefined}
              error={fieldError && !value ? copy.approverError : undefined}
              description={copy.approverDescription}
              placeholder={copy.approverPlaceholder}
            />
            <Combobox
              label={copy.channelLabel}
              multiple
              options={copy.channelOptions}
              defaultValue={["email", "slack"]}
              description={copy.channelDescription}
              placeholder={copy.channelPlaceholder}
            />
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                {copy.currentApproverPrefix}
                {value ?? copy.noneSelected}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setValue(null);
                  setOptions(PEOPLE_OPTIONS);
                  setDirectoryError(false);
                  setFieldError(false);
                }}
              >
                {copy.resetButton}
              </Button>
            </div>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: (
                <Combobox
                  label={copy.stateDefaultFieldLabel}
                  options={PEOPLE_OPTIONS.slice(0, 3)}
                  description={copy.stateDefaultDescription}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: copy.stateRequiredLabel,
              children: (
                <Combobox
                  label={copy.stateRequiredLabel}
                  required
                  options={copy.channelOptions}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: copy.stateErrorLabel,
              children: (
                <Combobox
                  label={copy.stateErrorLabel}
                  options={PEOPLE_OPTIONS.slice(0, 2)}
                  error={copy.stateErrorMessage}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: copy.stateDisabledLabel,
              children: (
                <Combobox
                  label={copy.stateDisabledLabel}
                  options={PEOPLE_OPTIONS.slice(0, 2)}
                  defaultValue="ada"
                  disabled
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: copy.stateMultipleLabel,
              children: (
                <Combobox
                  label={copy.stateMultipleLabel}
                  multiple
                  options={copy.channelOptions}
                  defaultValue={["email", "slack"]}
                  className="docs-field-demo"
                />
              ),
            },
          ]}
        />
      </Section>

      <Section title={copy.multipleTitle} description={copy.multipleDescription}>
        <CodeBlock code={copy.multipleCode} filename={copy.multipleFilename} />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "Combobox · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "options",
              type: "ComboboxOption[]",
              description: copy.propOptionsDesc,
            },
            {
              name: "multiple",
              type: "boolean",
              default: "false",
              description: copy.propMultipleDesc,
            },
            {
              name: "value / defaultValue",
              type: "string | string[] | null",
              description: copy.propValueDesc,
            },
            {
              name: "onValueChange",
              type: "(value: string | string[] | null) => void",
              description: copy.propOnValueChangeDesc,
            },
            {
              name: "onInputValueChange",
              type: "(value: string) => void",
              description: copy.propOnInputValueChangeDesc,
            },
            {
              name: "filter",
              type: "boolean | ((option, query) => boolean)",
              default: "true",
              description: copy.propFilterDesc,
            },
            {
              name: "loading / loadError",
              type: "boolean / ReactNode",
              description: copy.propLoadingDesc,
            },
            {
              name: "label / description / error",
              type: "ReactNode",
              description: copy.propFieldDesc,
            },
            {
              name: "placeholder / emptyMessage / loadingMessage",
              type: "string / ReactNode / ReactNode",
              default: '"No results" / "Searching…"',
              description: copy.propPlaceholderDesc,
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: copy.propSizeDesc,
            },
            {
              name: "clearLabel / toggleLabel",
              type: "string",
              description: copy.propClearToggleDesc,
            },
            {
              name: "open / onOpenChange",
              type: "boolean / (open: boolean) => void",
              description: copy.propOpenDesc,
            },
            {
              name: "disabled / required / name / id",
              type: copy.nativeType,
              description: copy.propSemanticDesc,
            },
            {
              name: "className / inputClassName",
              type: "string",
              description: copy.propClassNameDesc,
            },
            {
              name: "side / autoHighlight",
              type: '"top" | "bottom" / boolean',
              default: '"bottom" / false',
              description: copy.propSideDesc,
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
