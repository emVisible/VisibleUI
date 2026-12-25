import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Copy, Pencil, Plus, Search, Trash2 } from "@visible-ui/icons";
import { IconButton, Select, Switch, Tooltip } from "@visible-ui/react";
import type { ButtonSize, ButtonVariant } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { iconButtonCopy } from "../../content/components/icon-button";

export function IconButtonPage() {
  const copy = pickCopy(useDocsLocale(), iconButtonCopy);
  const [variant, setVariant] = useState<ButtonVariant>("ghost");
  const [size, setSize] = useState<ButtonSize>("md");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <>
      <SpecimenHeader slug="components/icon-button" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
              <Control label={copy.demoVariantLabel}>
                <Select
                  aria-label="variant"
                  size="sm"
                  options={[
                    { value: "ghost", label: "ghost" },
                    { value: "secondary", label: "secondary" },
                    { value: "primary", label: "primary" },
                    { value: "danger", label: "danger" },
                  ]}
                  value={variant}
                  onValueChange={(value) => setVariant((value ?? "ghost") as ButtonVariant)}
                />
              </Control>
              <Control label={copy.demoSizeLabel}>
                <Select
                  aria-label="size"
                  size="sm"
                  options={[
                    { value: "sm", label: copy.sizeSm },
                    { value: "md", label: copy.sizeMd },
                    { value: "lg", label: copy.sizeLg },
                  ]}
                  value={size}
                  onValueChange={(value) => setSize((value ?? "md") as ButtonSize)}
                />
              </Control>
              <Switch label={copy.demoLoadingLabel} checked={loading} onCheckedChange={setLoading} />
              <Switch label={copy.demoDisabledLabel} checked={disabled} onCheckedChange={setDisabled} />
            </>
          }
        >
          <div className="docs-row">
            <Tooltip content={copy.copyLabel} delay={0}>
              <IconButton
                icon={<Copy size={size === "sm" ? 14 : 16} />}
                label={copy.copyLabel}
                variant={variant}
                size={size}
                loading={loading}
                disabled={disabled}
                onClick={() => setCopied(true)}
              />
            </Tooltip>
            <IconButton
              icon={<Pencil size={size === "sm" ? 14 : 16} />}
              label={copy.editLabel}
              variant="secondary"
              size={size}
              disabled={disabled}
            />
            <IconButton
              icon={<Trash2 size={size === "sm" ? 14 : 16} />}
              label={copy.deleteLabel}
              variant="danger"
              size={size}
              disabled={disabled}
            />
            <span className="docs-live" role="status" aria-live="polite">
              {copied ? copy.copiedStatus : copy.copyHint}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateGhostDefaultLabel,
              children: <IconButton icon={<Search size={16} />} label={copy.searchLabel} />,
            },
            {
              label: copy.stateSecondaryDefaultLabel,
              children: (
                <IconButton
                  icon={<Search size={16} />}
                  label={copy.searchLabel}
                  variant="secondary"
                />
              ),
            },
            {
              label: copy.statePrimaryDefaultLabel,
              children: (
                <IconButton icon={<Plus size={16} />} label={copy.createLabel} variant="primary" />
              ),
            },
            {
              label: copy.stateDangerDefaultLabel,
              children: (
                <IconButton
                  icon={<Trash2 size={16} />}
                  label={copy.stateDeleteLabel}
                  variant="danger"
                />
              ),
            },
            {
              label: copy.stateGhostLoadingLabel,
              children: <IconButton icon={<Copy size={16} />} label={copy.stateCopyLabel} loading />,
            },
            {
              label: copy.stateSecondaryDisabledLabel,
              children: (
                <IconButton
                  icon={<Copy size={16} />}
                  label={copy.stateCopyLabel}
                  variant="secondary"
                  disabled
                />
              ),
            },
            {
              label: copy.stateSmLabel,
              children: (
                <IconButton icon={<Search size={14} />} label={copy.searchLabel} size="sm" />
              ),
            },
            {
              label: copy.stateMdLabel,
              children: (
                <IconButton icon={<Search size={16} />} label={copy.searchLabel} size="md" />
              ),
            },
            {
              label: copy.stateLgLabel,
              children: (
                <IconButton icon={<Search size={18} />} label={copy.searchLabel} size="lg" />
              ),
            },
            {
              label: copy.statePrimaryDisabledLabel,
              children: (
                <IconButton
                  icon={<Plus size={16} />}
                  label={copy.createLabel}
                  variant="primary"
                  disabled
                />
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
              name: "icon",
              type: "ReactNode",
              description: copy.propIconDesc,
            },
            {
              name: "label",
              type: "string",
              description: copy.propLabelDesc,
            },
            {
              name: "variant",
              type: '"primary" | "secondary" | "ghost" | "danger"',
              default: '"ghost"',
              description: copy.propVariantDesc,
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: copy.propSizeDesc,
            },
            {
              name: "loading",
              type: "boolean",
              default: "false",
              description: copy.propLoadingDesc,
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: copy.propDisabledDesc,
            },
            {
              name: "type",
              type: '"button" | "submit" | "reset"',
              default: '"button"',
              description: copy.propTypeDesc,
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
