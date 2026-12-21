import type { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type TooltipPlacement = "top" | "right" | "bottom" | "left";

export type TooltipProps = BaseTooltip.Root.Props;

export type TooltipHandle = BaseTooltip.Handle<unknown>;

export type TooltipTriggerProps = ComponentProps<"button"> &
  MargoProps & { delay?: number; handle?: TooltipHandle; payload?: unknown };

export type TooltipContentProps = ComponentProps<"div"> & { placement?: TooltipPlacement };
