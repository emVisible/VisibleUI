import type { ReactNode } from "react";
import { localizedAllNavItems } from "../i18n/nav";
import { useDocsLocale } from "../i18n/DocsI18n";

/**
 * Docs-only specimen plate: a numbered, framed live proof placed directly
 * under the component masthead. The visual stage is decorative (hidden from
 * assistive tech and inert); the caption carries the description.
 */
export function SpecimenPlate({
  slug,
  caption,
  children,
  meta = "WEB · REACT 19",
}: {
  slug: string;
  caption: ReactNode;
  children: ReactNode;
  meta?: string;
}) {
  const locale = useDocsLocale();
  const componentItems = localizedAllNavItems(locale).filter((item) =>
    item.slug.startsWith("components/")
  );
  const index = componentItems.findIndex((item) => item.slug === slug);
  const item = index >= 0 ? componentItems[index] : undefined;
  const plate = String((index >= 0 ? index : 0) + 1).padStart(2, "0");
  const label = locale === "zh-CN" ? `${item?.label ?? slug} 样张` : `${item?.label ?? slug} specimen`;

  return (
    <figure className="docs-specimen" data-specimen={slug} aria-label={label}>
      <div className="docs-specimen__meta">
        <span className="docs-specimen__id">
          <span className="docs-specimen__no">PLATE {plate}</span>
          <span className="docs-specimen__name">{item?.label ?? slug}</span>
        </span>
        <span className="docs-specimen__meta-right">{meta}</span>
      </div>
      <div className="docs-specimen__stage" aria-hidden="true" inert>
        <span className="docs-specimen__mark docs-specimen__mark--tl" />
        <span className="docs-specimen__mark docs-specimen__mark--tr" />
        <span className="docs-specimen__mark docs-specimen__mark--bl" />
        <span className="docs-specimen__mark docs-specimen__mark--br" />
        <div className="docs-specimen__canvas">{children}</div>
      </div>
      <figcaption className="docs-specimen__caption">
        <span>{caption}</span>
        <span className="docs-specimen__hash">
          #{slug.replace(/^components\//, "")}
        </span>
      </figcaption>
    </figure>
  );
}
