import { CodeBlock, PageHeader, PropsTable, Section } from "../components/PageBlocks";
import { mobileDocCopy, mobileStatusText } from "./content";
import { useDocsLocale } from "../i18n/DocsI18n";

/**
 * Right-hand content for the Mobile platform tab. The sidebar and route stay
 * identical to the Web page; only this body swaps to the React Native guide.
 */
export function MobileDocs({ slug }: { slug: string }) {
  const locale = useDocsLocale();
  const copy = mobileDocCopy[locale][slug] ?? mobileDocCopy[locale]["start/quick-start"];
  const status = mobileStatusText[locale];

  return (
    <div className="docs-mobile-doc" data-mobile-doc={slug}>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      {copy.sections.map((section) => (
        <Section key={section.title} title={section.title} description={section.description}>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.items ? (
            <ul className="docs-list">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {section.code ? <CodeBlock code={section.code} filename={section.filename} /> : null}
          {section.props ? (
            <PropsTable caption={section.propsCaption} rows={section.props} />
          ) : null}
        </Section>
      ))}
      <Section title={status.title}>
        <p>{status.body}</p>
      </Section>
    </div>
  );
}
