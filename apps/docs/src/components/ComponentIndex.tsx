import { useEffect, useState } from "react";
import { ArrowRight } from "@visible-ui/icons";
import { useDocsLocale } from "../i18n/DocsI18n";
import { CatalogSpecimen } from "./CatalogSpecimen";
import { localizedNavGroups } from "../i18n/nav";
import { routePath } from "../routes";

/**
 * Live 38-card component contact sheet. Previews mount on the client and are
 * directly interactive; the title link opens the component page.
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
          <p>{locale === "zh-CN" ? `${group.items.length} 个组件` : `${group.items.length} components`}</p>
          <div className="docs-card-grid docs-card-grid--two">
            {group.items.map((item) => (
              <div className="docs-link-card docs-link-card--specimen" key={item.slug}>
                <div className="docs-link-card__preview">
                  {mounted ? <CatalogSpecimen slug={item.slug} interactive /> : null}
                </div>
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
