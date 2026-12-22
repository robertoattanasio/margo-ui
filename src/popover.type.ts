import type { Popover as BasePopover } from "@base-ui/react/popover";

import type { MargoBusyProps } from "./base.type.js";
import type { ButtonOwnProps } from "./button.type.js";

export type PopoverProps = BasePopover.Root.Props;

export type PopoverHandle = BasePopover.Handle<unknown>;

export type PopoverTriggerProps = BasePopover.Trigger.Props & ButtonOwnProps & MargoBusyProps;

export type PopoverPositionerProps = BasePopover.Positioner.Props;

export type PopoverPopupProps = BasePopover.Popup.Props;

export type PopoverTitleProps = BasePopover.Title.Props;

export type PopoverCloseProps = BasePopover.Close.Props & ButtonOwnProps & MargoBusyProps;
