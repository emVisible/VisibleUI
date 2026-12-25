import { P0DocsPage } from "../../components/P0DocsPage";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { emptyStateCopy } from "../../content/components/empty-state";

export function EmptyStatePage() {
  const copy = pickCopy(useDocsLocale(), emptyStateCopy);
  return <P0DocsPage slug="components/empty-state" copy={copy} />;
}
