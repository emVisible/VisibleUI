import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../src";

function Demo() {
  return (
    <Table wrapperClassName="wrapper" data-testid="table-el">
      <TableCaption>示例数据，非真实构建结果。</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">产物</TableHead>
          <TableHead scope="col">类型</TableHead>
          <TableHead scope="col" numeric>
            大小
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>tokens.css</TableCell>
          <TableCell>CSS</TableCell>
          <TableCell numeric>4.0 kB</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>index.js</TableCell>
          <TableCell>React</TableCell>
          <TableCell numeric>26.5 kB</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>合计</TableCell>
          <TableCell numeric>30.5 kB</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

describe("Table", () => {
  it("renders semantic table structure with caption and headers", () => {
    render(<Demo />);
    const table = screen.getByRole("table", { name: "示例数据，非真实构建结果。" });
    expect(table).toHaveClass("vis-table");
    expect(within(table).getAllByRole("columnheader")).toHaveLength(3);
    expect(within(table).getAllByRole("row")).toHaveLength(4);
    expect(within(table).getByRole("columnheader", { name: "产物" })).toHaveAttribute("scope", "col");
    expect(within(table).getByText("30.5 kB")).toBeInTheDocument();
  });

  it("marks numeric header and cells and keeps default cells plain", () => {
    render(<Demo />);
    const sizeHeader = screen.getByRole("columnheader", { name: "大小" });
    const sizeCell = screen.getByRole("cell", { name: "4.0 kB" });
    expect(sizeHeader).toHaveAttribute("data-numeric", "");
    expect(sizeCell).toHaveAttribute("data-numeric", "");
    expect(screen.getByRole("cell", { name: "tokens.css" })).not.toHaveAttribute("data-numeric");
  });

  it("wraps the table, applies class names and forwards the ref", () => {
    const ref = createRef<HTMLTableElement>();
    const { container } = render(
      <Table ref={ref} className="custom-table" wrapperClassName="custom-wrap">
        <TableBody>
          <TableRow>
            <TableCell>Cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    expect(ref.current).toBe(screen.getByRole("table"));
    expect(ref.current).toHaveClass("vis-table", "custom-table");
    expect(container.querySelector(".vis-table-wrap")).toHaveClass("custom-wrap");
    expect(container.querySelector("tfoot")).toBeNull();
  });

  it("exposes a focusable, labelled scroll region when wrapperLabel is set", () => {
    render(
      <Table wrapperLabel="构建产物表格">
        <TableBody>
          <TableRow>
            <TableCell>Cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const region = screen.getByRole("region", { name: "构建产物表格" });
    expect(region).toHaveAttribute("tabindex", "0");
    expect(region).toHaveClass("vis-table-wrap");
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("keeps footer and row header semantics available", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow>
            <TableHead scope="row">Token count</TableHead>
            <TableCell>197</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell numeric>197</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    );
    expect(screen.getByRole("rowheader", { name: "Token count" })).toHaveClass("vis-table__th");
    expect(container.querySelector(".vis-table__footer")).toBeInTheDocument();
  });
});
