import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import type { ElementType } from "react";
import { Menu, Moon, Search, Sun, VisibleMark, X } from "@visible-ui/icons";
import {
  Card,
  IconButton,
  NavList,
  NavListGroup,
  NavListLink,
  ScrollArea,
  Separator,
  Skeleton,
  TextField,
  ToastProvider,
  VisibleUIProvider,
} from "@visible-ui/react";
import { findNavItem, navGroups } from "./nav";
import { ModeContext } from "./mode";
import type { TokenMode } from "./tokens";
import { PageHeader } from "./components/PageBlocks";
import { IntroductionPage } from "./pages/start/IntroductionPage";

const ColorsPage = lazy(() => import("./pages/Colors").then((m) => ({ default: m.ColorsPage })));
const TypographyPage = lazy(() =>
  import("./pages/Typography").then((m) => ({ default: m.TypographyPage }))
);
const MotionPage = lazy(() => import("./pages/Motion").then((m) => ({ default: m.MotionPage })));
const TokensPage = lazy(() => import("./pages/Tokens").then((m) => ({ default: m.TokensPage })));
const ContractsPage = lazy(() =>
  import("./pages/Contracts").then((m) => ({ default: m.ContractsPage }))
);
const FieldPage = lazy(() =>
  import("./pages/components/FieldPage").then((m) => ({ default: m.FieldPage }))
);
const AlertPage = lazy(() =>
  import("./pages/components/AlertPage").then((m) => ({ default: m.AlertPage }))
);
const BadgePage = lazy(() =>
  import("./pages/components/BadgePage").then((m) => ({ default: m.BadgePage }))
);
const ButtonPage = lazy(() =>
  import("./pages/components/ButtonPage").then((m) => ({ default: m.ButtonPage }))
);
const CardPage = lazy(() =>
  import("./pages/components/CardPage").then((m) => ({ default: m.CardPage }))
);
const CheckboxPage = lazy(() =>
  import("./pages/components/CheckboxPage").then((m) => ({ default: m.CheckboxPage }))
);
const DialogPage = lazy(() =>
  import("./pages/components/DialogPage").then((m) => ({ default: m.DialogPage }))
);
const IconButtonPage = lazy(() =>
  import("./pages/components/IconButtonPage").then((m) => ({ default: m.IconButtonPage }))
);
const SelectPage = lazy(() =>
  import("./pages/components/SelectPage").then((m) => ({ default: m.SelectPage }))
);
const LinkPage = lazy(() =>
  import("./pages/components/LinkPage").then((m) => ({ default: m.LinkPage }))
);
const KbdPage = lazy(() =>
  import("./pages/components/KbdPage").then((m) => ({ default: m.KbdPage }))
);
const SeparatorPage = lazy(() =>
  import("./pages/components/SeparatorPage").then((m) => ({ default: m.SeparatorPage }))
);
const SkeletonPage = lazy(() =>
  import("./pages/components/SkeletonPage").then((m) => ({ default: m.SkeletonPage }))
);
const TablePage = lazy(() =>
  import("./pages/components/TablePage").then((m) => ({ default: m.TablePage }))
);
const PopoverPage = lazy(() =>
  import("./pages/components/PopoverPage").then((m) => ({ default: m.PopoverPage }))
);
const MenuPage = lazy(() =>
  import("./pages/components/MenuPage").then((m) => ({ default: m.MenuPage }))
);
const AccordionPage = lazy(() =>
  import("./pages/components/AccordionPage").then((m) => ({ default: m.AccordionPage }))
);
const SwitchPage = lazy(() =>
  import("./pages/components/SwitchPage").then((m) => ({ default: m.SwitchPage }))
);
const TabsPage = lazy(() =>
  import("./pages/components/TabsPage").then((m) => ({ default: m.TabsPage }))
);
const TextAreaPage = lazy(() =>
  import("./pages/components/TextAreaPage").then((m) => ({ default: m.TextAreaPage }))
);
const TextFieldPage = lazy(() =>
  import("./pages/components/TextFieldPage").then((m) => ({ default: m.TextFieldPage }))
);
const TooltipPage = lazy(() =>
  import("./pages/components/TooltipPage").then((m) => ({ default: m.TooltipPage }))
);
const ComboboxPage = lazy(() =>
  import("./pages/components/ComboboxPage").then((m) => ({ default: m.ComboboxPage }))
);
const NumberFieldPage = lazy(() =>
  import("./pages/components/NumberFieldPage").then((m) => ({ default: m.NumberFieldPage }))
);
const ToastPage = lazy(() =>
  import("./pages/components/ToastPage").then((m) => ({ default: m.ToastPage }))
);
const DrawerPage = lazy(() =>
  import("./pages/components/DrawerPage").then((m) => ({ default: m.DrawerPage }))
);
const DataTablePage = lazy(() =>
  import("./pages/components/DataTablePage").then((m) => ({ default: m.DataTablePage }))
);
const InstallationPage = lazy(() =>
  import("./pages/start/InstallationPage").then((m) => ({ default: m.InstallationPage }))
);
const QuickStartPage = lazy(() =>
  import("./pages/start/QuickStartPage").then((m) => ({ default: m.QuickStartPage }))
);
const ComponentsIndexPage = lazy(() =>
  import("./pages/start/ComponentsIndexPage").then((m) => ({ default: m.ComponentsIndexPage }))
);
const ScrollAreaPage = lazy(() =>
  import("./pages/components/ScrollAreaPage").then((m) => ({ default: m.ScrollAreaPage }))
);
const NavListPage = lazy(() =>
  import("./pages/components/NavListPage").then((m) => ({ default: m.NavListPage }))
);
const SettingsPatternPage = lazy(() =>
  import("./pages/patterns/SettingsPatternPage").then((m) => ({
    default: m.SettingsPatternPage,
  }))
);
const FormErrorsPatternPage = lazy(() =>
  import("./pages/patterns/FormErrorsPatternPage").then((m) => ({
    default: m.FormErrorsPatternPage,
  }))
);
const ConfirmUndoPatternPage = lazy(() =>
  import("./pages/patterns/ConfirmUndoPatternPage").then((m) => ({
    default: m.ConfirmUndoPatternPage,
  }))
);
const TableToolbarPatternPage = lazy(() =>
  import("./pages/patterns/TableToolbarPatternPage").then((m) => ({
    default: m.TableToolbarPatternPage,
  }))
);

