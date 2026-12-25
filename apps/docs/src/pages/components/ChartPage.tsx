import { SpecimenHeader } from "../../components/SpecimenHeader";
import {
  AreaMark,
  BarChart,
  CartesianGrid,
  Chart,
  ChartPlot,
  ChartTooltip,
  DonutChart,
  Legend,
  LineChart,
  LineMark,
  XAxis,
  YAxis,
} from "@visible-ui/charts/web";
import { A11y, Demo, DoDont, PageHeader, PropsTable, Section } from "../../components/PageBlocks";
import { chartCopy } from "../../content/components/chart";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
  { month: "Mar", desktop: 136, mobile: 104 },
  { month: "Apr", desktop: 176, mobile: 128 },
  { month: "May", desktop: 162, mobile: 146 },
  { month: "Jun", desktop: 198, mobile: 170 },
];

const series = [
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile" },
];

const devices = [
  { device: "Desktop", share: 52 },
  { device: "Mobile", share: 36 },
  { device: "Tablet", share: 12 },
];

const denseData = Array.from({ length: 1200 }, (_, i) => ({
  step: i,
  signal: Math.round(
    Math.sin(i / 18) * 36 + Math.sin(i / 7) * 14 + Math.cos(i / 43) * 10 + 50
  ),
}));

const denseSeries = [{ key: "signal", label: "Signal" }];

export function ChartPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, chartCopy);
  const numberLocale = locale === "zh-CN" ? "zh-CN" : "en-US";
  const kFormat = (value: number) => `${value}k`;

  return (
    <>
      <SpecimenHeader slug="components/chart" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <div className="docs-chart-grid">
          <div className="docs-chart-card">
            <h3>{copy.lineTitle}</h3>
            <p>{copy.lineDescription}</p>
            <Demo layout="column" code={copy.lineCode} label={copy.lineTitle}>
              <LineChart
                data={traffic}
                xKey="month"
                series={series}
                height={260}
                yFormat={kFormat}
                locale={numberLocale}
                ariaLabel={copy.lineTitle}
              />
            </Demo>
          </div>
          <div className="docs-chart-card">
            <h3>{copy.barTitle}</h3>
            <p>{copy.barDescription}</p>
            <Demo layout="column" code={copy.barCode} label={copy.barTitle}>
              <BarChart
                data={traffic}
                xKey="month"
                series={series}
                stacked
                height={260}
                yFormat={kFormat}
                locale={numberLocale}
                ariaLabel={copy.barTitle}
              />
            </Demo>
          </div>
        </div>

        <div className="docs-chart-grid docs-chart-grid--donut">
          <div className="docs-chart-card">
            <h3>{copy.donutTitle}</h3>
            <p>{copy.donutDescription}</p>
          </div>
          <div className="docs-chart-card">
            <Demo layout="column" code={copy.donutCode} label={copy.donutTitle}>
              <DonutChart
                data={devices}
                labelKey="device"
                valueKey="share"
                width={280}
                height={250}
                centerLabel={locale === "zh-CN" ? "占比" : "Share"}
                locale={numberLocale}
                ariaLabel={copy.donutTitle}
              />
            </Demo>
          </div>
        </div>

        <div className="docs-chart-card">
          <h3>{copy.advancedTitle}</h3>
          <p>{copy.advancedDescription}</p>
          <Demo layout="column" code={copy.advancedCode} label={copy.advancedTitle}>
            <Chart
              data={traffic}
              xKey="month"
              series={series}
              includeZero
              height={240}
              yFormat={kFormat}
              locale={numberLocale}
              ariaLabel={copy.advancedTitle}
            >
              <ChartPlot>
                <CartesianGrid />
                <XAxis />
                <YAxis />
                <AreaMark seriesKey="desktop" />
                <LineMark seriesKey="mobile" />
              </ChartPlot>
              <Legend />
              <ChartTooltip />
            </Chart>
          </Demo>
        </div>

        <div className="docs-chart-card">
          <h3>{copy.denseTitle}</h3>
          <p>{copy.denseDescription}</p>
          <Demo layout="column" label={copy.denseTitle}>
            <LineChart
              data={denseData}
              xKey="step"
              series={denseSeries}
              height={200}
              locale={numberLocale}
              yFormat={(value) => String(Math.round(value))}
              ariaLabel={copy.denseTitle}
            />
          </Demo>
        </div>
      </Section>

      <Section title={copy.apiTitle} description={copy.apiDescription}>
        <div className="docs-card-grid docs-card-grid--two">
          <div className="docs-info-card">
            <h3>{copy.basicApiTitle}</h3>
            <p>{copy.basicApi}</p>
          </div>
          <div className="docs-info-card">
            <h3>{copy.advancedApiTitle}</h3>
            <p>{copy.advancedApi}</p>
          </div>
        </div>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <ul className="docs-list">
          {copy.statesItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable caption={copy.propsCaption} rows={copy.props} />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.keys} />
      </Section>

      <Section title={copy.perfTitle}>
        <ul className="docs-list">
          {copy.perfItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
