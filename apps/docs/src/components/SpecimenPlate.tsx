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
  variant = "web",
  name,
}: {
  slug: string;
  caption: ReactNode;
  children: ReactNode;
  meta?: string;
  variant?: "web" | "mobile";
  name?: string;
}) {
  const locale = useDocsLocale();
  const componentItems = localizedAllNavItems(locale).filter((item) =>
    item.slug.startsWith("components/")
  );
  const index = componentItems.findIndex((item) => item.slug === slug);
  const item = index >= 0 ? componentItems[index] : undefined;
  const plate = String((index >= 0 ? index : 0) + 1).padStart(2, "0");
  const displayName = name ?? item?.label ?? slug;
  const label = locale === "zh-CN" ? `${displayName} 样张` : `${displayName} specimen`;

  return (
    <figure
      className={variant === "mobile" ? "docs-specimen docs-specimen--mobile" : "docs-specimen"}
      data-specimen={slug}
      data-specimen-variant={variant}
      aria-label={label}
    >
      <div className="docs-specimen__meta">
        <span className="docs-specimen__id">
          <span className="docs-specimen__no">PLATE {plate}</span>
          <span className="docs-specimen__name">{displayName}</span>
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
