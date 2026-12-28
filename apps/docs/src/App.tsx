import { Suspense, lazy, startTransition, useEffect, useRef, useState, useTransition } from "react";
import type { ComponentType, ElementType } from "react";
import { Menu, Moon, Search, Sun, VisibleMark, X } from "@visible-ui/icons";
import {
  Card,
  IconButton,
  NavList,
  NavListGroup,
  NavListLink,
  ScrollArea,
  Skeleton,
  ToastProvider,
  VisibleUIProvider,
} from "@visible-ui/react";
import { DocsLocaleContext, useDocsLocale } from "./i18n/DocsI18n";
import { localizedAllNavItems, localizedNavGroups } from "./i18n/nav";
import { chromeCopy } from "./content/chrome";
import {
  DEFAULT_LOCALE,
  DOCS_LOCALES,
  localeConfig,
  patternTabFromHash,
  resolveLegacyHash,
  resolveLocation,
  routePath,
  type DocsLocale,
  type ResolvedLocation,
} from "./routes";
import { ModeContext } from "./mode";
import type { TokenMode } from "./tokens";
import { PageHeader } from "./components/PageBlocks";
import { PlatformSwitch } from "./components/PlatformSwitch";
import { CommandPalette } from "./components/CommandPalette";
import { MobileDocs } from "./mobile/MobileDocs";
import {
  hrefWithPlatform,
  platformPreferenceFromSearch,
  readStoredPlatform,
  storePlatform,
  supportsMobile,
  type DocsPlatform,
} from "./platform";
import { IntroductionPage } from "./pages/start/IntroductionPage";

type PageModule = { default: ComponentType };

