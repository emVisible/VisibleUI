# ADR — Optional `portalContainer` for overlay components (v0.7)

- Status: accepted (2026-12-25, owner decision 2A)
- Scope: `DialogContent`, `DrawerContent`, `MenuContent`, `PopoverContent`, `Tooltip`, `ToastProvider`, `Select`, `Combobox`
- Related: `docs/internal/blueprint-v0.7.md` V7-T05, V7-T22

## Context

Overlay and popup surfaces mount through Base UI portals appended to `document.body`, so they cannot be rendered inside a bounded documentation specimen stage without escaping it. The same limitation affects consumers embedding VisibleUI inside an iframe, Shadow DOM root, or a constrained preview pane. Base UI's own Portal components already accept a `container` prop; our wrappers simply did not expose it.

## Decision

Add an optional `portalContainer?: PortalContainer` prop to the eight overlay/popup entry points listed above.

```ts
export type PortalContainer =
  | HTMLElement
  | ShadowRoot
  | RefObject<HTMLElement | ShadowRoot | null>
  | null;
```

The value is forwarded to the corresponding Base UI portal's `container`. When omitted (`undefined`), behavior is unchanged: content mounts on `document.body`. The type is exported from `@visible-ui/react`.

## Constraints

- Default behavior, focus management, dismiss logic, positioning, and `data-mode` propagation are unchanged. Portal content still carries the nearest ancestor `data-mode` from its trigger via `usePortalMode`.
- Accepts an element, a `ShadowRoot`, a React ref object, or `null` (explicit body fallback), matching Base UI Portal's contract.
- SSR-safe: the prop is only read when the portal mounts on the client.
- Documented in the bilingual props tables of the eight components; covered by unit tests asserting mounting inside the given element and default body mounting when omitted.

## Consequences

- Enables real open-state overlay specimens inside docs plates without screenshots or duplicated mock markup.
- Gives consumers a supported escape hatch for iframes, Shadow DOM, embedded previews and tests.
- Adds one optional prop per overlay API; no new dependencies and no runtime behavior change for existing consumers.
