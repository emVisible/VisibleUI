import type { ReactNode } from "react";
import { CircleCheck, CircleX } from "@visible-ui/icons";
import { Kbd } from "@visible-ui/react";

export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <header className="docs-page-header">
      <p className="docs-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lead ? <p className="docs-lead">{lead}</p> : null}
    </header>
  );
}

export function Section({
  title,
  description,
  children,
  id,
}: {
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="docs-section" id={id}>
      {title ? <h2>{title}</h2> : null}
      {description ? <p>{description}</p> : null}
      {children}
    </section>
  );
}

export function Demo({
  code,
  children,
  controls,
  layout = "row",
  label,
}: {
  code?: string;
  children: ReactNode;
  controls?: ReactNode;
  layout?: "row" | "column" | "start";
  label?: string;
}) {
  return (
    <div className="docs-demo">
      {controls ? <div className="docs-demo__controls">{controls}</div> : null}
      <div
        className="docs-demo__preview"
        data-layout={layout}
        role={label ? "group" : undefined}
        aria-label={label}
      >
        {children}
      </div>
      {code ? (
        <div className="docs-demo__code">
          <pre>
            <code>{code}</code>
          </pre>
        </div>
      ) : null}
    </div>
  );
}

export function CodeBlock({ code, filename }: { code: string; filename?: string }) {
  return (
    <div className="docs-code-block">
      {filename ? <div className="docs-code-block__file">{filename}</div> : null}
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Control({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="docs-control">
      <span className="docs-control__label">{label}</span>
      {children}
    </div>
  );
}

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: ReactNode;
}

export function PropsTable({ rows, caption }: { rows: PropRow[]; caption?: string }) {
  return (
    <div
      className="docs-table-wrap"
      tabIndex={0}
      role="region"
      aria-label={caption ? `${caption} 表格` : "参数表"}
    >
      <table className="docs-table">
        {caption ? <caption className="docs-visually-hidden">{caption}</caption> : null}
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">类型</th>
            <th scope="col">默认</th>
            <th scope="col">说明</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td className="docs-table__type">{row.type}</td>
              <td className="docs-table__default">{row.default ?? "—"}</td>
              <td>{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface KeyRow {
  keys: string[];
  action: string;
}

export function A11y({
  items,
  keys,
  title = "无障碍",
}: {
  items: ReactNode[];
  keys?: KeyRow[];
  title?: string;
}) {
  return (
    <div className="docs-a11y" data-has-keys={keys && keys.length ? "" : undefined}>
      <div className="docs-a11y__card">
        <h3>{title}</h3>
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      {keys && keys.length > 0 ? (
        <div className="docs-a11y__card">
          <h3>键盘</h3>
          <dl className="docs-keys">
            {keys.map((row, index) => (
              <div className="docs-keys__row" key={index}>
                <dt>
                  {row.keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </dt>
                <dd>{row.action}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </div>
  );
}

export function DoDont({ dos, donts }: { dos: ReactNode[]; donts: ReactNode[] }) {
  return (
    <div className="docs-dodont">
      <div className="docs-dodont__col" data-kind="do">
        <h3>
          <CircleCheck size={15} aria-hidden="true" /> 推荐
        </h3>
        <ul>
          {dos.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="docs-dodont__col" data-kind="dont">
        <h3>
          <CircleX size={15} aria-hidden="true" /> 避免
        </h3>
        <ul>
          {donts.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function StateGrid({
  items,
}: {
  items: { label: string; children: ReactNode }[];
}) {
  return (
    <div className="docs-states">
      {items.map((item) => (
        <div className="docs-state" key={item.label}>
          <span className="docs-state__label">{item.label}</span>
          {item.children}
        </div>
      ))}
    </div>
  );
}
