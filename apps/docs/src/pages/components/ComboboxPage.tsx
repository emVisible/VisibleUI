import { useEffect, useRef, useState } from "react";
import { Button, Combobox, Switch } from "@visible-ui/react";
import type { ComboboxOption } from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { CHANNEL_OPTIONS, PEOPLE_OPTIONS } from "../../demos/workspaceData";

const code = `<Combobox
  label="审批人"
  options={options}
  value={value}
  onValueChange={setValue}
  onInputValueChange={search}
  loading={loading}
  loadError={error}
  error={fieldError}
  description="异步搜索目录成员"
/>

<Combobox
  label="通知渠道"
  options={channelOptions}
  multiple
  defaultValue={["email", "slack"]}
/>`;

const multipleCode = `const [channels, setChannels] = useState<string[]>(["email"]);
<Combobox
  label="通知渠道"
  options={channelOptions}
  multiple
  value={channels}
  onValueChange={(next) => setChannels(Array.isArray(next) ? next : [])}
/>`;

export function ComboboxPage() {
  const [value, setValue] = useState<string | null>("ada");
  const [options, setOptions] = useState<ComboboxOption[]>(PEOPLE_OPTIONS);
  const [loading, setLoading] = useState(false);
  const [directoryError, setDirectoryError] = useState(false);
  const [fieldError, setFieldError] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  const search = (next: string) => {
    setLoading(true);
    setFieldError(false);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setLoading(false);
      if (directoryError) {
        setOptions([]);
        return;
      }
      const query = next.trim().toLowerCase();
      const base = query
        ? PEOPLE_OPTIONS.filter((option) =>
            `${option.label} ${String(option.description ?? "")}`.toLowerCase().includes(query),
          )
        : PEOPLE_OPTIONS;
      const selected = PEOPLE_OPTIONS.find((option) => option.value === value);
      setOptions(
        selected && !base.some((option) => option.value === selected.value)
          ? [selected, ...base]
          : base,
      );
    }, 220);
  };

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="Combobox"
        lead="可输入筛选的单选/多选组合框：Base UI 行为原语负责键盘、清空、Esc 关闭与焦点归还；支持客户端过滤，也支持由 loading / loadError / onInputValueChange 驱动的异步远程搜索。"
      />

      <Section
        title="实时示例"
        description="输入姓名时模拟 220ms 异步搜索，可切换目录错误查看 err 态；第二个组合框展示多选标签、逐个移除与清空。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <>
              <Control label="异步状态">
                <Switch
                  label="模拟目录错误"
                  checked={directoryError}
                  onCheckedChange={(checked) => {
                    setDirectoryError(checked);
                    setOptions(checked ? [] : PEOPLE_OPTIONS);
                  }}
                />
              </Control>
              <Control label="校验">
                <Switch
                  label="必填错误"
                  checked={fieldError}
                  onCheckedChange={setFieldError}
                />
              </Control>
            </>
          }
        >
          <div className="docs-form-stack">
            <Combobox
              label="审批人"
              required
              options={options}
              value={value}
              onValueChange={(next) =>
                setValue(typeof next === "string" || next === null ? next : null)
              }
              onInputValueChange={search}
              loading={loading}
              loadError={
                directoryError ? "目录服务暂不可用，请稍后重试。" : undefined
              }
              error={fieldError && !value ? "请选择一名审批人。" : undefined}
              description="输入姓名搜索目录成员，选中后输入框保留标签。"
              placeholder="搜索成员…"
            />
            <Combobox
              label="通知渠道"
              multiple
              options={CHANNEL_OPTIONS}
              defaultValue={["email", "slack"]}
              description="多选以标签展示，可逐个移除或清空；方向键在标签间移动。"
              placeholder="添加渠道…"
            />
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                当前审批人：{value ?? "未选择"}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setValue(null);
                  setOptions(PEOPLE_OPTIONS);
                  setDirectoryError(false);
                  setFieldError(false);
                }}
              >
                重置示例
              </Button>
            </div>
          </div>
        </Demo>
      </Section>

      <Section title="状态与规格" description="独立字段壳与多选标签的状态对照；字段校验与弹层异步状态分开表达。">
        <StateGrid
          items={[
            {
              label: "默认 + 描述",
              children: (
                <Combobox
                  label="默认"
                  options={PEOPLE_OPTIONS.slice(0, 3)}
                  description="支持输入筛选"
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: "必填",
              children: (
                <Combobox
                  label="必填"
                  required
                  options={CHANNEL_OPTIONS}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: "错误",
              children: (
                <Combobox
                  label="错误"
                  options={PEOPLE_OPTIONS.slice(0, 2)}
                  error="请选择一个有效选项。"
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: "禁用",
              children: (
                <Combobox
                  label="禁用"
                  options={PEOPLE_OPTIONS.slice(0, 2)}
                  defaultValue="ada"
                  disabled
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: "多选",
              children: (
                <Combobox
                  label="多选"
                  multiple
                  options={CHANNEL_OPTIONS}
                  defaultValue={["email", "slack"]}
                  className="docs-field-demo"
                />
              ),
            },
          ]}
        />
      </Section>

      <Section title="多选与受控组合" description="多选值始终为 string[]；单选为 string | null，清空后回到 null。">
        <CodeBlock code={multipleCode} filename="受控多选" />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Combobox props"
          rows={[
            {
              name: "options",
              type: "ComboboxOption[]",
              description:
                "选项数组：{ value, label, description?, disabled? }。value 作为表单值与受控值，label 用于显示与默认过滤。",
            },
            {
              name: "multiple",
              type: "boolean",
              default: "false",
              description: "开启多选，已选项以 Chips 展示，可逐个移除或清空。",
            },
            {
              name: "value / defaultValue",
              type: "string | string[] | null",
              description: "单选为 string | null，多选为 string[]；不传 value 时非受控。",
            },
            {
              name: "onValueChange",
              type: "(value: string | string[] | null) => void",
              description: "选中、取消或清空后的值变化回调。",
            },
            {
              name: "onInputValueChange",
              type: "(value: string) => void",
              description: "输入文字变化时触发，用于异步搜索；初始输入值不会携带已选项标签时请自行同步 options。",
            },
            {
              name: "filter",
              type: "boolean | ((option, query) => boolean)",
              default: "true",
              description:
                "true 使用 Base UI 默认过滤；false 关闭内部过滤，由调用方按输入更新 options；函数自定义匹配。",
            },
            {
              name: "loading / loadError",
              type: "boolean / ReactNode",
              description:
                "异步搜索状态。loading 在弹层内显示加载行并设置 aria-busy；loadError 显示错误文案且不显示空状态。",
            },
            {
              name: "label / description / error",
              type: "ReactNode",
              description:
                "内置字段壳：标签自动关联输入框，description 与 error 进入 aria-describedby；error 同时设置 aria-invalid。",
            },
            {
              name: "placeholder / emptyMessage / loadingMessage",
              type: "string / ReactNode / ReactNode",
              default: '"No results" / "Searching…"',
              description: "输入占位、空结果与加载中文案。",
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: "控件高度 32px / 36px。",
            },
            {
              name: "clearLabel / toggleLabel",
              type: "string",
              description:
                "清空按钮与展开按钮的可访问名称；默认读取 VisibleUIProvider messages.comboboxClear / comboboxToggle。",
            },
            {
              name: "open / onOpenChange",
              type: "boolean / (open: boolean) => void",
              description: "受控弹层开关；不传 open 时非受控。",
            },
            {
              name: "disabled / required / name / id",
              type: "原生语义属性",
              description: "必填在标签显示 * 并设置 required；name 写到隐藏表单输入用于提交。",
            },
            {
              name: "className / inputClassName",
              type: "string",
              description: "className 合并到外层 .vis-field；inputClassName 合并到 .vis-combobox__input。",
            },
            {
              name: "side / autoHighlight",
              type: '"top" | "bottom" / boolean',
              default: '"bottom" / false',
              description: "弹层方向与是否自动高亮首个匹配项。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "输入框具备 role=\"combobox\"、aria-expanded、aria-haspopup=\"listbox\" 与 aria-controls；列表使用 role=\"listbox\"，选项使用 role=\"option\" 并暴露 aria-selected/aria-disabled。",
            "异步状态通过 Base UI Status 区域播报（列表为空时显示加载/错误/空结果），不会把整块弹层从读屏树移除。",
            "多选标签容器为 toolbar 语义，每个移除按钮暴露「移除 + 标签名」，清空与展开按钮有本地化可访问名称。",
            "Esc 关闭弹层后焦点留在输入框；点击外部关闭由 Base UI 处理；禁用选项不可选但仍可被读屏感知。",
            "字段错误通过 aria-invalid 与 aria-describedby 关联，输入与错误文案同时可见，不只依赖颜色。",
          ]}
          keys={[
            { keys: ["ArrowDown", "ArrowUp"], action: "打开或移动选项高亮" },
            { keys: ["Enter"], action: "选择当前高亮选项" },
            { keys: ["Esc"], action: "关闭弹层，焦点回到输入框" },
            { keys: ["Backspace"], action: "在多选输入为空时移除末尾标签/选中项" },
            { keys: ["Tab"], action: "离开组合框并关闭弹层" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "选项多、需要搜索或异步获取时使用 Combobox；固定少选项的下拉继续用 Select。",
            "异步搜索时用 loading 与 loadError 明确反馈，保留已选项避免刷新结果时标签丢失。",
            "多选标签用于 2–4 个短值；值很长或很多时考虑列表/抽屉里的复选组合。",
          ]}
          donts={[
            "不要在 options 为空时只显示空白弹层——提供 emptyMessage 或 loadingMessage。",
            "不要把 error 与 loadError 混用：字段校验错误放 error，远程目录错误放 loadError。",
            "不要依赖 placeholder 当标签；没有可见 label 时必须提供 aria-label。",
          ]}
        />
      </Section>
    </>
  );
}
