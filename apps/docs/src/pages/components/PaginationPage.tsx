import { P0DocsPage } from "../../components/P0DocsPage";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { paginationCopy } from "../../content/components/pagination";

export function PaginationPage() {
  const copy = pickCopy(useDocsLocale(), paginationCopy);
  return <P0DocsPage slug="components/pagination" copy={copy} />;
}
