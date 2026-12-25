import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DataTable } from "../src";
import type { DataTableColumn } from "../src";

interface Member {
  id: string;
  name: string;
  role: "admin" | "editor" | "viewer";
  seats: number;
}

const MEMBERS: Member[] = Array.from({ length: 7 }, (_, index) => ({
  id: `member-${index + 1}`,
  name: `Member ${String.fromCharCode(65 + index)}`,
  role: index % 3 === 0 ? "admin" : index % 3 === 1 ? "editor" : "viewer",
  seats: index + 1,
}));

const COLUMNS: DataTableColumn<Member>[] = [
  {
    id: "name",
    header: "Name",
    cell: (row) => row.name,
    value: (row) => row.name,
    sortable: true,
  },
  { id: "role", header: "Role", cell: (row) => row.role, value: (row) => row.role },
  {
    id: "seats",
    header: "Seats",
    cell: (row) => row.seats,
    value: (row) => row.seats,
    sortable: true,
    numeric: true,
  },
];

describe("DataTable", () => {
  it("renders semantic table, sorts, searches, filters and paginates", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        defaultPageSize={3}
        pageSizeOptions={[3, 5]}
        searchLabel="Search members"
        filters={[
          {
            id: "role",
            label: "Role",
            options: [
              { value: "admin", label: "Admin" },
              { value: "editor", label: "Editor" },
              { value: "viewer", label: "Viewer" },
            ],
            predicate: (row, value) => row.role === value,
          },
        ]}
      />,
    );
    const table = screen.getByRole("table", { name: "Members" });
    expect(within(table).getAllByRole("row")).toHaveLength(4); // header + 3
    expect(screen.getByText("1–3 / 7")).toBeInTheDocument();

    const nameHeader = screen.getByRole("columnheader", { name: /Name/ });
    expect(nameHeader).toHaveAttribute("aria-sort", "none");
    await user.click(within(nameHeader).getByRole("button", { name: "Name" }));
    expect(nameHeader).toHaveAttribute("aria-sort", "ascending");
    expect(within(table).getAllByRole("cell")[0]).toHaveTextContent("Member A");
    await user.click(within(nameHeader).getByRole("button", { name: "Name" }));
    expect(nameHeader).toHaveAttribute("aria-sort", "descending");
    expect(within(table).getAllByRole("cell")[0]).toHaveTextContent("Member G");

    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("4–6 / 7")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next page" })).toBeEnabled();
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("7–7 / 7")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Previous page" }));
    expect(screen.getByText("4–6 / 7")).toBeInTheDocument();

    const search = screen.getByRole("textbox", { name: "Search members" });
    await user.type(search, "Member B");
    expect(screen.getByText("1–1 / 1")).toBeInTheDocument();
    expect(within(table).getAllByRole("row")).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByText("1–3 / 7")).toBeInTheDocument();

    await user.click(screen.getByRole("combobox", { name: "Role" }));
    await user.click(await screen.findByRole("option", { name: "Admin" }));
    await waitFor(() => expect(screen.getAllByRole("row")).toHaveLength(4)); // header + 3 admins
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("admin");
  });

  it("supports row selection, select-all on the page, indeterminate and density", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        defaultPageSize={3}
        selectable
        onSelectionChange={onSelectionChange}
        selectRowLabel={(row) => `Select ${row.name}`}
        density="compact"
      />,
    );
    const wrapper = document.querySelector(".vis-data-table");
    expect(wrapper).toHaveAttribute("data-density", "compact");
    const rowCheckbox = screen.getByRole("checkbox", { name: "Select Member A" });
    await user.click(rowCheckbox);
    expect(onSelectionChange).toHaveBeenLastCalledWith(["member-1"]);
    expect(screen.getByRole("checkbox", { name: "Select all rows" })).toBePartiallyChecked();

    await user.click(screen.getByRole("checkbox", { name: "Select all rows" }));
    expect(onSelectionChange).toHaveBeenLastCalledWith(["member-1", "member-2", "member-3"]);
    expect(screen.getByRole("checkbox", { name: "Select all rows" })).toBeChecked();
    await user.click(screen.getByRole("checkbox", { name: "Select all rows" }));
    expect(onSelectionChange).toHaveBeenLastCalledWith([]);
  });

  it("supports controlled selection, empty/loading/error states and filters reset", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    function Controlled() {
      const [selected, setSelected] = useState<string[]>(["member-2"]);
      return (
        <DataTable
          label="Members"
          columns={COLUMNS}
          rows={MEMBERS}
          rowKey={(row) => row.id}
          selectable
          selectedKeys={selected}
          onSelectionChange={setSelected}
        />
      );
    }
    const { rerender } = render(<Controlled />);
    const rowChecks = screen.getAllByRole("checkbox", { name: "Select row" });
    expect(rowChecks[1]).toBeChecked();
    expect(rowChecks[0]).not.toBeChecked();
    await user.click(rowChecks[0]);
    expect(screen.getAllByRole("checkbox", { name: "Select row" })[0]).toBeChecked();

    rerender(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        loading
        loadingLabel="Loading members…"
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Loading members…");

    rerender(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        error="Could not load members"
        onRetry={onRetry}
      />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Could not load members");
    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        searchLabel="Search members"
        emptyMessage="No members found"
      />,
    );
    await user.type(screen.getByRole("textbox", { name: "Search members" }), "zzz");
    expect(screen.getByText("No members found")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.queryByText("No members found")).not.toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("omits data-density by default so ancestor density can be inherited and accepts explicit values", () => {
    const { container, rerender } = render(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        defaultPageSize={3}
      />,
    );
    const table = container.querySelector(".vis-data-table");
    expect(table).not.toHaveAttribute("data-density");

    rerender(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        defaultPageSize={3}
        density="comfortable"
      />,
    );
    expect(container.querySelector(".vis-data-table")).toHaveAttribute("data-density", "comfortable");

    rerender(
      <DataTable
        label="Members"
        columns={COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        defaultPageSize={3}
        density="compact"
      />,
    );
    expect(container.querySelector(".vis-data-table")).toHaveAttribute("data-density", "compact");
  });
});
