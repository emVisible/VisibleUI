import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Alert, Dialog, DialogContent, DialogTitle, Link, VisibleUIProvider } from "../src";

describe("i18n messages provider", () => {
  it("keeps default English copy without a provider", () => {
    const inline = render(
      <>
        <Alert onDismiss={() => undefined}>Notice</Alert>
        <Link href="https://example.com" external>
          Docs
        </Link>
      </>,
    );
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Docs (opens in a new tab)" })).toBeInTheDocument();
    inline.unmount();

    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Settings</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("overrides defaults from VisibleUIProvider while local props win", () => {
    const inline = render(
      <VisibleUIProvider
        messages={{
          alertDismiss: "关闭提示",
          dialogClose: "关闭对话框",
          linkExternalHint: "（在新标签页打开）",
        }}
      >
        <Alert onDismiss={() => undefined}>提示</Alert>
        <Alert onDismiss={() => undefined} dismissLabel="局部关闭">
          提示二
        </Alert>
        <Link href="https://example.com" external>
          文档
        </Link>
        <Link href="https://example.com" external externalHint="(local hint)">
          局部
        </Link>
      </VisibleUIProvider>,
    );
    expect(screen.getByRole("button", { name: "关闭提示" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "局部关闭" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "文档 （在新标签页打开）" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "局部 (local hint)" })).toBeInTheDocument();
    inline.unmount();

    const firstDialog = render(
      <VisibleUIProvider messages={{ dialogClose: "关闭对话框" }}>
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>设置</DialogTitle>
          </DialogContent>
        </Dialog>
      </VisibleUIProvider>,
    );
    expect(screen.getByRole("button", { name: "关闭对话框" })).toBeInTheDocument();
    firstDialog.unmount();

    render(
      <VisibleUIProvider messages={{ dialogClose: "关闭对话框" }}>
        <Dialog defaultOpen>
          <DialogContent closeLabel="局部关闭对话框">
            <DialogTitle>设置二</DialogTitle>
          </DialogContent>
        </Dialog>
      </VisibleUIProvider>,
    );
    expect(screen.getByRole("button", { name: "局部关闭对话框" })).toBeInTheDocument();
  });
});
