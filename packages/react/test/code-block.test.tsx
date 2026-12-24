import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CodeBlock, VisibleUIProvider } from "../src";
import { detectLanguage } from "../src/utils/highlight";

function mockClipboard(writeText = vi.fn().mockResolvedValue(undefined)) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
  return writeText;
}

describe("CodeBlock", () => {
  it("renders highlighted tokens, filename and forwards root attributes", () => {
    const ref = createRef<HTMLElement>();
    render(
      <CodeBlock
        ref={ref}
        code={'import { Button } from "@visible-ui/react/button";\n// comment\nconst n = 2;'}
        filename="src/Settings.tsx"
        className="consumer-code"
        data-testid="code"
      />
    );
    const figure = screen.getByTestId("code");
    expect(figure).toBe(ref.current);
    expect(figure).toHaveClass("vis-code-block", "consumer-code");
    expect(figure).toHaveAttribute("data-language", "tsx");
    expect(screen.getByText("src/Settings.tsx")).toHaveClass("vis-code-block__filename");
    expect(figure.querySelector(".vis-code-block__token--keyword")).toHaveTextContent("import");
    expect(figure.querySelector(".vis-code-block__token--comment")).toHaveTextContent("// comment");
    expect(figure.querySelector("pre")).toHaveAttribute("tabindex", "0");
    expect(figure.querySelector("pre code")).toHaveTextContent("@visible-ui/react/button");
  });

  it("copies code, announces feedback and resets the label", async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard();
    const onCopy = vi.fn();
    render(
      <CodeBlock
        code={'const ready = true;'}
        filename="ready.ts"
        copyResetDelay={80}
        onCopy={onCopy}
      />
    );
    const button = screen.getByRole("button", { name: "Copy" });
    await user.click(button);
    expect(writeText).toHaveBeenCalledWith("const ready = true;");
    expect(onCopy).toHaveBeenCalledWith("const ready = true;");
    expect(button).toHaveTextContent("Copied");
    expect(screen.getByRole("status")).toHaveTextContent("Copied");
    await waitFor(() => expect(button).toHaveTextContent("Copy"), { timeout: 500 });
  });

  it("uses provider messages and reports copy failures", async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    render(
      <VisibleUIProvider messages={{ codeCopy: "复制", codeCopied: "已复制", codeCopyFailed: "复制失败" }}>
        <CodeBlock code={"echo hi"} language="bash" filename="终端" />
      </VisibleUIProvider>
    );
    const button = screen.getByRole("button", { name: "复制" });
    await user.click(button);
    expect(writeText).toHaveBeenCalledWith("echo hi");
    expect(button).toHaveTextContent("复制失败");
    expect(screen.getByRole("status")).toHaveTextContent("复制失败");
  });

  it("can hide the copy button and auto-detects common languages", () => {
    render(<CodeBlock code={'{"mode":"dark"}'} showCopy={false} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(document.querySelector(".vis-code-block")).toHaveAttribute("data-language", "json");
    expect(detectLanguage("@layer vis-base, vis-components;")).toBe("css");
    expect(detectLanguage("pnpm add @visible-ui/react")).toBe("bash");
    expect(detectLanguage('<main data-mode="dark">x</main>')).toBe("html");
    expect(detectLanguage("import { Button } from '@visible-ui/react';")).toBe("tsx");
  });
});