export const PAGE_LOADERS: Record<string, () => Promise<PageModule>> = {
  "start/desktop": () =>
    import("./pages/start/DesktopPage").then((m) => ({ default: m.DesktopPage })),
  "start/quick-start": () =>
    import("./pages/start/QuickStartPage").then((m) => ({ default: m.QuickStartPage })),
  "start/style-prompt": () =>
    import("./pages/start/StylePromptPage").then((m) => ({
      default: m.StylePromptPage,
    })),
  "foundations/colors": () =>
    import("./pages/Colors").then((m) => ({ default: m.ColorsPage })),
  "foundations/typography": () =>
    import("./pages/Typography").then((m) => ({ default: m.TypographyPage })),
  "foundations/icons": () =>
    import("./pages/IconsPage").then((m) => ({ default: m.IconsPage })),
  "foundations/motion": () =>
    import("./pages/Motion").then((m) => ({ default: m.MotionPage })),
  "foundations/tokens": () =>
    import("./pages/Tokens").then((m) => ({ default: m.TokensPage })),
  "foundations/contracts": () =>
    import("./pages/Contracts").then((m) => ({ default: m.ContractsPage })),
  "foundations/theming": () =>
    import("./pages/Theming").then((m) => ({ default: m.ThemingPage })),
  "components/chart": () =>
    import("./pages/components/ChartPage").then((m) => ({ default: m.ChartPage })),
  "components/radio-group": () =>
    import("./pages/components/RadioGroupPage").then((m) => ({ default: m.RadioGroupPage })),
  "components/slider": () =>
    import("./pages/components/SliderPage").then((m) => ({ default: m.SliderPage })),
  "components/progress": () =>
    import("./pages/components/ProgressPage").then((m) => ({ default: m.ProgressPage })),
  "components/avatar": () =>
    import("./pages/components/AvatarPage").then((m) => ({ default: m.AvatarPage })),
  "components/empty-state": () =>
    import("./pages/components/EmptyStatePage").then((m) => ({ default: m.EmptyStatePage })),
  "components/breadcrumb": () =>
    import("./pages/components/BreadcrumbPage").then((m) => ({ default: m.BreadcrumbPage })),
  "components/pagination": () =>
    import("./pages/components/PaginationPage").then((m) => ({ default: m.PaginationPage })),
  "components/field": () =>
    import("./pages/components/FieldPage").then((m) => ({ default: m.FieldPage })),
  "components/button": () =>
    import("./pages/components/ButtonPage").then((m) => ({ default: m.ButtonPage })),
  "components/icon-button": () =>
    import("./pages/components/IconButtonPage").then((m) => ({ default: m.IconButtonPage })),
  "components/link": () =>
    import("./pages/components/LinkPage").then((m) => ({ default: m.LinkPage })),
  "components/kbd": () =>
    import("./pages/components/KbdPage").then((m) => ({ default: m.KbdPage })),
  "components/separator": () =>
    import("./pages/components/SeparatorPage").then((m) => ({ default: m.SeparatorPage })),
  "components/skeleton": () =>
    import("./pages/components/SkeletonPage").then((m) => ({ default: m.SkeletonPage })),
  "components/table": () =>
    import("./pages/components/TablePage").then((m) => ({ default: m.TablePage })),
  "components/popover": () =>
    import("./pages/components/PopoverPage").then((m) => ({ default: m.PopoverPage })),
  "components/menu": () =>
    import("./pages/components/MenuPage").then((m) => ({ default: m.MenuPage })),
  "components/accordion": () =>
    import("./pages/components/AccordionPage").then((m) => ({ default: m.AccordionPage })),
  "components/tabs": () =>
    import("./pages/components/TabsPage").then((m) => ({ default: m.TabsPage })),
  "components/dialog": () =>
    import("./pages/components/DialogPage").then((m) => ({ default: m.DialogPage })),
  "components/drawer": () =>
    import("./pages/components/DrawerPage").then((m) => ({ default: m.DrawerPage })),
  "components/tooltip": () =>
    import("./pages/components/TooltipPage").then((m) => ({ default: m.TooltipPage })),
  "components/checkbox": () =>
    import("./pages/components/CheckboxPage").then((m) => ({ default: m.CheckboxPage })),
  "components/switch": () =>
    import("./pages/components/SwitchPage").then((m) => ({ default: m.SwitchPage })),
  "components/badge": () =>
    import("./pages/components/BadgePage").then((m) => ({ default: m.BadgePage })),
  "components/alert": () =>
    import("./pages/components/AlertPage").then((m) => ({ default: m.AlertPage })),
  "components/card": () =>
    import("./pages/components/CardPage").then((m) => ({ default: m.CardPage })),
  "components/text-field": () =>
    import("./pages/components/TextFieldPage").then((m) => ({ default: m.TextFieldPage })),
  "components/text-area": () =>
    import("./pages/components/TextAreaPage").then((m) => ({ default: m.TextAreaPage })),
  "components/select": () =>
    import("./pages/components/SelectPage").then((m) => ({ default: m.SelectPage })),
  "components/combobox": () =>
    import("./pages/components/ComboboxPage").then((m) => ({ default: m.ComboboxPage })),
  "components/number-field": () =>
    import("./pages/components/NumberFieldPage").then((m) => ({ default: m.NumberFieldPage })),
  "components/toast": () =>
    import("./pages/components/ToastPage").then((m) => ({ default: m.ToastPage })),
  "components/data-table": () =>
    import("./pages/components/DataTablePage").then((m) => ({ default: m.DataTablePage })),
  "components/scroll-area": () =>
    import("./pages/components/ScrollAreaPage").then((m) => ({ default: m.ScrollAreaPage })),
  "components/nav-list": () =>
    import("./pages/components/NavListPage").then((m) => ({ default: m.NavListPage })),
  "components/code-block": () =>
    import("./pages/components/CodeBlockPage").then((m) => ({ default: m.CodeBlockPage })),
  patterns: () =>
    import("./pages/patterns/PatternsPage").then((m) => ({ default: m.PatternsPage })),
};

const PAGES: Record<string, ElementType> = {
  overview: IntroductionPage,
  ...(Object.fromEntries(
    Object.entries(PAGE_LOADERS).map(([slug, loader]) => [slug, lazy(loader)])
  ) as Record<string, ElementType>),
};

const preloadedPages = new Set<string>();

function preloadPage(slug: string): void {
  const loader = PAGE_LOADERS[slug];
  if (!loader || preloadedPages.has(slug)) return;
  preloadedPages.add(slug);
  void loader().catch(() => preloadedPages.delete(slug));
}

function NotFoundPage() {
  const locale = useDocsLocale();
  const chrome = chromeCopy[locale];
  return (
    <>
      <PageHeader
        eyebrow={chrome.notFoundEyebrow}
        title={chrome.notFoundTitle.split(" · ")[0]}
        lead={chrome.notFoundLead}
      />
      <p>
        <a
          className="vis-button"
          data-variant="primary"
          data-size="md"
          href={routePath(locale, "overview")}
        >
          <span className="vis-button__label">{chrome.backToIntro}</span>
        </a>
      </p>
    </>
  );
}

