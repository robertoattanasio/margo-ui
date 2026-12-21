import type { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps, ReactNode } from "react";

import type { ButtonProps } from "./button.type.js";

export type PopoverPlacement = "top" | "right" | "bottom" | "left";

export type PopoverAlign = "start" | "center" | "end";

export type PopoverProps = Omit<BasePopover.Root.Props, "children"> & {
  children?: ReactNode;
};

export type PopoverTriggerProps = ButtonProps & { handle?: BasePopover.Handle<unknown>; payload?: unknown };

export type PopoverCloseProps = ButtonProps;

export type PopoverContentOwnProps = {
  placement?: PopoverPlacement;
  align?: PopoverAlign;
};

export type PopoverContentProps = ComponentProps<"div"> & PopoverContentOwnProps;
