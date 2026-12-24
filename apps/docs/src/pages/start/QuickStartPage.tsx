import { ArrowRight } from "@visible-ui/icons";
import { CodeBlock, PageHeader, Section } from "../../components/PageBlocks";
import { quickStartCopy } from "../../content/start/quick-start";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { componentNavItems } from "../../nav";
import { routePath } from "../../routes";
import { tokenValue } from "../../tokens";

type QuickStartCopy = (typeof quickStartCopy)["en"];

function ModeCard({ mode, copy }: { mode: "light" | "dark"; copy: QuickStartCopy }) {
  const label = mode === "light" ? copy.modeLightLabel : copy.modeDarkLabel;
  const canvas = tokenValue(`color.semantic.${mode}.bg.canvas`);
  const accent = tokenValue(`color.semantic.${mode}.accent.default`);
  return (
    <div className="docs-mode-card" data-mode={mode}>
      <div className="docs-mode-card__head">
        <span className="docs-mode-card__name">{label}</span>
        <span className="docs-mode-card__meta">{copy.modeMetrics(canvas, accent)}</span>
      </div>
      <div className="docs-mode-card__surface">
        <span className="docs-mode-card__serif">{copy.modeHeadingSample}</span>
        <span className="docs-mode-card__sans">{copy.modeBodySample}</span>
        <div className="docs-mode-card__row">
          <span className="docs-mode-card__pill">{copy.modeActionSample}</span>
          <span className="docs-mode-card__chip">{copy.modeSelectedSample}</span>
        </div>
      </div>
    </div>
  );
}

export function QuickStartPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, quickStartCopy);
  const packages = copy.packages(componentNavItems.length);

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.requirementsTitle}
        description={copy.requirementsDescription}
      >
        <div className="docs-card-grid docs-card-grid--two">
          {copy.requirements.map((item) => (
            <div className="docs-info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title={copy.installTitle}
        description={copy.installDescription}
      >
        <CodeBlock code={copy.installCode} filename={copy.installFilename} />
        <p className="docs-caption">{copy.installCaption}</p>
      </Section>

      <Section
        title={copy.stylesTitle}
        description={copy.stylesDescription}
      >
        <CodeBlock code={copy.cssCode} filename="src/main.tsx" />
      </Section>

      <Section
        title={copy.firstComponentTitle}
        description={copy.firstComponentDescription}
      >
        <CodeBlock code={copy.usageCode} filename="src/Settings.tsx" />
      </Section>

      <Section
        title={copy.modesTitle}
        description={copy.modesDescription}
      >
        <div className="docs-mode-grid">
          <ModeCard mode="light" copy={copy} />
          <ModeCard mode="dark" copy={copy} />
        </div>
      </Section>

      <Section
        title={copy.importsTitle}
        description={copy.importsDescription}
      >
        <CodeBlock code={copy.subpathCode} filename="src/features/settings.tsx" />
        <CodeBlock code={copy.rscCode} filename="app/page.tsx" />
      </Section>

      <Section
        title={copy.copyTitle}
        description={copy.copyDescription}
      >
        <CodeBlock code={copy.providerCode} filename="src/AppProviders.tsx" />
      </Section>

      <Section
        title={copy.nativeTitle}
        description={copy.nativeDescription}
      >
        <CodeBlock code={copy.nativeCode} filename="theme.ts" />
      </Section>

      <Section
        title={copy.packagesTitle}
        description={copy.packagesDescription}
      >
        <div className="docs-card-grid docs-card-grid--two">
          {packages.map((pkg) => (
            <div className="docs-info-card" key={pkg.name}>
              <h3>
                <code>{pkg.name}</code>
              </h3>
              <p>{pkg.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.nextTitle}>
        <div className="docs-card-grid docs-card-grid--two">
          {copy.nextLinks.map((item) => (
            <a
              className="docs-link-card"
              href={routePath(locale, item.slug)}
              key={item.slug}
            >
              <span className="docs-link-card__title">
                {item.title}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="docs-link-card__desc">{item.desc}</span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
