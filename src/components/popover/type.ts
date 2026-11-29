import type {
  PopoverAnchorProps as RibPopoverAnchorProps,
  PopoverContentProps as RibPopoverContentProps,
  PopoverProps as RibPopoverProps,
} from "rib-ui";
import type { ButtonProps } from "../button/type.js";

export type PopoverPlacement = "top" | "right" | "bottom" | "left";

export type PopoverAlign = "start" | "center" | "end";

export type PopoverProps = RibPopoverProps;

export type PopoverAnchorProps = RibPopoverAnchorProps;

export type PopoverTriggerProps = ButtonProps & { expanded?: boolean };

export type PopoverContentProps = RibPopoverContentProps;
