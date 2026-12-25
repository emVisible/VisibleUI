import type { ReactNode } from "react";
import { catalogCaptions } from "../content/catalog-captions";
import { useDocsLocale } from "../i18n/DocsI18n";
import { CatalogSpecimen } from "./CatalogSpecimen";
import { PageHeader } from "./PageBlocks";
import { SpecimenPlate } from "./SpecimenPlate";

/** PageHeader + SpecimenPlate for components that use the shared catalog specimen. */
export function SpecimenHeader({
  slug,
  eyebrow,
  title,
  lead,
}: {
  slug: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  const locale = useDocsLocale();
  const caption = catalogCaptions[slug]?.[locale] ?? slug;
  return (
    <div className="docs-plate-block">
      <PageHeader eyebrow={eyebrow} title={title} lead={lead} />
      <SpecimenPlate slug={slug} caption={caption}>
        <CatalogSpecimen slug={slug} />
      </SpecimenPlate>
    </div>
  );
}
