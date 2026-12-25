import { SpecimenHeader } from "../../components/SpecimenHeader";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { accordionCopy } from "../../content/components/accordion";

export function AccordionPage() {
  const copy = pickCopy(useDocsLocale(), accordionCopy);

  return (
    <>
      <SpecimenHeader slug="components/accordion" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code}>
          <Accordion defaultValue={["tokens"]}>
            {copy.demoItems.map((item) => (
              <AccordionItem key={item.value} value={item.value} disabled={item.disabled}>
                <AccordionHeader>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>{item.answer}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: <span className="docs-state__text">{copy.stateDefaultText}</span>,
            },
            {
              label: copy.stateOpenLabel,
              children: <span className="docs-state__text">{copy.stateOpenText}</span>,
            },
            {
              label: copy.stateMultipleLabel,
              children: <span className="docs-state__text">{copy.stateMultipleText}</span>,
            },
            {
              label: copy.stateDisabledLabel,
              children: <span className="docs-state__text">{copy.stateDisabledText}</span>,
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "Accordion · multiple",
              type: "boolean",
              default: "false",
              description: copy.propsMultipleDesc,
            },
            {
              name: "Accordion · defaultValue / value / onValueChange",
              type: "string[]",
              description: copy.propsValueDesc,
            },
            {
              name: copy.propsRootKey,
              type: copy.propsRootType,
              default: copy.propsRootDefault,
              description: copy.propsRootDesc,
            },
            {
              name: "AccordionItem · value / disabled",
              type: "string | number / boolean",
              description: copy.propsItemDesc,
            },
            {
              name: "AccordionHeader · render",
              type: "ReactElement",
              description: copy.propsHeaderDesc,
            },
            {
              name: "AccordionTrigger · icon",
              type: "ReactNode",
              description: copy.propsTriggerDesc,
            },
            {
              name: "AccordionPanel · keepMounted",
              type: "boolean",
              default: "false",
              description: copy.propsPanelDesc,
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
