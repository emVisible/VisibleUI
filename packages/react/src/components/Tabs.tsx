"use client";

import { forwardRef } from "react";
import type { ComponentRef } from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type {
  TabsPanelProps,
  TabsRootProps,
  TabsTabProps,
  TabsListProps as PrimitiveTabsListProps,
} from "@base-ui/react/tabs";
import { cx } from "../utils/cx";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type TabsProps = Styled<TabsRootProps>;
export type TabsListProps = Styled<PrimitiveTabsListProps>;
export type TabsTriggerProps = Styled<TabsTabProps>;
export type TabsContentProps = Styled<TabsPanelProps>;

export const Tabs = forwardRef<ComponentRef<typeof TabsPrimitive.Root>, TabsProps>(
  function Tabs({ className, ...props }, ref) {
    return <TabsPrimitive.Root ref={ref} className={cx("vis-tabs", className)} {...props} />;
  }
);

export const TabsList = forwardRef<ComponentRef<typeof TabsPrimitive.List>, TabsListProps>(
  function TabsList({ className, activateOnFocus = true, ...props }, ref) {
    return (
      <TabsPrimitive.List
        ref={ref}
        className={cx("vis-tabs__list", className)}
        activateOnFocus={activateOnFocus}
        {...props}
      />
    );
  }
);

export const TabsTrigger = forwardRef<ComponentRef<typeof TabsPrimitive.Tab>, TabsTriggerProps>(
  function TabsTrigger({ className, ...props }, ref) {
    return <TabsPrimitive.Tab ref={ref} className={cx("vis-tabs__tab", className)} {...props} />;
  }
);

export const TabsContent = forwardRef<
  ComponentRef<typeof TabsPrimitive.Panel>,
  TabsContentProps
>(function TabsContent({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Panel ref={ref} className={cx("vis-tabs__panel", className)} {...props} />
  );
});
