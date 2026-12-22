import type { Select as BaseSelect } from "@base-ui/react/select";
import type { ReactNode } from "react";

import type { MargoBusyProps } from "./base.type.js";

export type SelectOption = {
  value: string;
  label: ReactNode;
};

export type SelectProps<Multiple extends boolean | undefined = false> = BaseSelect.Root.Props<string, Multiple> &
  MargoBusyProps;

export type SelectOwnProps = {
  active?: boolean;
};

export type SelectTriggerProps = BaseSelect.Trigger.Props & SelectOwnProps;

export type SelectValueProps = BaseSelect.Value.Props;

export type SelectIconProps = BaseSelect.Icon.Props;

export type SelectPositionerProps = BaseSelect.Positioner.Props;

export type SelectPopupProps = BaseSelect.Popup.Props;

export type SelectListProps = BaseSelect.List.Props;

export type SelectItemProps = BaseSelect.Item.Props & MargoBusyProps;

export type SelectItemTextProps = BaseSelect.ItemText.Props;
