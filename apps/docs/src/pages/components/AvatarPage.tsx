import { P0DocsPage } from "../../components/P0DocsPage";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { avatarCopy } from "../../content/components/avatar";

export function AvatarPage() {
  const copy = pickCopy(useDocsLocale(), avatarCopy);
  return <P0DocsPage slug="components/avatar" copy={copy} />;
}
