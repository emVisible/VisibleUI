import { SpecimenHeader } from "../../components/SpecimenHeader";
import { CodeBlock } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { codeBlockCopy } from "../../content/components/code-block";

export function CodeBlockPage() {
  const copy = pickCopy(useDocsLocale(), codeBlockCopy);

  return (
    <>
      <SpecimenHeader slug="components/code-block"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code}>
          <CodeBlock code={copy.tsxSample} filename="src/Settings.tsx" />
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateTsxLabel,
              children: <CodeBlock code={copy.tsxSample} filename="src/Settings.tsx" />,
            },
            {
              label: copy.stateCssLabel,
              children: <CodeBlock code={copy.cssSample} filename="visible-ui.css" language="css" />,
            },
            {
              label: copy.stateShellLabel,
              children: (
                <CodeBlock code={copy.bashSample} filename={copy.stateShellFilename} language="bash" />
              ),
            },
            {
              label: copy.stateNoCopyLabel,
              children: (
                <CodeBlock code={copy.jsonSample} filename="tokens.json" language="json" showCopy={false} />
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
              name: "code",
              type: "string",
              description: copy.propsCodeDesc,
            },
            {
              name: "language",
              type: '"auto" | "tsx" | "ts" | "css" | "bash" | "json" | "html" | "text"',
              default: '"auto"',
              description: copy.propsLanguageDesc,
            },
            {
              name: "filename",
              type: "ReactNode",
              description: copy.propsFilenameDesc,
            },
            {
              name: "showCopy",
              type: "boolean",
              default: "true",
              description: copy.propsShowCopyDesc,
            },
            {
              name: "copyLabel / copiedLabel / copyFailedLabel",
              type: "string",
              description: copy.propsCopyLabelsDesc,
            },
            {
              name: "copyResetDelay",
              type: "number",
              default: "1600",
              description: copy.propsCopyResetDelayDesc,
            },
            {
              name: "onCopy",
              type: "(code: string) => void",
              description: copy.propsOnCopyDesc,
            },
            {
              name: "className / …rest",
              type: "HTMLAttributes<HTMLElement>",
              description: copy.propsRestDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
