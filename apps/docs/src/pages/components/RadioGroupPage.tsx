import { P0DocsPage } from "../../components/P0DocsPage";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { radioGroupCopy } from "../../content/components/radio-group";

export function RadioGroupPage() {
  const copy = pickCopy(useDocsLocale(), radioGroupCopy);
  return <P0DocsPage slug="components/radio-group" copy={copy} />;
}
