import { useState } from "react";
import { Check, Plus } from "@visible-ui/icons";
import { Button, Select, Switch } from "@visible-ui/react";
import type { ButtonSize, ButtonVariant } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { SpecimenPlate } from "../../components/SpecimenPlate";
import { buttonCopy } from "../../content/components/button";

export function ButtonPage() {
  const copy = pickCopy(useDocsLocale(), buttonCopy);
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);

  return (
    <>
      <div className="docs-plate-block">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
        <SpecimenPlate slug="components/button" caption={copy.specimenCaption}>
          <div className="docs-specimen__matrix">
            {(["sm", "md", "lg"] as const).map((plateSize) => (
              <div className="docs-specimen__row" key={plateSize}>
                <span className="docs-specimen__rowlabel">{plateSize}</span>
                <Button size={plateSize}>{copy.saveChanges}</Button>
                <Button size={plateSize} variant="secondary">
                  {copy.cancel}
                </Button>
                <Button size={plateSize} variant="ghost">
                  {copy.learnMore}
                </Button>
                <Button size={plateSize} variant="danger">
                  {copy.deleteText}
                </Button>
                <Button size={plateSize} loading>
                  {copy.saveChanges}
                </Button>
                <Button size={plateSize} disabled>
                  {copy.saveChanges}
                </Button>
              </div>
            ))}
          </div>
        </SpecimenPlate>
      </div>

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          collapsibleCode
          controls={
            <>
              <Control label={copy.demoVariantLabel}>
                <Select
                  aria-label="variant"
                  size="sm"
                  options={[
                    { value: "primary", label: "primary" },
                    { value: "secondary", label: "secondary" },
                    { value: "ghost", label: "ghost" },
                    { value: "danger", label: "danger" },
                  ]}
                  value={variant}
                  onValueChange={(value) => setVariant((value ?? "primary") as ButtonVariant)}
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
            <Button
              variant={variant}
              size={size}
              loading={loading}
              disabled={disabled}
              iconStart={<Check size={size === "sm" ? 13 : 14} />}
              onClick={() => setClicks((count) => count + 1)}
            >
              {copy.demoSave}
            </Button>
            <Button variant="secondary" size={size} disabled={disabled}>
              {copy.demoCancel}
            </Button>
            <span className="docs-live" role="status" aria-live="polite">
              {clicks > 0 ? copy.clickedStatus(clicks) : copy.clickHint}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <StateGrid
          items={[
            {
              label: copy.statePrimaryDefaultLabel,
              children: <Button>{copy.saveChanges}</Button>,
            },
            {
              label: copy.statePrimaryLoadingLabel,
              children: <Button loading>{copy.saveChanges}</Button>,
            },
            {
              label: copy.statePrimaryDisabledLabel,
              children: <Button disabled>{copy.saveChanges}</Button>,
            },
            {
              label: copy.stateSecondaryDefaultLabel,
              children: <Button variant="secondary">{copy.cancel}</Button>,
            },
            {
              label: copy.stateSecondaryLoadingLabel,
              children: (
                <Button variant="secondary" loading>
                  {copy.loadingText}
                </Button>
              ),
            },
            {
              label: copy.stateSecondaryDisabledLabel,
              children: (
                <Button variant="secondary" disabled>
                  {copy.cancel}
                </Button>
              ),
            },
            {
              label: copy.stateGhostDefaultLabel,
              children: <Button variant="ghost">{copy.learnMore}</Button>,
            },
            {
              label: copy.stateGhostDisabledLabel,
              children: (
                <Button variant="ghost" disabled>
                  {copy.learnMore}
                </Button>
              ),
            },
            {
              label: copy.stateDangerDefaultLabel,
              children: <Button variant="danger">{copy.deleteText}</Button>,
            },
            {
              label: copy.stateDangerLoadingLabel,
              children: (
                <Button variant="danger" loading>
                  {copy.deleteText}
                </Button>
              ),
            },
            {
              label: copy.stateDangerDisabledLabel,
              children: (
                <Button variant="danger" disabled>
                  {copy.deleteText}
                </Button>
              ),
            },
            {
              label: copy.stateFullWidthLabel,
              children: (
                <Button size="sm" fullWidth>
                  {copy.fullWidthText}
                </Button>
              ),
            },
            {
              label: copy.stateSmLabel,
              children: (
                <Button size="sm" iconStart={<Plus size={13} />}>
                  {copy.createText}
                </Button>
              ),
            },
            {
              label: copy.stateMdLabel,
              children: (
                <Button size="md" iconStart={<Plus size={14} />}>
                  {copy.createText}
                </Button>
              ),
            },
            {
              label: copy.stateLgLabel,
              children: (
                <Button size="lg" iconStart={<Plus size={16} />}>
                  {copy.createText}
                </Button>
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
              name: "variant",
              type: '"primary" | "secondary" | "ghost" | "danger"',
              default: '"primary"',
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
              name: "iconStart",
              type: "ReactNode",
              default: "—",
              description: copy.propIconStartDesc,
            },
            {
              name: "iconEnd",
              type: "ReactNode",
              default: "—",
              description: copy.propIconEndDesc,
            },
            {
              name: "fullWidth",
              type: "boolean",
              default: "false",
              description: copy.propFullWidthDesc,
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
