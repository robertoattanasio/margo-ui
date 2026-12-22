import { Select as BaseSelect } from "@base-ui/react/select";

import { Chevron } from "./chevron.js";
import { joinState } from "./join.helper.js";
import { SelectClient } from "./select.client.js";
import type {
  SelectIconProps,
  SelectItemProps,
  SelectItemTextProps,
  SelectListProps,
  SelectPopupProps,
  SelectPositionerProps,
  SelectProps,
  SelectTriggerProps,
  SelectValueProps,
} from "./select.type.js";

export const Select = <Multiple extends boolean | undefined = false>(props: SelectProps<Multiple>) => {
  return <SelectClient {...props} />;
};

Select.Label = BaseSelect.Label;

Select.Trigger = ({ active = false, className, ...rest }: SelectTriggerProps) => {
  return <BaseSelect.Trigger {...rest} data-margo-active={active} className={joinState("margo-select", className)} />;
};

Select.Value = ({ className, ...rest }: SelectValueProps) => {
  return <BaseSelect.Value {...rest} className={joinState("margo-select-value", className)} />;
};

Select.Icon = ({ children = <Chevron className="margo-select-arrow" />, className, ...rest }: SelectIconProps) => {
  return (
    <BaseSelect.Icon {...rest} className={joinState("margo-select-icon", className)}>
      {children}
    </BaseSelect.Icon>
  );
};

Select.Portal = BaseSelect.Portal;

Select.Backdrop = BaseSelect.Backdrop;

Select.Positioner = ({ className, ...rest }: SelectPositionerProps) => {
  return (
    <BaseSelect.Positioner
      alignItemWithTrigger={false}
      sideOffset={4}
      {...rest}
      className={joinState("margo-select-positioner", className)}
    />
  );
};

Select.Popup = ({ className, ...rest }: SelectPopupProps) => {
  return <BaseSelect.Popup {...rest} className={joinState("margo-select-popup", className)} />;
};

Select.List = ({ className, ...rest }: SelectListProps) => {
  return <BaseSelect.List {...rest} className={joinState("margo-select-list", className)} />;
};

Select.Item = ({ disabled = false, busy = false, className, ...rest }: SelectItemProps) => {
  return (
    <BaseSelect.Item
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-button-menu margo-select-item", className)}
    />
  );
};

Select.ItemText = ({ className, ...rest }: SelectItemTextProps) => {
  return <BaseSelect.ItemText {...rest} className={joinState("margo-select-item-text", className)} />;
};

Select.ItemIndicator = BaseSelect.ItemIndicator;

Select.Arrow = BaseSelect.Arrow;

Select.ScrollUpArrow = BaseSelect.ScrollUpArrow;

Select.ScrollDownArrow = BaseSelect.ScrollDownArrow;

Select.Group = BaseSelect.Group;

Select.GroupLabel = BaseSelect.GroupLabel;

Select.Separator = BaseSelect.Separator;

Select.FilterProvider = BaseSelect.FilterProvider;

Select.Input = BaseSelect.Input;

Select.Clear = BaseSelect.Clear;

Select.Empty = BaseSelect.Empty;
