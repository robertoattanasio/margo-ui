import type { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";

import type { ButtonProps } from "./button.type.js";

export type PopoverPlacement = "top" | "right" | "bottom" | "left";

export type PopoverAlign = "start" | "center" | "end";

export type PopoverProps = BasePopover.Root.Props;

export type PopoverHandle = BasePopover.Handle<unknown>;

export type PopoverTriggerProps = Omit<ButtonProps, "render"> & { handle?: PopoverHandle; payload?: unknown };

export type PopoverCloseProps = Omit<ButtonProps, "render">;

export type PopoverContentOwnProps = {
  placement?: PopoverPlacement;
  align?: PopoverAlign;
};

export type PopoverContentProps = ComponentProps<"div"> & PopoverContentOwnProps;
