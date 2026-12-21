import { Select as BaseSelect } from "@base-ui/react/select";

import { Chevron } from "./chevron.js";
import { join } from "./join.helper.js";
import { SelectClient } from "./select.client.js";
import type {
  SelectContentProps,
  SelectControlProps,
  SelectIconProps,
  SelectItemProps,
  SelectProps,
  SelectValueProps,
} from "./select.type.js";

export const Select = (props: SelectProps) => {
  return <SelectClient {...props} />;
};

Select.Control = ({ active = false, className, ...rest }: SelectControlProps) => {
  return <BaseSelect.Trigger {...rest} data-margo-active={active} className={join("margo-select", className)} />;
};

Select.Value = ({ className, ...rest }: SelectValueProps) => {
  return <BaseSelect.Value {...rest} className={join("margo-select-value", className)} />;
};

Select.Icon = ({ children = <Chevron className="margo-select-arrow" />, className, ...rest }: SelectIconProps) => {
  return (
    <BaseSelect.Icon {...rest} className={join("margo-select-icon", className)}>
      {children}
    </BaseSelect.Icon>
  );
};

Select.Content = ({ className, ...rest }: SelectContentProps) => {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={4} className="margo-select-positioner">
        <BaseSelect.Popup className="margo-select-popup">
          <BaseSelect.List {...rest} className={join("margo-select-content", className)} />
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
};

Select.Item = ({ children, className, ...rest }: SelectItemProps) => {
  return (
    <BaseSelect.Item {...rest} className={join("margo-select-item", className)}>
      <BaseSelect.ItemText className="margo-select-item-label">{children}</BaseSelect.ItemText>
    </BaseSelect.Item>
  );
};
