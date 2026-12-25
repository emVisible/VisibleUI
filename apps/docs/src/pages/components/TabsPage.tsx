import { SpecimenHeader } from "../../components/SpecimenHeader";
import { Badge, Tabs, TabsContent, TabsList, TabsTrigger } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { tabsCopy } from "../../content/components/tabs";

export function TabsPage() {
  const copy = pickCopy(useDocsLocale(), tabsCopy);

  return (
    <>
      <SpecimenHeader slug="components/tabs" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel}>
          <Tabs defaultValue="overview">
            <TabsList aria-label={copy.tabsLabel}>
              <TabsTrigger value="overview">{copy.tabOverview}</TabsTrigger>
              <TabsTrigger value="tokens">{copy.tabTokens}</TabsTrigger>
              <TabsTrigger value="a11y">{copy.tabA11y}</TabsTrigger>
              <TabsTrigger value="experimental" disabled>
                {copy.tabExperimental}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="docs-tab-copy">
                {copy.overviewBefore}
                <code>{copy.overviewCode}</code>
                {copy.overviewAfter}
              </p>
            </TabsContent>
            <TabsContent value="tokens">
              <div className="docs-row">
                <Badge tone="accent">color</Badge>
                <Badge tone="neutral">font</Badge>
                <Badge tone="neutral">space</Badge>
                <Badge tone="neutral">radius</Badge>
                <Badge tone="neutral">shadow</Badge>
                <Badge tone="neutral">motion</Badge>
                <Badge tone="neutral">layout</Badge>
              </div>
            </TabsContent>
            <TabsContent value="a11y">
              <p className="docs-tab-copy">
                {copy.a11yBefore}
                <code>{copy.a11yCodeRole}</code>
                {copy.a11yMiddle}
                <code>{copy.a11yCodeControls}</code>
                {copy.a11ySlash}
                <code>{copy.a11yCodeLabelledby}</code>
                {copy.a11yAfter}
              </p>
            </TabsContent>
            <TabsContent value="experimental">
              <p className="docs-tab-copy">{copy.experimentalCopy}</p>
            </TabsContent>
          </Tabs>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: (
                <Tabs defaultValue="active">
                  <TabsList aria-label={copy.stateDefaultListLabel}>
                    <TabsTrigger value="active">{copy.stateActiveTab}</TabsTrigger>
                    <TabsTrigger value="idle">{copy.stateInactiveTab}</TabsTrigger>
                    <TabsTrigger value="disabled" disabled>
                      {copy.stateDisabledTab}
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="active">{copy.stateActiveContent}</TabsContent>
                  <TabsContent value="idle">{copy.stateInactiveContent}</TabsContent>
                  <TabsContent value="disabled">{copy.stateDisabledContent}</TabsContent>
                </Tabs>
              ),
            },
            {
              label: copy.stateManualLabel,
              children: (
                <Tabs defaultValue="a">
                  <TabsList aria-label={copy.stateManualListLabel} activateOnFocus={false}>
                    <TabsTrigger value="a">A</TabsTrigger>
                    <TabsTrigger value="b">B</TabsTrigger>
                  </TabsList>
                  <TabsContent value="a">{copy.stateManualContentA}</TabsContent>
                  <TabsContent value="b">{copy.stateManualContentB}</TabsContent>
                </Tabs>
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
              name: "Tabs · defaultValue / value",
              type: "string | number | null",
              description: copy.propsValueDesc,
            },
            {
              name: "Tabs · onValueChange",
              type: "(value, details) => void",
              description: copy.propsOnValueDesc,
            },
            {
              name: "Tabs · orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: copy.propsOrientationDesc,
            },
            {
              name: "TabsList · activateOnFocus",
              type: "boolean",
              default: "true",
              description: copy.propsActivateOnFocusDesc,
            },
            {
              name: "TabsList · loopFocus",
              type: "boolean",
              default: "true",
              description: copy.propsLoopFocusDesc,
            },
            {
              name: "TabsTrigger · value",
              type: "string | number",
              description: copy.propsTriggerValueDesc,
            },
            {
              name: "TabsTrigger · disabled",
              type: "boolean",
              default: "false",
              description: copy.propsTriggerDisabledDesc,
            },
            {
              name: "TabsContent · value",
              type: "string | number",
              description: copy.propsContentValueDesc,
            },
            {
              name: "TabsContent · keepMounted",
              type: "boolean",
              default: "false",
              description: copy.propsKeepMountedDesc,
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
