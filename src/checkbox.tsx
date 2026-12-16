import { Checkbox as RibCheckbox } from "rib-ui";

import { join } from "./join.helper.js";

import type { CheckboxProps } from "./checkbox.type.js";

export const Checkbox = ({ className, style, ...rest }: CheckboxProps) => {
  return (
    <RibCheckbox className={join("margo-checkbox", className)} style={style}>
      <RibCheckbox.Control {...rest} />
      <RibCheckbox.Indicator className="margo-checkbox-indicator">
        <span className="margo-checkbox-mark" />
      </RibCheckbox.Indicator>
    </RibCheckbox>
  );
};