const PAGES: Record<string, ElementType> = {
  overview: IntroductionPage,
  "start/installation": InstallationPage,
  "start/quick-start": QuickStartPage,
  "start/components": ComponentsIndexPage,
  "foundations/colors": ColorsPage,
  "foundations/typography": TypographyPage,
  "foundations/motion": MotionPage,
  "foundations/tokens": TokensPage,
  "foundations/contracts": ContractsPage,
  "components/field": FieldPage,
  "components/button": ButtonPage,
  "components/icon-button": IconButtonPage,
  "components/text-field": TextFieldPage,
  "components/text-area": TextAreaPage,
  "components/select": SelectPage,
  "components/link": LinkPage,
  "components/kbd": KbdPage,
  "components/separator": SeparatorPage,
  "components/skeleton": SkeletonPage,
  "components/table": TablePage,
  "components/popover": PopoverPage,
  "components/menu": MenuPage,
  "components/accordion": AccordionPage,
  "components/checkbox": CheckboxPage,
  "components/switch": SwitchPage,
  "components/badge": BadgePage,
  "components/alert": AlertPage,
  "components/card": CardPage,
  "components/tabs": TabsPage,
  "components/dialog": DialogPage,
  "components/tooltip": TooltipPage,
  "components/combobox": ComboboxPage,
  "components/number-field": NumberFieldPage,
  "components/toast": ToastPage,
  "components/drawer": DrawerPage,
  "components/data-table": DataTablePage,
  "components/scroll-area": ScrollAreaPage,
  "components/nav-list": NavListPage,
  "patterns/settings": SettingsPatternPage,
  "patterns/form-errors": FormErrorsPatternPage,
  "patterns/confirm-undo": ConfirmUndoPatternPage,
  "patterns/table-toolbar": TableToolbarPatternPage,
};

function parseHash(): string {
  const raw = window.location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  return raw || "overview";
}

function readInitialMode(): TokenMode {
  if (typeof document !== "undefined" && document.documentElement.dataset.mode === "dark") {
    return "dark";
  }
  return "light";
}

function NotFoundPage() {
  return (
    <>
      <PageHeader
        eyebrow="404"
        title="页面不存在"
        lead="这个地址没有对应的文档页面。可以从左侧目录重新选择一个页面，或回到简介。"
      />
      <p>
        <a className="vis-button" data-variant="primary" data-size="md" href="#/overview">
          <span className="vis-button__label">回到简介</span>
        </a>
      </p>
    </>
  );
}

function PageLoading() {
  return (
    <div className="docs-loading" role="status" aria-busy="true">
      <span className="docs-visually-hidden">正在载入页面…</span>
      <div className="docs-loading__header" aria-hidden="true">
        <Skeleton width={116} height={10} />
        <Skeleton width={232} height={36} />
        <Skeleton lines={2} height={12} lastLineWidth="56%" />
      </div>
      <Separator decorative />
      <div className="docs-loading__cards" aria-hidden="true">
        <Card padding="sm">
          <Skeleton lines={4} height={12} lastLineWidth="64%" />
        </Card>
        <Card padding="sm">
          <Skeleton lines={3} height={12} lastLineWidth="72%" />
        </Card>
      </div>
    </div>
  );
}