function PageLoading() {
  const locale = useDocsLocale();
  return (
    <div className="docs-loading" role="status" aria-busy="true">
      <span className="docs-visually-hidden">{chromeCopy[locale].loading}</span>
      <div className="docs-page-header docs-loading__header" aria-hidden="true">
        <Skeleton width={112} height={10} />
        <Skeleton width={248} height={40} />
        <Skeleton lines={2} height={14} lastLineWidth="62%" />
      </div>
      <div className="docs-section docs-loading__section" aria-hidden="true">
        <Skeleton width={168} height={26} />
        <Skeleton lines={2} height={14} lastLineWidth="58%" />
        <Card padding="md" className="docs-loading__panel">
          <Skeleton lines={5} height={12} lastLineWidth="72%" />
        </Card>
      </div>
      <div className="docs-loading__grid" aria-hidden="true">
        <Card padding="sm">
          <Skeleton lines={3} height={12} lastLineWidth="64%" />
        </Card>
        <Card padding="sm">
          <Skeleton lines={3} height={12} lastLineWidth="52%" />
        </Card>
      </div>
    </div>
  );
}

type AppLocation = ResolvedLocation & { notFound?: boolean };

function notFoundLocaleForPath(path: string): DocsLocale {
  return path === "/zh" || path.startsWith("/zh/") ? "zh-CN" : DEFAULT_LOCALE;
}

function resolveInitialLocation(initialPath?: string): AppLocation {
  const path = initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  const resolved = resolveLocation(path);
  return resolved
    ? { ...resolved, notFound: false }
    : { locale: notFoundLocaleForPath(path), slug: "__not-found", notFound: true };
}

export interface PageOverride {
  slug: string;
  Component: ElementType;
}

