import { P0DocsPage } from "../../components/P0DocsPage";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { sliderCopy } from "../../content/components/slider";

export function SliderPage() {
  const copy = pickCopy(useDocsLocale(), sliderCopy);
  return <P0DocsPage slug="components/slider" copy={copy} />;
}
