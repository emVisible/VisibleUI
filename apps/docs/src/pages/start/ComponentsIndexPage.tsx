import { useEffect, useState } from "react";
import { ArrowRight } from "@visible-ui/icons";
import { PageHeader, Section } from "../../components/PageBlocks";
import { componentsIndexCopy } from "../../content/start/components";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { CatalogSpecimen } from "../../components/CatalogSpecimen";
import { localizedNavGroups } from "../../i18n/nav";
import { routePath } from "../../routes";

export function ComponentsIndexPage() {
  const locale = useDocsLocale();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const copy = pickCopy(locale, componentsIndexCopy);
  const groups = localizedNavGroups(locale)
    .filter((group) => group.items.some((item) => item.slug.startsWith("components/")))
    .map((group) => ({
      title: group.title.replace(/^[^·]+·\s*/, ""),
      items: group.items.filter((item) => item.slug.startsWith("components/")),
    }));
  const componentCount = groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead(componentCount)}
      />

      {groups.map((group) => (
        <Section
          key={group.title}
          title={group.title}
          description={copy.groupCount(group.items.length)}
        >
          <div className="docs-card-grid docs-card-grid--two">
            {group.items.map((item) => (
              <a
                className="docs-link-card docs-link-card--specimen"
                href={routePath(locale, item.slug)}
                key={item.slug}
              >
                <span className="docs-link-card__preview" aria-hidden="true" inert>
                  {mounted ? <CatalogSpecimen slug={item.slug} /> : null}
                </span>
                <span className="docs-link-card__title">
                  {item.label}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="docs-link-card__desc">{item.summary}</span>
              </a>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}
