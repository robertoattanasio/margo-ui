import type { Menu as BaseMenu } from "@base-ui/react/menu";

import type { MargoBusyProps } from "./base.type.js";
import type { ButtonOwnProps } from "./button.type.js";

export type MenuProps = BaseMenu.Root.Props;

export type MenuHandle = BaseMenu.Handle<unknown>;

export type MenuTriggerProps = BaseMenu.Trigger.Props & ButtonOwnProps & MargoBusyProps;

export type MenuPositionerProps = BaseMenu.Positioner.Props;

export type MenuPopupProps = BaseMenu.Popup.Props;

export type MenuItemProps = BaseMenu.Item.Props & MargoBusyProps;

export type MenuLinkItemProps = BaseMenu.LinkItem.Props;

export type MenuCheckboxItemProps = BaseMenu.CheckboxItem.Props & MargoBusyProps;

export type MenuRadioItemProps = BaseMenu.RadioItem.Props & MargoBusyProps;

export type MenuSubmenuTriggerProps = BaseMenu.SubmenuTrigger.Props & MargoBusyProps;

export type MenuSeparatorProps = BaseMenu.Separator.Props;
