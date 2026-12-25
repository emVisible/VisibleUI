import { P0DocsPage } from "../../components/P0DocsPage";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { breadcrumbCopy } from "../../content/components/breadcrumb";

export function BreadcrumbPage() {
  const copy = pickCopy(useDocsLocale(), breadcrumbCopy);
  return <P0DocsPage slug="components/breadcrumb" copy={copy} />;
}
