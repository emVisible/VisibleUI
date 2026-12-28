import { CodeBlock, PageHeader, PropsTable, Section } from "../components/PageBlocks";
import { catalogCaptions } from "../content/catalog-captions";
import { MobileSpecimen } from "../components/MobileSpecimen";
import { SpecimenPlate } from "../components/SpecimenPlate";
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

  const hasSpecimen = slug.startsWith("components/");
  const specimenCaption = catalogCaptions[slug]?.[locale] ?? copy.lead;

  return (
    <div className="docs-mobile-doc" data-mobile-doc={slug}>
      <div className="docs-plate-block">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
        <p className="docs-caption">
          {locale === "zh-CN"
            ? "Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。"
            : "Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending."}
        </p>
        {hasSpecimen ? (
          <SpecimenPlate
            slug={slug}
            caption={specimenCaption}
            meta="REACT NATIVE · PREVIEW"
            variant="mobile"
            name={copy.title}
          >
            <MobileSpecimen slug={slug} />
          </SpecimenPlate>
        ) : null}
      </div>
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
