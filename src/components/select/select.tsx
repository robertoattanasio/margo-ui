import { Chevron, Select as RibSelect } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { SelectControlProps, SelectIconProps, SelectProps } from "./type.js";

export const Select = ({ active = false, className, ...rest }: SelectProps) => (
  <RibSelect {...rest} data-margo-active={active} className={join("margo-select", className)} />
);

Select.Control = ({ className, ...rest }: SelectControlProps) => (
  <RibSelect.Control {...rest} className={join("margo-select-control", className)} />
);

Select.Icon = ({ children = <Chevron className="margo-select-arrow" />, className }: SelectIconProps) => (
  <RibSelect.Icon className={join("margo-select-icon", className)}>{children}</RibSelect.Icon>
);
