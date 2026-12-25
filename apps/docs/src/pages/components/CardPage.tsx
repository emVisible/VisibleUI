import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { ArrowRight } from "@visible-ui/icons";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Select,
} from "@visible-ui/react";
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
import { cardCopy } from "../../content/components/card";

export function CardPage() {
  const copy = pickCopy(useDocsLocale(), cardCopy);
  const [padding, setPadding] = useState<"none" | "sm" | "md" | "lg">("md");

  return (
    <>
      <SpecimenHeader slug="components/card"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label={copy.paddingLabel}>
              <Select
                aria-label={copy.paddingLabel}
                size="sm"
                options={[
                  { value: "none", label: copy.paddingOptions.none },
                  { value: "sm", label: copy.paddingOptions.sm },
                  { value: "md", label: copy.paddingOptions.md },
                  { value: "lg", label: copy.paddingOptions.lg },
                ]}
                value={padding}
                onValueChange={(value) =>
                  setPadding((value ?? "md") as "none" | "sm" | "md" | "lg")
                }
              />
            </Control>
          }
        >
          <Card padding={padding} className="docs-card-demo">
            <CardHeader>
              <CardTitle as="h2">{copy.demoTitleText}</CardTitle>
              <CardDescription>{copy.demoDescriptionText}</CardDescription>
            </CardHeader>
            <CardContent>
              {copy.demoContentBefore}<code>visible.tokens.json</code>{copy.demoContentMiddle}<code>pnpm build:tokens</code>{copy.demoContentAfter}
            </CardContent>
            <CardFooter>
              <Button variant="ghost" size="sm">
                {copy.demoViewDiff}
              </Button>
              <Button variant="secondary" size="sm" iconEnd={<ArrowRight size={14} />}>
                {copy.demoOpenDocs}
              </Button>
            </CardFooter>
          </Card>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: (
                <Card padding="sm">
                  <CardHeader>
                    <CardTitle>{copy.stateDefaultTitle}</CardTitle>
                    <CardDescription>{copy.stateDefaultDescription}</CardDescription>
                  </CardHeader>
                  <CardContent>{copy.stateDefaultBody}</CardContent>
                </Card>
              ),
            },
            {
              label: copy.stateCompactLabel,
              children: (
                <Card padding="sm">
                  <CardHeader>
                    <CardTitle>{copy.stateCompactTitle}</CardTitle>
                    <CardDescription>{copy.stateCompactDescription}</CardDescription>
                  </CardHeader>
                </Card>
              ),
            },
            {
              label: copy.stateContentOnlyLabel,
              children: (
                <Card padding="md">
                  <CardContent>{copy.stateContentOnlyText}</CardContent>
                </Card>
              ),
            },
            {
              label: copy.stateFieldsLabel,
              children: (
                <Card padding="sm">
                  <CardContent>
                    <p className="docs-card-copy">{copy.stateFieldsText}</p>
                  </CardContent>
                  <CardFooter>
                    <Button size="sm">{copy.save}</Button>
                  </CardFooter>
                </Card>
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
              name: "Card · padding",
              type: '"none" | "sm" | "md" | "lg"',
              default: '"md"',
              description: copy.propsPaddingDesc,
            },
            {
              name: "CardTitle · as",
              type: '"h2" | "h3" | "h4" | "div"',
              default: '"h3"',
              description: copy.propsTitleAsDesc,
            },
            {
              name: "CardHeader / CardContent / CardFooter",
              type: "HTMLAttributes<HTMLDivElement>",
              description: copy.propsContainersDesc,
            },
            {
              name: "CardDescription",
              type: "HTMLAttributes<HTMLParagraphElement>",
              description: copy.propsDescriptionDesc,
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
        <A11y
          items={copy.a11yItems}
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
