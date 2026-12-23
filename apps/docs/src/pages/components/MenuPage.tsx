import { useState } from "react";
import { Ellipsis } from "@visible-ui/icons";
import { Button, Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Menu>
  <MenuTrigger render={<Button variant="secondary" />}>操作</MenuTrigger>
  <MenuContent>
    <MenuItem hint="⌘R" onClick={rename}>重命名</MenuItem>
    <MenuItem hint="⌘C" onClick={copy}>复制链接</MenuItem>
    <MenuSeparator />
    <MenuItem disabled>移动到归档</MenuItem>
    <MenuItem tone="danger" hint="⌘⌫" onClick={remove}>删除</MenuItem>
  </MenuContent>
</Menu>`;

export function MenuPage() {
  const [lastAction, setLastAction] = useState<string | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · OVERLAY"
        title="Menu"
        lead="动作菜单，基于 Base UI Menu。bg.raised 直角列表、1px 边框、无阴影；支持方向键、首尾键、类型查找与 Enter / Esc，危险项用砖红标示，禁用项与快捷键提示各就其位。"
      />

      <Section title="实时示例" description="点击「操作」或用键盘打开菜单；选择一项后读取下方状态。" >
        <Demo layout="column" code={code}>
          <div className="docs-row">
            <Menu>
              <MenuTrigger
                render={
                  <Button variant="secondary" iconStart={<Ellipsis size={14} />} />
                }
              >
                操作
              </MenuTrigger>
              <MenuContent>
                <MenuItem hint="⌘R" onClick={() => setLastAction("重命名")}>
                  重命名
                </MenuItem>
                <MenuItem hint="⌘C" onClick={() => setLastAction("复制链接")}>
                  复制链接
                </MenuItem>
                <MenuSeparator />
                <MenuItem disabled>移动到归档</MenuItem>
                <MenuItem tone="danger" hint="⌘⌫" onClick={() => setLastAction("删除")}>
                  删除
                </MenuItem>
              </MenuContent>
            </Menu>
            <span className="docs-live" role="status" aria-live="polite">
              {lastAction ? `上次动作：${lastAction}` : "尚未选择动作"}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "关闭（默认）",
              children: (
                <span className="docs-state__text">
                  仅渲染触发器：aria-haspopup="menu"、aria-expanded="false"。
                </span>
              ),
            },
            {
              label: "打开",
              children: (
                <span className="docs-state__text">
                  列表 role="menu"、项 role="menuitem"；首项高亮，焦点进入菜单。
                </span>
              ),
            },
            {
              label: "高亮与选择",
              children: (
                <span className="docs-state__text">
                  方向键移动高亮（bg.hover），Enter / Space 或点击触发 onClick 并关闭。
                </span>
              ),
            },
            {
              label: "禁用与危险项",
              children: (
                <span className="docs-state__text">
                  禁用项 aria-disabled（非原生 disabled）、不触发并可跳过；危险项砖红文字，高亮转浅底。
                </span>
              ),
            },
            {
              label: "分隔线与提示",
              children: (
                <span className="docs-state__text">
                  MenuSeparator 渲染 role="separator"；hint 右对齐等宽小字展示快捷键。
                </span>
              ),
            },
            {
              label: "Portal 主题",
              children: (
                <span className="docs-state__text">
                  列表携带触发器最近祖先的 data-mode，子树主题在菜单中同样生效。
                </span>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Menu props"
          rows={[
            {
              name: "Menu · open / defaultOpen / onOpenChange",
              type: "boolean / (open, details) => void",
              description: "受控或非受控的打开状态（Base UI Root 原语）。",
            },
            {
              name: "MenuTrigger · render",
              type: "ReactElement",
              description: "把触发行为合并到 Button 等元素上。",
            },
            {
              name: "MenuContent · side / align",
              type: '"top" | "bottom" | "left" | "right" / "start" | "center" | "end"',
              default: '"bottom" / "start"',
              description: "优先出现方向与对齐方式，空间不足自动翻转。",
            },
            {
              name: "MenuContent · sideOffset / alignOffset",
              type: "number",
              default: "4 / 0",
              description: "列表与触发器的像素间距。",
            },
            {
              name: "MenuItem · tone",
              type: '"default" | "danger"',
              default: '"default"',
              description: "danger 用砖红文字与浅底高亮标示破坏性动作。",
            },
            {
              name: "MenuItem · hint",
              type: "ReactNode",
              description: "右侧等宽提示，展示快捷键（如 ⌘R）。",
            },
            {
              name: "MenuItem · disabled / onClick / closeOnClick / label",
              type: "Base UI Item 属性",
              description: "禁用、选择回调、选择后是否关闭（默认关闭）与类型查找用的文本。",
            },
            {
              name: "MenuSeparator",
              type: "Base UI Separator",
              description: "1px 分隔线，渲染 role=\"separator\"。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "触发器带 aria-haspopup=\"menu\" 与 aria-expanded；列表 role=\"menu\"，每一项 role=\"menuitem\"。",
            "打开后焦点进入菜单并被限制在菜单内；方向键移动高亮，Home / End 跳到首尾，字母键按文本类型查找。",
            "Enter / Space 或点击选择当前项并关闭；Esc 关闭并把焦点归还触发器。",
            "危险项同时有明确文案（如「删除」）与砖红着色，颜色不是唯一信号；禁用项由 Base UI 渲染为 div[role='menuitem'] 并设置 aria-disabled（不是原生 disabled）。",
            "hint 是可见文本的一部分（会并入可访问名称），读屏可获知快捷键；MenuSeparator 由读屏按分隔符播报。",
          ]}
          keys={[
            { keys: ["Enter", "Space", "↓"], action: "在触发器上打开菜单" },
            { keys: ["↑", "↓"], action: "在菜单项之间移动高亮" },
            { keys: ["Home", "End"], action: "跳到第一项 / 最后一项" },
            { keys: ["a–z"], action: "按文本类型查找菜单项" },
            { keys: ["Enter", "Space"], action: "选择高亮项并关闭菜单" },
            { keys: ["Esc"], action: "关闭菜单，焦点回到触发器" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用于紧凑的动作集合：重命名、复制、归档、删除。",
            "把破坏性动作放在分隔线之后、列表末尾，并使用 tone=\"danger\"。",
            "为常用动作提供 hint 快捷键提示，并让文案以动词开头。",
          ]}
          donts={[
            "不要用 Menu 做页面导航（用 Link 或侧栏），也不要在菜单里放长表单。",
            "不要把唯一入口藏进菜单而不在界面上留下可见入口或替代方式。",
            "不要在菜单里放超过约 10 项；更多内容分组或改用其他选择器。",
          ]}
        />
      </Section>
    </>
  );
}
