import { P0DocsPage } from "../../components/P0DocsPage";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { progressCopy } from "../../content/components/progress";

export function ProgressPage() {
  const copy = pickCopy(useDocsLocale(), progressCopy);
  return <P0DocsPage slug="components/progress" copy={copy} />;
}
