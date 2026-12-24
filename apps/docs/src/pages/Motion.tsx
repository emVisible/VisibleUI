import { DoDont, PageHeader, Section } from "../components/PageBlocks";
import { motionCopy } from "../content/foundations/motion";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { tokenValue } from "../tokens";

function curvePath(value: string): string {
  const nums = (value.match(/-?\d*\.?\d+/g) ?? [0, 0, 1, 1]).map(Number);
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = nums;
  const X = (x: number) => 4 + x * 92;
  const Y = (y: number) => 96 - y * 92;
  return `M ${X(0)} ${Y(0)} C ${X(x1)} ${Y(y1)}, ${X(x2)} ${Y(y2)}, ${X(1)} ${Y(1)}`;
}

export function MotionPage() {
  const copy = pickCopy(useDocsLocale(), motionCopy);

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.durationsTitle}
        description={copy.durationsDescription}
      >
        <div className="docs-duration-list">
          {copy.durations.map((item) => {
            const ms = Number.parseFloat(tokenValue(`motion.duration.${item.key}`));
            return (
              <div className="docs-duration" key={item.key}>
                <div className="docs-duration__head">
                  <code>motion.duration.{item.key}</code>
                  <span className="docs-duration__value">{tokenValue(`motion.duration.${item.key}`)}</span>
                </div>
                <div className="docs-duration__track" aria-hidden="true">
                  <span
                    className="docs-duration__bar"
                    style={{ width: `${Math.max(2, (ms / 320) * 100)}%` }}
                  />
                </div>
                <p>{item.usage}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        title={copy.easingsTitle}
        description={copy.easingsDescription}
      >
        <div className="docs-ease-grid">
          {copy.easings.map((item) => {
            const value = tokenValue(`motion.ease.${item.key}`);
            return (
              <div className="docs-ease" key={item.key}>
                <div className="docs-ease__head">
                  <code>motion.ease.{item.key}</code>
                  <span className="docs-ease__value">{value}</span>
                </div>
                <svg
                  className="docs-ease__curve"
                  viewBox="0 0 100 100"
                  role="img"
                  aria-label={copy.easeCurveAriaLabel(item.key)}
                >
                  <line x1="4" y1="96" x2="96" y2="96" className="docs-ease__axis" />
                  <line x1="4" y1="4" x2="4" y2="96" className="docs-ease__axis" />
                  <line x1="4" y1="96" x2="96" y2="4" className="docs-ease__diag" />
                  <path d={curvePath(value)} className="docs-ease__path" />
                </svg>
                <p>{item.usage}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        title={copy.demoTitle}
        description={copy.demoDescription}
      >
        <div className="docs-motion-demos">
          {(["fast", "base", "slow"] as const).map((duration) => (
            <button
              type="button"
              className="docs-motion-demo"
              key={duration}
              style={{ transitionDuration: `var(--vis-motion-duration-${duration})` }}
            >
              <span className="docs-motion-demo__name">motion.duration.{duration}</span>
              <span className="docs-motion-demo__value">{tokenValue(`motion.duration.${duration}`)}</span>
            </button>
          ))}
        </div>
        <p className="docs-caption">{copy.reducedMotionBefore}<code>prefers-reduced-motion: reduce</code>{copy.reducedMotionAfter}</p>
      </Section>

      <Section title={copy.rulesTitle}>
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
