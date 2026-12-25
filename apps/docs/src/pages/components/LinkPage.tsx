import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Link, Select, Switch } from "@visible-ui/react";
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
import { linkCopy } from "../../content/components/link";
import { routePath } from "../../routes";

export function LinkPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, linkCopy);
  const [tone, setTone] = useState<"default" | "subtle">("default");
  const [external, setExternal] = useState(false);

  return (
    <>
      <SpecimenHeader slug="components/link" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
              <Control label="tone">
                <Select
                  aria-label="tone"
                  size="sm"
                  options={[
                    { value: "default", label: "default" },
                    { value: "subtle", label: "subtle" },
                  ]}
                  value={tone}
                  onValueChange={(value) =>
                    setTone((value ?? "default") as "default" | "subtle")
                  }
                />
              </Control>
              <Switch
                label={copy.externalModeLabel}
                checked={external}
                onCheckedChange={setExternal}
              />
            </>
          }
        >
          <p className="docs-tab-copy">
            {copy.demoBefore}
            <Link
              href={routePath(locale, "components/button")}
              tone={tone}
              external={external}
              externalHint={copy.externalHint}
            >
              {copy.demoButtonLink}
            </Link>
            {copy.demoMiddle}
            <Link
              href="https://github.com/emVisible/VisibleUI"
              target="_blank"
              rel="noopener noreferrer"
              externalHint={copy.externalHint}
              tone={tone}
              external
            >
              {copy.demoGithubLink}
            </Link>
            {copy.demoAfter}
          </p>
          <span className="docs-live" role="status" aria-live="polite">
            tone: {tone} · {external ? copy.statusExternal : copy.statusInternal}
          </span>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: (
                <Link href={routePath(locale, "overview")}>{copy.stateDefaultLink}</Link>
              ),
            },
            {
              label: copy.stateSubtleLabel,
              children: (
                <Link href={routePath(locale, "overview")} tone="subtle">
                  {copy.stateSubtleLink}
                </Link>
              ),
            },
            {
              label: copy.stateExternalLabel,
              children: (
                <Link
                  href="https://github.com/emVisible/VisibleUI"
                  external
                  externalHint={copy.externalHint}
                >
                  {copy.stateExternalLink}
                </Link>
              ),
            },
            {
              label: copy.stateInlineLabel,
              children: (
                <span className="docs-caption">
                  {copy.stateInlineBefore}
                  <Link href={routePath(locale, "foundations/tokens")}>
                    {copy.stateInlineLink}
                  </Link>
                  {copy.stateInlineBetween}
                  <code>CONTRIBUTING.md</code>
                  {copy.stateInlineEnd}
                </span>
              ),
            },
            {
              label: copy.stateLongLabel,
              children: (
                <span className="docs-caption">
                  <Link href={routePath(locale, "foundations/tokens")}>
                    {copy.stateLongLink}
                  </Link>
                </span>
              ),
            },
            {
              label: copy.stateSubtleInlineLabel,
              children: (
                <span className="docs-caption">
                  {copy.stateSubtleInlineBefore}
                  <Link href={routePath(locale, "components/alert")} tone="subtle">
                    {copy.stateSubtleInlineLink}
                  </Link>
                  {copy.stateSubtleInlineAfter}
                </span>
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
              name: "external",
              type: "boolean",
              default: "false",
              description: copy.propsExternalDesc,
            },
            {
              name: "externalHint",
              type: "string",
              default: '"(opens in a new tab)"',
              description: copy.propsExternalHintDesc,
            },
            {
              name: "tone",
              type: '"default" | "subtle"',
              default: '"default"',
              description: copy.propsToneDesc,
            },
            { name: "href", type: "string", description: copy.propsHrefDesc },
            {
              name: "target / rel",
              type: "string",
              description: copy.propsTargetDesc,
            },
            {
              name: "aria-label",
              type: "string",
              description: copy.propsAriaLabelDesc,
            },
            {
              name: "…rest",
              type: "AnchorHTMLAttributes<HTMLAnchorElement>",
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