export function App() {
  const [mode, setMode] = useState<TokenMode>(readInitialMode);
  const [route, setRoute] = useState<string>(parseHash);
  const [query, setQuery] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const firstRoute = useRef(true);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", mode === "dark" ? "#0E0E0D" : "#F7F6F4");
    try {
      localStorage.setItem("vis-docs-mode", mode);
    } catch {
      /* private mode or blocked storage: mode still applies for this session */
    }
  }, [mode]);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      setNavOpen(false);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const item = findNavItem(route);
    document.title =
      route === "overview"
        ? "VisibleUI — 统一主题的设计系统"
        : item
          ? `${item.label} · VisibleUI`
          : "页面不存在 · VisibleUI";
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    mainScrollRef.current?.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [route]);

  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  const filteredGroups = useMemo(() => {
    const indexed = navGroups.map((group, index) => ({
      ...group,
      index: String(index + 1).padStart(2, "0"),
    }));
    const q = query.trim().toLowerCase();
    if (!q) return indexed;
    return indexed
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          `${item.label} ${item.keywords} ${item.summary ?? ""}`.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  const Page = PAGES[route];
  const isOverview = route === "overview";

  return (
    <ModeContext.Provider value={mode}>
      <VisibleUIProvider
        messages={{
          toastDismiss: "关闭通知",
          toastRegion: "通知",
          numberFieldDecrement: "减少",
          numberFieldIncrement: "增加",
          comboboxClear: "清除",
          comboboxToggle: "展开选项",
          comboboxRemove: "移除",
        }}
      >
        <ToastProvider position="bottom-right">
          <div className="docs-shell">
        <a
          className="docs-skip-link"
          href="#docs-main"
          onClick={(event) => {
            event.preventDefault();
            mainRef.current?.focus();
          }}
        >
          跳到正文
        </a>

        <header className="docs-header">
          <div className="docs-mobile-only">
            <IconButton
              icon={navOpen ? <X size={18} /> : <Menu size={18} />}
              label={navOpen ? "关闭导航" : "打开导航"}
              aria-expanded={navOpen}
              aria-controls="docs-sidebar"
              variant="ghost"
              size="sm"
              onClick={() => setNavOpen((open) => !open)}
            />
          </div>
          <a className="docs-brand" href="#/overview">
            <span className="docs-brand__mark">
              <VisibleMark size={18} aria-hidden="true" />
            </span>
            <span className="docs-brand__name">VisibleUI</span>
            <span className="docs-brand__version">v0.5</span>
          </a>
          <span className="docs-header__spacer" />
          <span className="docs-header__hint">React 19</span>
          <div className="docs-mode-toggle" role="group" aria-label="颜色模式">
            <button
              type="button"
              className="docs-mode-toggle__btn"
              aria-pressed={mode === "light"}
              onClick={() => setMode("light")}
            >
              <Sun size={14} aria-hidden="true" />
              Light
            </button>
            <button
              type="button"
              className="docs-mode-toggle__btn"
              aria-pressed={mode === "dark"}
              onClick={() => setMode("dark")}
            >
              <Moon size={14} aria-hidden="true" />
              Dark
            </button>
          </div>
        </header>

        {navOpen ? (
          <div className="docs-scrim" aria-hidden="true" onClick={() => setNavOpen(false)} />
        ) : null}

        <div className="docs-body">
          <aside
            id="docs-sidebar"
            className="docs-sidebar"
            data-open={navOpen ? "true" : undefined}
            aria-label="文档导航"
          >
            <TextField
              size="sm"
              aria-label="搜索文档"
              placeholder="搜索页面或组件…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              leading={<Search size={14} aria-hidden="true" />}
              trailing={
                query ? (
                  <button
                    type="button"
                    className="docs-search-clear"
                    aria-label="清空搜索"
                    onClick={() => setQuery("")}
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                ) : undefined
              }
            />
            <ScrollArea className="docs-sidebar__scroll">
              <NavList aria-label="站点目录" className="docs-nav">
                {filteredGroups.length === 0 ? (
                  <p className="docs-nav__empty">
                    没有匹配「{query.trim()}」的页面，试试「按钮」「颜色」或「令牌」。
                  </p>
                ) : (
                  filteredGroups.map((group) => (
                    <NavListGroup
                      key={group.title}
                      index={group.index}
                      label={group.title}
                      columns={group.columns ?? 1}
                    >
                      {group.items.map((item) => (
                        <NavListLink
                          key={item.slug}
                          href={`#/${item.slug}`}
                          current={route === item.slug}
                          onClick={() => setNavOpen(false)}
                        >
                          {item.label}
                        </NavListLink>
                      ))}
                    </NavListGroup>
                  ))
                )}
              </NavList>
            </ScrollArea>
            <div className="docs-sidebar__foot">
              <span>VisibleUI v0.5</span>
              <span>Light / Dark</span>
            </div>
          </aside>

          <main id="docs-main" ref={mainRef} tabIndex={-1} className="docs-main">
            <ScrollArea
              ref={mainScrollRef}
              className="docs-main__scroll"
              tabIndex={0}
              aria-label="文档内容"
            >
              <div className="docs-main__content">
                <div className="docs-page" key={route}>
                  <Suspense fallback={<PageLoading />}>
                    {Page ? <Page /> : <NotFoundPage />}
                  </Suspense>
                  {isOverview || Page ? (
                    <footer className="docs-footer">
                      <span>VisibleUI v0.5 · React 19</span>
                      <span>DTCG 令牌 · Base UI 行为层</span>
                    </footer>
                  ) : null}
                </div>
              </div>
            </ScrollArea>
          </main>
        </div>
          </div>
        </ToastProvider>
      </VisibleUIProvider>
    </ModeContext.Provider>
  );
}