export function App({
  initialPath,
  pageOverride,
}: { initialPath?: string; pageOverride?: PageOverride } = {}) {
  const [mode, setMode] = useState<TokenMode>("light");
  const [location, setLocation] = useState<AppLocation>(() => resolveInitialLocation(initialPath));
  const [platform, setPlatform] = useState<DocsPlatform>("web");
  const platformRef = useRef<DocsPlatform>("web");
  const [searchOpen, setSearchOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [isPending] = useTransition();
  const mainRef = useRef<HTMLElement>(null);
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const firstRoute = useRef(true);
  const modeHydrated = useRef(false);
  const locale = location.locale;
  const chrome = chromeCopy[locale];
  const route = location.slug;
  const routeKey = `${locale}:${route}`;

  useEffect(() => {
    if (!modeHydrated.current) {
      modeHydrated.current = true;
      const current = document.documentElement.dataset.mode === "dark" ? "dark" : "light";
      if (current !== mode) {
        setMode(current);
        return;
      }
    }
    document.documentElement.dataset.mode = mode;
    document.documentElement.lang = localeConfig(locale).htmlLang;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", mode === "dark" ? "#0E0E0D" : "#F7F6F4");
    try {
      localStorage.setItem("vis-docs-mode", mode);
    } catch {
      /* private mode or blocked storage: mode still applies for this session */
    }
  }, [mode, locale]);

  useEffect(() => {
    const requested = platformPreferenceFromSearch(window.location.search);
    const stored = readStoredPlatform();
    const next = requested ?? stored ?? "web";
    platformRef.current = next;
    setPlatform(next);
    if (requested) storePlatform(requested);
  }, []);

  const changePlatform = (next: DocsPlatform) => {
    platformRef.current = next;
    setPlatform(next);
    storePlatform(next);
    const url = new URL(window.location.href);
    const resolved = resolveLocation(url.pathname);
    const showMobile = next === "mobile" && resolved && supportsMobile(resolved.slug);
    if (showMobile) url.searchParams.set("platform", "mobile");
    else url.searchParams.delete("platform");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
    mainScrollRef.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const applyLocation = (next: ResolvedLocation | null) => {
      if (!next) {
        const path = window.location.pathname;
        startTransition(() =>
          setLocation({ locale: notFoundLocaleForPath(path), slug: "__not-found", notFound: true })
        );
        return;
      }
      startTransition(() => setLocation({ ...next, notFound: false }));
    };

    const onPop = () => {
      const next = resolveLocation(window.location.pathname);
      applyLocation(next);
      // Platform is a saved user preference, not per-history-entry state.
    };
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const rawHref = anchor.getAttribute("href") ?? "";
      if (rawHref.startsWith("#/")) {
        const legacy = resolveLegacyHash(rawHref);
        if (!legacy) return;
        event.preventDefault();
        const showMobile = platformRef.current === "mobile" && supportsMobile(legacy.slug);
        window.history.pushState(
          patternTabFromHash(rawHref) ? { patternTab: patternTabFromHash(rawHref) } : null,
          "",
          `${routePath(legacy.locale, legacy.slug)}${showMobile ? "?platform=mobile" : ""}`
        );
        applyLocation(legacy);
        setNavOpen(false);
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const next = resolveLocation(url.pathname);
      if (!next) return;
      if (url.pathname === window.location.pathname && !url.search) return;
      event.preventDefault();
      const showMobile = platformRef.current === "mobile" && supportsMobile(next.slug);
      window.history.pushState(
        null,
        "",
        `${routePath(next.locale, next.slug)}${showMobile ? "?platform=mobile" : ""}`
      );
      applyLocation(next);
      setNavOpen(false);
    };

    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);

    const hash = window.location.hash;
    if (hash.startsWith("#/")) {
      const legacy = resolveLegacyHash(hash);
      if (legacy) {
        const tab = patternTabFromHash(hash);
        window.history.replaceState(
          tab ? { patternTab: tab } : null,
          "",
          routePath(legacy.locale, legacy.slug)
        );
        applyLocation(legacy);
      }
    }

    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);



  useEffect(() => {
    let cancelled = false;
    const preload = () => {
      if (cancelled) return;
      for (const slug of Object.keys(PAGE_LOADERS)) preloadPage(slug);
    };
    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(preload, { timeout: 3000 });
      return () => {
        cancelled = true;
        idleWindow.cancelIdleCallback?.(id);
      };
    }
    const id = window.setTimeout(preload, 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (location.notFound) return;
    const canonical = routePath(locale, route);
    if (window.location.pathname !== canonical) {
      window.history.replaceState(window.history.state, "", canonical);
    }
  }, [locale, route, location.notFound]);

  useEffect(() => {
    const item = localizedAllNavItems(locale).find((entry) => entry.slug === route);
    document.title = location.notFound
      ? chrome.notFoundTitle
      : route === "overview"
        ? chrome.overviewTitle
        : item
          ? `${item.label} · VisibleUI`
          : "VisibleUI";
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    mainScrollRef.current?.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [routeKey, route, locale, location.notFound, chrome]);

  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigateFromSearch = (slug: string) => {
    const showMobile = platformRef.current === "mobile" && supportsMobile(slug);
    window.history.pushState(
      null,
      "",
      `${routePath(locale, slug)}${showMobile ? "?platform=mobile" : ""}`
    );
    startTransition(() => setLocation({ locale, slug, notFound: false }));
    setNavOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0 });
  };

  const openIconFromSearch = (name: string) => {
    const href = `${routePath(locale, "foundations/icons")}?icon=${encodeURIComponent(name)}`;
    const alreadyThere = route === "foundations/icons";
    if (alreadyThere) {
      window.history.replaceState(window.history.state, "", href);
    } else {
      window.history.pushState(null, "", href);
    }
    startTransition(() => setLocation({ locale, slug: "foundations/icons", notFound: false }));
    setNavOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0 });
    window.dispatchEvent(new CustomEvent("vis-docs:icon", { detail: name }));
  };

  const Page = location.notFound
    ? undefined
    : pageOverride?.slug === route
      ? pageOverride.Component
      : PAGES[route];
  const isOverview = !location.notFound && route === "overview";
  const mobileSupported = !location.notFound && supportsMobile(route);
  const effectivePlatform: DocsPlatform = mobileSupported ? platform : "web";
  const isMobilePlatform = effectivePlatform === "mobile";
  const showMobileUnavailableNotice =
    !location.notFound && platform === "mobile" && !mobileSupported && route.startsWith("components/");

  return (
    <DocsLocaleContext.Provider value={locale}>
      <ModeContext.Provider value={mode}>
        <VisibleUIProvider locale={localeConfig(locale).providerLocale}>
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
          {chrome.skipToContent}
        </a>

        <header className="docs-header">
          <div className="docs-mobile-only">
            <IconButton
              icon={navOpen ? <X size={18} /> : <Menu size={18} />}
              label={navOpen ? chrome.closeNav : chrome.openNav}
              aria-expanded={navOpen}
              aria-controls="docs-sidebar"
              variant="ghost"
              size="sm"
              onClick={() => setNavOpen((open) => !open)}
            />
          </div>
          <a className="docs-brand" href={routePath(locale, "overview")}>
            <span className="docs-brand__mark">
              <VisibleMark size={18} aria-hidden="true" />
            </span>
            <span className="docs-brand__name">VisibleUI</span>
            <span className="docs-brand__version">v0.7</span>
          </a>
          <span className="docs-header__spacer" />
          <button
            type="button"
            className="docs-search-trigger"
            aria-keyshortcuts="Meta+K Control+K"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={14} aria-hidden="true" />
            <span className="docs-search-trigger__label">{chrome.searchTrigger}</span>
            <kbd className="docs-search-trigger__kbd">⌘K</kbd>
            <span className="docs-visually-hidden">{chrome.searchShortcutLabel}</span>
          </button>
          {mobileSupported ? (
            <PlatformSwitch
              platform={effectivePlatform}
              onChange={changePlatform}
              chrome={chrome}
            />
          ) : null}
          <div className="docs-lang-switch" role="group" aria-label={chrome.languageLabel}>
            {DOCS_LOCALES.map((item) => (
              <a
                key={item.code}
                className="docs-lang-switch__link"
                href={hrefWithPlatform(
                  routePath(item.code, route === "__not-found" ? "overview" : route),
                  platform,
                  route === "__not-found" ? "overview" : route
                )}
                lang={item.htmlLang}
                aria-current={item.code === locale ? "true" : undefined}
              >
                {item.shortLabel}
              </a>
            ))}
          </div>
          <div className="docs-progress" data-active={isPending ? "true" : undefined} aria-hidden="true" />
          <div className="docs-mode-toggle" role="group" aria-label={chrome.themeLabel}>
            <button
              type="button"
              className="docs-mode-toggle__btn"
              aria-pressed={mode === "light"}
              onClick={() => setMode("light")}
            >
              <Sun size={14} aria-hidden="true" />
              <span className="docs-mode-toggle__label">Light</span>
            </button>
            <button
              type="button"
              className="docs-mode-toggle__btn"
              aria-pressed={mode === "dark"}
              onClick={() => setMode("dark")}
            >
              <Moon size={14} aria-hidden="true" />
              <span className="docs-mode-toggle__label">Dark</span>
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
            aria-label={chrome.navLabel}
          >
            <ScrollArea className="docs-sidebar__scroll" scrollbar="hidden">
              <NavList aria-label={chrome.navLabel} className="docs-nav">
                {localizedNavGroups(locale).map((group, index) => (
                  <NavListGroup
                    key={group.title}
                    label={index === 0 ? undefined : group.title}
                    columns={group.columns ?? 1}
                  >
                    {group.items.map((item) => (
                      <NavListLink
                        key={item.slug}
                        href={hrefWithPlatform(routePath(locale, item.slug), platform, item.slug)}
                        current={!location.notFound && route === item.slug}
                        onMouseEnter={() => preloadPage(item.slug)}
                        onFocus={() => preloadPage(item.slug)}
                        onClick={() => setNavOpen(false)}
                      >
                        {item.label}
                      </NavListLink>
                    ))}
                  </NavListGroup>
                ))}
              </NavList>
            </ScrollArea>
          </aside>

          <main id="docs-main" ref={mainRef} tabIndex={-1} className="docs-main">
            <ScrollArea
              ref={mainScrollRef}
              className="docs-main__scroll"
              tabIndex={0}
              aria-label={chrome.contentRegion}
            >
              <div className="docs-main__content">
                <div
                  className="docs-page"
                  key={routeKey}
                  data-docs-platform={mobileSupported ? effectivePlatform : undefined}
                >
                  <div
                    className="docs-route"
                    id={mobileSupported ? "docs-platform-panel" : undefined}
                    role={mobileSupported ? "tabpanel" : undefined}
                  >
                    {showMobileUnavailableNotice ? (
                      <p className="docs-platform-note" role="note">
                        {chrome.mobileUnavailableNotice}
                      </p>
                    ) : null}
                    <Suspense fallback={<PageLoading />}>
                      {isMobilePlatform ? (
                        <MobileDocs slug={route} />
                      ) : Page ? (
                        <Page />
                      ) : (
                        <NotFoundPage />
                      )}
                    </Suspense>
                  </div>
                  {isOverview || Page ? (
                    <footer className="docs-footer">
                      <a
                        href="https://github.com/emVisible/VisibleUI"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {chrome.footerSource}
                      </a>
                      <a href={locale === "zh-CN" ? "/zh/llms.txt" : "/llms.txt"}>
                        {chrome.footerDocs}
                      </a>
                    </footer>
                  ) : null}
                </div>
              </div>
            </ScrollArea>
          </main>
        </div>
          </div>
          <CommandPalette
            open={searchOpen}
            onOpenChange={setSearchOpen}
            locale={locale}
            platform={platform}
            mode={mode}
            chrome={chrome}
            onNavigate={navigateFromSearch}
            onIconSelect={openIconFromSearch}
            onPlatformChange={changePlatform}
            onModeChange={setMode}
          />
        </ToastProvider>
        </VisibleUIProvider>
      </ModeContext.Provider>
    </DocsLocaleContext.Provider>
  );
}
