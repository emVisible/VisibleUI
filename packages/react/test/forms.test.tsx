import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Controller, useForm } from "react-hook-form";
import { useForm as useTanstackForm } from "@tanstack/react-form";
import {
  Button,
  Combobox,
  Field,
  FieldControl,
  FieldError,
  FieldLabel,
  NumberField,
} from "../src";
import type { ComboboxOption } from "../src";

const ROLE_OPTIONS: ComboboxOption[] = [
  { value: "admin", label: "管理员" },
  { value: "editor", label: "编辑" },
  { value: "viewer", label: "只读" },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RhfInviteForm({
  onSubmit,
}: {
  onSubmit: (values: { email: string; seats: number; role: string | null }) => Promise<{
    ok: boolean;
    message?: string;
  }>;
}) {
  const { control, handleSubmit, formState, setError } = useForm({
    defaultValues: { email: "", seats: 3, role: "editor" as string | null },
    mode: "onBlur",
  });

  const submit = handleSubmit(async (values) => {
    try {
      const result = await onSubmit(values);
      if (!result.ok) {
        setError("email", { message: result.message ?? "服务端校验失败" });
      }
    } catch {
      setError("email", { message: "网络异常，请重试" });
    }
  });

  return (
    <form noValidate onSubmit={submit}>
      <Field name="email" invalid={Boolean(formState.errors.email)}>
        <FieldLabel required>邮箱</FieldLabel>
        <Controller
          name="email"
          control={control}
          rules={{
            required: "请输入邮箱",
            pattern: { value: emailPattern, message: "邮箱格式不正确" },
          }}
          render={({ field }) => <FieldControl {...field} type="email" required />}
        />
        <FieldError match={Boolean(formState.errors.email)}>
          {formState.errors.email?.message}
        </FieldError>
      </Field>
      <Controller
        name="seats"
        control={control}
        rules={{
          min: { value: 1, message: "至少 1 个席位" },
          max: { value: 10, message: "最多 10 个席位" },
        }}
        render={({ field }) => (
          <NumberField
            label="席位数"
            ref={field.ref}
            min={1}
            max={10}
            value={field.value}
            onValueChange={(next) => field.onChange(next ?? 0)}
            onBlur={field.onBlur}
            error={formState.errors.seats?.message}
          />
        )}
      />
      <Controller
        name="role"
        control={control}
        rules={{ required: "请选择角色" }}
        render={({ field }) => (
          <Combobox
            label="角色"
            options={ROLE_OPTIONS}
            value={field.value}
            onValueChange={(next) =>
              field.onChange(typeof next === "string" ? next : null)
            }
            error={formState.errors.role?.message}
          />
        )}
      />
      <Button type="submit" loading={formState.isSubmitting}>
        发送邀请
      </Button>
    </form>
  );
}

function TanstackInviteForm({
  onSubmit,
}: {
  onSubmit: (values: { email: string; seats: number; role: string }) => Promise<void>;
}) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const form = useTanstackForm({
    defaultValues: { email: "", seats: 3, role: "editor" as string },
    onSubmit: async ({ value }) => {
      setSubmitError(null);
      try {
        await onSubmit(value);
      } catch {
        setSubmitError("服务端拒绝了本次邀请");
      }
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="email"
        validators={{
          onSubmit: ({ value }) => {
            if (!value.trim()) return "请输入邮箱";
            if (!emailPattern.test(value.trim())) return "邮箱格式不正确";
            return undefined;
          },
        }}
      >
        {(field) => {
          const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field name="email" invalid={invalid}>
              <FieldLabel required>邮箱</FieldLabel>
              <FieldControl
                type="email"
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                required
              />
              <FieldError match={invalid}>
                {field.state.meta.errors.filter(Boolean).join("，")}
              </FieldError>
            </Field>
          );
        }}
      </form.Field>
      <form.Field name="seats">
        {(field) => (
          <NumberField
            label="席位数"
            min={1}
            max={10}
            value={field.state.value}
            onValueChange={(next) => field.handleChange(next ?? 0)}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <form.Field name="role">
        {(field) => (
          <Combobox
            label="角色"
            options={ROLE_OPTIONS}
            value={field.state.value}
            onValueChange={(next) =>
              field.handleChange(typeof next === "string" ? next : "")
            }
          />
        )}
      </form.Field>
      {submitError ? (
        <p role="alert" className="form-submit-error">
          {submitError}
        </p>
      ) : null}
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" loading={isSubmitting}>
            发送邀请
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}

describe("form library integration", () => {
  it("React Hook Form + Field + NumberField + Combobox validates, maps server errors and exposes pending", async () => {
    const user = userEvent.setup();
    let resolveSubmit!: (value: { ok: boolean; message?: string }) => void;
    const onSubmit = vi.fn(
      () =>
        new Promise<{ ok: boolean; message?: string }>((resolve) => {
          resolveSubmit = resolve;
        }),
    );
    render(<RhfInviteForm onSubmit={onSubmit} />);

    const email = screen.getByRole("textbox", { name: "邮箱" });
    const submit = screen.getByRole("button", { name: "发送邀请" });

    await user.click(submit);
    expect(await screen.findByText("请输入邮箱")).toBeInTheDocument();
    expect(email).toHaveAttribute("aria-invalid", "true");

    await user.type(email, "ada");
    await user.tab();
    expect(await screen.findByText("邮箱格式不正确")).toBeInTheDocument();

    await user.clear(email);
    await user.type(email, "ada@ametrine.dev");
    expect(screen.getByRole("textbox", { name: "席位数" })).toHaveValue("3");
    expect(screen.getByRole("combobox", { name: "角色" })).toHaveValue("编辑");

    await user.click(submit);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenLastCalledWith({ email: "ada@ametrine.dev", seats: 3, role: "editor" });
    expect(submit).toHaveAttribute("aria-busy", "true");
    expect(submit).toBeDisabled();

    resolveSubmit({ ok: false, message: "该邮箱已被邀请" });
    expect(await screen.findByText("该邮箱已被邀请")).toBeInTheDocument();
    expect(email).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(submit).not.toBeDisabled());
  });

  it("TanStack Form + Field + NumberField + Combobox validates locally and submits pending/success", async () => {
    const user = userEvent.setup();
    let resolveSubmit!: () => void;
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        }),
    );
    render(<TanstackInviteForm onSubmit={onSubmit} />);

    const email = screen.getByRole("textbox", { name: "邮箱" });
    const submit = screen.getByRole("button", { name: "发送邀请" });

    await user.click(submit);
    expect(await screen.findByText("请输入邮箱")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(email, "bad-email");
    await user.click(submit);
    expect(await screen.findByText("邮箱格式不正确")).toBeInTheDocument();

    await user.clear(email);
    await user.type(email, "ops@ametrine.dev");
    await user.click(screen.getByRole("textbox", { name: "席位数" }));
    await user.keyboard("{ArrowUp}");
    await user.click(submit);

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledWith({
      email: "ops@ametrine.dev",
      seats: 4,
      role: "editor",
    });
    expect(submit).toHaveAttribute("aria-busy", "true");
    resolveSubmit();
    await waitFor(() => expect(submit).not.toBeDisabled());
  });

  it("TanStack Form surfaces async server failure as a form-level error", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(() => Promise.reject(new Error("conflict")));
    render(<TanstackInviteForm onSubmit={onSubmit} />);
    await user.type(screen.getByRole("textbox", { name: "邮箱" }), "ops@ametrine.dev");
    await user.click(screen.getByRole("button", { name: "发送邀请" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("服务端拒绝了本次邀请");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "发送邀请" })).not.toBeDisabled(),
    );
  });
});
