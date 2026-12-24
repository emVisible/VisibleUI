import type { CSSProperties } from "react";
import { ArrowRight, ExternalLink } from "@visible-ui/icons";
import { Badge } from "@visible-ui/react";
import { HeroField } from "../../components/HeroField";
import { Section } from "../../components/PageBlocks";
import { overviewCopy } from "../../content/overview";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { componentNavItems } from "../../nav";
import { routePath } from "../../routes";
import { tokenManifest } from "../../tokens";

const HERO_BANDS = [0, 1, 2, 3];

export function IntroductionPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, overviewCopy);
  const stats = copy.stats(tokenManifest.length, componentNavItems.length);
  const nextSteps = copy.nextSteps(componentNavItems.length);

  return (
    <>
      <div className="docs-hero">
        <HeroField pauseLabel={copy.motionPause} playLabel={copy.motionPlay} />
        <div className="docs-hero__brandline">
          <div>
            <p className="docs-eyebrow">{copy.heroEyebrow}</p>
            <h1>
              <span className="docs-hero__word">
                {HERO_BANDS.map((band) => (
                  <span
                    className="docs-hero__band"
                    aria-hidden={band === 0 ? undefined : "true"}
                    data-text={band === 0 ? undefined : copy.heroTitle}
                    style={
                      {
                        "--band-index": band,
                        "--band-dir": band % 2 === 0 ? 1 : -1,
                      } as CSSProperties
                    }
                    key={band}
                  >
                    {band === 0 ? copy.heroTitle : null}
                  </span>
                ))}
              </span>
            </h1>
          </div>
        </div>
        <p className="docs-hero__lead">{copy.heroLead}</p>
        <div className="docs-hero__meta">
          <Badge tone="accent" dot>
            {copy.badgeTheme}
          </Badge>
          <Badge tone="neutral">{copy.badgeMode}</Badge>
          <Badge tone="neutral">{copy.badgeReact}</Badge>
          <Badge tone="neutral">{copy.badgePrimitives}</Badge>
          <Badge tone="neutral">{copy.badgeDtcg}</Badge>
        </div>
        <div className="docs-hero__actions">
          <a
            className="vis-button"
            data-variant="primary"
            data-size="md"
            href={routePath(locale, "start/quick-start")}
          >
            <span className="vis-button__label">{copy.quickStartAction}</span>
            <span className="vis-button__icon" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </a>
          <a
            className="vis-button"
            data-variant="secondary"
            data-size="md"
            href={routePath(locale, "start/components")}
          >
            <span className="vis-button__label">{copy.browseComponentsAction}</span>
          </a>
        </div>
      </div>

      <div className="docs-stats">
        {stats.map((stat) => (
          <div className="docs-stat" key={stat.label}>
            <span className="docs-stat__value">{stat.value}</span>
            <span className="docs-stat__label">{stat.label}</span>
          </div>
        ))}
      </div>

      <Section title={copy.principlesTitle}>
        <div className="docs-card-grid docs-card-grid--two">
          {copy.principles.map((item) => (
            <div className="docs-info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.getStartedTitle} description={copy.getStartedDescription}>
        <div className="docs-card-grid docs-card-grid--two">
          {nextSteps.map((step) => (
            <a
              className="docs-link-card"
              href={routePath(locale, step.slug)}
              key={step.slug}
            >
              <span className="docs-link-card__title">
                {step.title}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="docs-link-card__desc">{step.desc}</span>
            </a>
          ))}
        </div>
      </Section>

      <div className="docs-star">
        <p className="docs-star__text">
          <span className="docs-star__mark" aria-hidden="true">
            ★
          </span>
          {copy.starText}
        </p>
        <a
          className="vis-button docs-star__action"
          data-variant="secondary"
          data-size="sm"
          href="https://github.com/emVisible/VisibleUI"
          target="_blank"
          rel="noreferrer"
        >
          <span className="vis-button__label">{copy.starAction}</span>
          <span className="vis-button__icon" aria-hidden="true">
            <ExternalLink size={13} />
          </span>
        </a>
      </div>
    </>
  );
}
