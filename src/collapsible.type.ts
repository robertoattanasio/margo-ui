import type { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";
import type { ItemProps } from "./item.type.js";

export type CollapsibleProps = Omit<BaseCollapsible.Root.Props, "className" | "render"> & {
  className?: string;
};

export type CollapsibleTriggerProps = Omit<ItemProps, "render">;

export type CollapsibleContentProps = Omit<BaseCollapsible.Panel.Props, "className" | "render"> & {
  className?: string;
};

export type CollapsibleGroupProps = ComponentProps<"div"> & MargoProps;
