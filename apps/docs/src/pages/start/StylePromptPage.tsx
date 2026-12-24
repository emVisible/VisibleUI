import { useMemo } from "react";
import { ArrowRight } from "@visible-ui/icons";
import { CodeBlock, ScrollArea, Tabs, TabsContent, TabsList, TabsTrigger } from "@visible-ui/react";
import { PageHeader, Section } from "../../components/PageBlocks";
import { stylePromptCopy } from "../../content/start/style-prompt";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { componentNavItems } from "../../nav";
import { routePath } from "../../routes";
import { buildStylePromptFacts } from "../../stylePromptFacts";
import { tokenManifest } from "../../tokens";

export function StylePromptPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, stylePromptCopy);
  const facts = useMemo(
    () => buildStylePromptFacts(tokenManifest, componentNavItems),
    []
  );
  const fullPrompt = useMemo(() => copy.fullPrompt(facts), [copy, facts]);
  const compactPrompt = useMemo(() => copy.compactPrompt(), [copy]);

  return (
    <>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.howTitle}>
        <div className="docs-prompt-steps">
          {copy.howSteps.map((step, index) => (
            <div className="docs-prompt-step" key={step.title}>
              <span className="docs-prompt-step__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Tabs className="docs-prompt-tabs" defaultValue="full">
          <TabsList aria-label={copy.promptTabsLabel}>
            <TabsTrigger value="full">{copy.fullTab}</TabsTrigger>
            <TabsTrigger value="compact">{copy.compactTab}</TabsTrigger>
          </TabsList>
          <TabsContent value="full" keepMounted>
            <div className="docs-prompt-panel">
              <h2>{copy.fullTitle}</h2>
              <p>{copy.fullDescription}</p>
              <ScrollArea
                className="docs-prompt-scroll"
                tabIndex={0}
                aria-label={copy.fullTitle}
              >
                <CodeBlock
                  className="docs-code-block docs-prompt"
                  language="text"
                  filename={copy.fullFilename}
                  code={fullPrompt}
                />
              </ScrollArea>
            </div>
          </TabsContent>
          <TabsContent value="compact" keepMounted>
            <div className="docs-prompt-panel">
              <h2>{copy.compactTitle}</h2>
              <p>{copy.compactDescription}</p>
              <ScrollArea
                className="docs-prompt-scroll"
                tabIndex={0}
                aria-label={copy.compactTitle}
              >
                <CodeBlock
                  className="docs-code-block docs-prompt"
                  language="text"
                  filename={copy.compactFilename}
                  code={compactPrompt}
                />
              </ScrollArea>
            </div>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title={copy.coverageTitle} description={copy.coverageDescription}>
        <div className="docs-card-grid">
          {copy.coverage.map((item) => (
            <div className="docs-info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.boundaryTitle}>
        <p>{copy.boundaryText}</p>
      </Section>

      <Section title={copy.relatedTitle}>
        <div className="docs-card-grid docs-card-grid--three">
          {copy.related.map((item) => (
            <a
              className="docs-link-card"
              href={routePath(locale, item.slug)}
              key={item.slug}
            >
              <span className="docs-link-card__title">
                {item.title}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="docs-link-card__desc">{item.desc}</span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
