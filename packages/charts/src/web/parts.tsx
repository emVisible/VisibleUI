import type { ReactNode } from "react";
import type { ChartSummary } from "../core/types";
import type { LegendItem, TooltipInfo } from "../shared/labels";

export interface LegendListProps {
  items: readonly LegendItem[];
  label: string;
  className?: string;
}

/** Square-swatch legend shared by presets and the advanced `Legend` component. */
export function LegendList({ items, label, className }: LegendListProps) {
  if (items.length === 0) return null;
  return (
    <ul
      className={className ? `vis-chart__legend ${className}` : "vis-chart__legend"}
      aria-label={label}
    >
      {items.map((item) => (
        <li key={item.key} className="vis-chart__legend-item">
          <span
            className="vis-chart__swatch"
            style={{ backgroundColor: item.color }}
            aria-hidden="true"
          />
          <span className="vis-chart__legend-label">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export interface TooltipPanelProps {
  info: TooltipInfo;
  left: number;
  top: number;
  placement: "left" | "right" | "center";
}

/** Visually positioned tooltip; announcements go through the live region. */
export function TooltipPanel({ info, left, top, placement }: TooltipPanelProps) {
  return (
    <div
      className="vis-chart__tooltip"
      data-placement={placement}
      style={{ left, top }}
      aria-hidden="true"
    >
      <p className="vis-chart__tooltip-label">{info.label}</p>
      <ul className="vis-chart__tooltip-rows">
        {info.rows.map((row) => (
          <li key={row.key} className="vis-chart__tooltip-row">
            <span
              className="vis-chart__swatch"
              style={{ backgroundColor: row.color }}
              aria-hidden="true"
            />
            <span className="vis-chart__tooltip-name">{row.label}</span>
            <span className="vis-chart__tooltip-value">{row.formatted}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface SrDataProps {
  summary: ChartSummary;
  description?: string;
  caption: string;
}

/** Visually hidden description + data table (source of truth for screen readers). */
export function SrData({ summary, description, caption }: SrDataProps) {
  return (
    <div className="vis-chart__sr">
      <p>{description ?? summary.description}</p>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {summary.columns.map((column, index) => (
              <th key={`${column}-${index}`} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {summary.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex}>{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface ChartStateViewProps {
  state: "loading" | "error" | "empty";
  message: ReactNode;
}

export function ChartStateView({ state, message }: ChartStateViewProps) {
  return (
    <div
      className="vis-chart__state"
      data-state={state}
      role={state === "error" ? "alert" : "status"}
    >
      {message}
    </div>
  );
}

export function LiveRegion({ text }: { text: string }) {
  return (
    <div className="vis-chart__sr" aria-live="polite" aria-atomic="true">
      {text}
    </div>
  );
}
