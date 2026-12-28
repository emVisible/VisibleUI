import { PageHeader } from "../../components/PageBlocks";
import { ComponentIndexSections } from "../../components/ComponentIndex";
import { componentsIndexCopy } from "../../content/start/components";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { localizedNavGroups } from "../../i18n/nav";

export function ComponentsIndexPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, componentsIndexCopy);
  const componentCount = localizedNavGroups(locale)
    .flatMap((group) => group.items)
    .filter((item) => item.slug.startsWith("components/")).length;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead(componentCount)}
      />
      <ComponentIndexSections />
    </>
  );
}
