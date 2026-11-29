import { Checkbox as RibCheckbox } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { CheckboxProps } from "./type.js";

export const Checkbox = ({ className, ...rest }: CheckboxProps) => (
  <RibCheckbox.Control {...rest} className={join("margo-checkbox", className)} />
);
