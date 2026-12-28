"use client";

import {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ComponentProps, ComponentRef, RefObject, ReactNode } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cx } from "../utils/cx";
import { assignRef, usePortalAttributes } from "../utils/portalMode";
import type { PortalContainer } from "../utils/portalMode";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type MenuProps = ComponentProps<typeof MenuPrimitive.Root>;
export type MenuTriggerProps = ComponentProps<typeof MenuPrimitive.Trigger>;

interface MenuContextValue {
  open: boolean;
  triggerRef: RefObject<HTMLElement | null>;
}

const MenuContext = createContext<MenuContextValue | null>(null);

/**
 * Root of the action menu. Tracks open state and the trigger element so the
 * portaled list can carry the nearest ancestor `data-mode`.
 */
export function Menu({ open: openProp, defaultOpen, onOpenChange, ...props }: MenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const triggerRef = useRef<HTMLElement | null>(null);
  const context = useMemo(() => ({ open, triggerRef }), [open]);

  return (
    <MenuContext.Provider value={context}>
      <MenuPrimitive.Root
        open={openProp}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen, details) => {
          if (!isControlled) setUncontrolledOpen(nextOpen);
          onOpenChange?.(nextOpen, details);
        }}
        {...props}
      />
    </MenuContext.Provider>
  );
}

export const MenuTrigger = forwardRef<
  ComponentRef<typeof MenuPrimitive.Trigger>,
  MenuTriggerProps
>(function MenuTrigger(props, ref) {
  const context = useContext(MenuContext);
  const setRef = (node: HTMLElement | null) => {
    if (context) context.triggerRef.current = node;
    assignRef(ref, node);
  };
  return <MenuPrimitive.Trigger ref={setRef} {...props} />;
});

export const MenuSeparator = forwardRef<
  ComponentRef<typeof MenuPrimitive.Separator>,
  Styled<ComponentProps<typeof MenuPrimitive.Separator>>
>(function MenuSeparator({ className, ...props }, ref) {
  return (
    <MenuPrimitive.Separator
      ref={ref}
      className={cx("vis-menu__separator", className)}
      {...props}
    />
  );
});

export interface MenuItemProps extends Styled<ComponentProps<typeof MenuPrimitive.Item>> {
  /** Visual tone; `danger` marks destructive actions. @default "default" */
  tone?: "default" | "danger";
  /** Right-aligned hint such as a keyboard shortcut. */
  hint?: ReactNode;
}

export const MenuItem = forwardRef<ComponentRef<typeof MenuPrimitive.Item>, MenuItemProps>(
  function MenuItem({ tone = "default", hint, className, children, ...props }, ref) {
    return (
      <MenuPrimitive.Item
        ref={ref}
        className={cx("vis-menu__item", className)}
        data-tone={tone}
        {...props}
      >
        <span className="vis-menu__item-label">{children}</span>
        {hint != null && <span className="vis-menu__item-hint">{hint}</span>}
      </MenuPrimitive.Item>
    );
  }
);

export interface MenuContentProps
  extends Styled<ComponentProps<typeof MenuPrimitive.Popup>> {
  /** @default "bottom" */
  side?: "top" | "bottom" | "left" | "right";
  /** @default "start" */
  align?: "start" | "center" | "end";
  /** @default 4 */
  sideOffset?: number;
  /** @default 0 */
  alignOffset?: number;
  /** Optional mount element for the portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
}

/** Portal + positioner + raised sharp menu panel. */
export const MenuContent = forwardRef<
  ComponentRef<typeof MenuPrimitive.Popup>,
  MenuContentProps
>(function MenuContent(
  {
    side = "bottom",
    align = "start",
    sideOffset = 4,
    alignOffset = 0,
    portalContainer,
    className,
    children,
    ...props
  },
  ref
) {
  const context = useContext(MenuContext);
  const portalAttrs = usePortalAttributes(Boolean(context?.open), context?.triggerRef);

  return (
    <MenuPrimitive.Portal container={portalContainer}>
      <MenuPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className="vis-menu-positioner"
        {...portalAttrs}
      >
        <MenuPrimitive.Popup ref={ref} className={cx("vis-menu", className)} {...props}>
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
});
