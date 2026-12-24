import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Alert,
  CodeBlock,
  DataTable,
  NumberField,
  Select,
  VisibleUIProvider,
  useLocale,
  useMessages,
} from "../src";
import { enUS } from "../src/locales/en-US";
import { zhCN } from "../src/locales/zh-CN";

function MessagesProbe() {
  const messages = useMessages();
  const locale = useLocale();
  return (
    <output data-testid="probe">
      {locale}|{messages.dataTableSearchPlaceholder}|{messages.codeCopy}
    </output>
  );
}

describe("VisibleUI locale contract", () => {
  it("defaults to en-US with complete English copy", () => {
    expect(enUS.dataTableLabel).toBe("Data table");
    expect(enUS.dataTableSelectRowLabel({})).toBe("Select row");
    expect(enUS.dataTablePageStatus(2, 5)).toBe("Page 2 of 5");
    render(<MessagesProbe />);
    expect(screen.getByTestId("probe")).toHaveTextContent("en-US|Search…|Copy");
  });

  it("selects built-in copies by locale and merges provider messages over the pack", () => {
    const { rerender } = render(
      <VisibleUIProvider locale="zh-CN">
        <MessagesProbe />
      </VisibleUIProvider>
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("zh-CN|搜索…|复制");
    rerender(
      <VisibleUIProvider locale="zh-CN" messages={{ codeCopy: "拷贝" }}>
        <MessagesProbe />
      </VisibleUIProvider>
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("zh-CN|搜索…|拷贝");
    expect(zhCN.dataTableSelectRowLabel({})).toBe("选择此行");
    expect(zhCN.dataTablePageStatus(1, 3)).toBe("第 1 / 3 页");
  });

  it("localizes component built-in copy and still lets local props win", async () => {
    const user = userEvent.setup();
    render(
      <VisibleUIProvider locale="zh-CN" messages={{ dataTableSearchLabel: "找成员" }}>
        <Alert onDismiss={() => undefined} title="注意">
          内容
        </Alert>
        <CodeBlock code={"const ok = true;"} />
        <DataTable
          columns={[{ id: "name", header: "姓名", cell: (row: { name: string }) => row.name }]}
          rows={[]}
          rowKey={(row) => row.name}
        />
        <Select label="字体" options={[]} emptyMessage="本地空态" />
        <NumberField label="数量" defaultValue={1234.5} />
      </VisibleUIProvider>
    );
    expect(screen.getByRole("button", { name: "关闭" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "复制" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "找成员" })).toBeInTheDocument();
    expect(screen.getByText("没有结果。")).toBeInTheDocument();

    await user.click(screen.getByRole("combobox", { name: "字体" }));
    expect(await screen.findByText("本地空态")).toBeInTheDocument();

    const quantity = screen.getByRole("textbox", { name: "数量" });
    expect(quantity).toHaveValue("1,234.5");
  });

  it("passes arbitrary BCP 47 locales to NumberField formatting", () => {
    render(
      <VisibleUIProvider locale="de-DE">
        <NumberField label="Menge" defaultValue={1234.5} />
      </VisibleUIProvider>
    );
    expect(screen.getByRole("textbox", { name: "Menge" })).toHaveValue("1.234,5");
  });

  it("matches local props over provider messages and locale packs", () => {
    render(
      <VisibleUIProvider locale="zh-CN">
        <DataTable
          columns={[]}
          rows={[]}
          rowKey={() => "k"}
          searchPlaceholder="本地搜索"
          emptyMessage="没有成员"
        />
        <CodeBlock code="x" copyLabel="点击复制" />
      </VisibleUIProvider>
    );
    expect(screen.getByPlaceholderText("本地搜索")).toBeInTheDocument();
    expect(screen.getByText("没有成员")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "点击复制" })).toBeInTheDocument();
    expect(vi.fn()).toBeDefined();
  });
});
