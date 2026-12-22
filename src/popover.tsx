import { Popover as BasePopover } from "@base-ui/react/popover";

import { Button } from "./button.js";
import { joinState } from "./join.helper.js";
import type {
  PopoverCloseProps,
  PopoverPopupProps,
  PopoverPositionerProps,
  PopoverProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from "./popover.type.js";

export const Popover = (props: PopoverProps) => {
  return <BasePopover.Root {...props} />;
};

Popover.Trigger = (props: PopoverTriggerProps) => {
  return <BasePopover.Trigger render={<Button />} {...props} />;
};

Popover.Portal = BasePopover.Portal;

Popover.Backdrop = BasePopover.Backdrop;

Popover.Positioner = ({ className, ...rest }: PopoverPositionerProps) => {
  return (
    <BasePopover.Positioner sideOffset={4} {...rest} className={joinState("margo-popover-positioner", className)} />
  );
};

Popover.Popup = ({ className, ...rest }: PopoverPopupProps) => {
  return <BasePopover.Popup {...rest} className={joinState("margo-popover", className)} />;
};

Popover.Arrow = BasePopover.Arrow;

Popover.Viewport = BasePopover.Viewport;

Popover.Title = (props: PopoverTitleProps) => {
  return <BasePopover.Title render={<div />} {...props} />;
};

Popover.Description = BasePopover.Description;

Popover.Close = (props: PopoverCloseProps) => {
  return <BasePopover.Close render={<Button />} {...props} />;
};

Popover.createHandle = BasePopover.createHandle;
