import type { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps, ReactNode } from "react";

import type { MargoProps } from "./base.type.js";

export type TooltipPlacement = "top" | "right" | "bottom" | "left";

export type TooltipProps = Omit<BaseTooltip.Root.Props, "children"> & {
  children?: ReactNode;
};

export type TooltipTriggerProps = ComponentProps<"button"> &
  MargoProps & { delay?: number; handle?: BaseTooltip.Handle<unknown>; payload?: unknown };

export type TooltipContentProps = ComponentProps<"div"> & { placement?: TooltipPlacement };
