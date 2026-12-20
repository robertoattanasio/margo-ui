import { Chevron, Select as RibSelect } from "rib-ui";

import { join } from "./join.helper.js";
import type { SelectControlProps, SelectIconProps, SelectProps } from "./select.type.js";

export const Select = ({ active = false, className, ...rest }: SelectProps) => {
  return <RibSelect {...rest} data-margo-active={active} className={join("margo-select", className)} />;
};

Select.Control = ({ className, ...rest }: SelectControlProps) => {
  return <RibSelect.Control {...rest} className={join("margo-select-control", className)} />;
};

Select.Icon = ({ children = <Chevron className="margo-select-arrow" />, className, ...rest }: SelectIconProps) => {
  return (
    <RibSelect.Icon {...rest} className={join("margo-select-icon", className)}>
      {children}
    </RibSelect.Icon>
  );
};
