import { useEffect, useState } from "react";
import { ArrowRight } from "@visible-ui/icons";
import { componentsIndexCopy } from "../content/start/components";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { CatalogSpecimen } from "./CatalogSpecimen";
import { localizedNavGroups } from "../i18n/nav";
import { routePath } from "../routes";

/**
 * Live 38-card component contact sheet. Previews mount only on the client and
 * stay inert/aria-hidden so each card remains a single link.
 */
export function ComponentIndexSections({
  id,
  headingLevel = "h2",
}: {
  id?: string;
  headingLevel?: "h2" | "h3";
} = {}) {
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
  const Heading = headingLevel;

  return (
    <div className="docs-index" id={id}>
      {groups.map((group) => (
        <section className="docs-section docs-index__group" key={group.title}>
          <Heading>{group.title}</Heading>
          <p>{copy.groupCount(group.items.length)}</p>
          <div className="docs-card-grid docs-card-grid--two">
            {group.items.map((item) => (
              <div className="docs-link-card docs-link-card--specimen" key={item.slug}>
                <span className="docs-link-card__preview" aria-hidden="true" inert>
                  {mounted ? <CatalogSpecimen slug={item.slug} preview /> : null}
                </span>
                <a className="docs-link-card__link" href={routePath(locale, item.slug)}>
                  <span className="docs-link-card__title">
                    {item.label}
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                  <span className="docs-link-card__desc">{item.summary}</span>
                </a>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
