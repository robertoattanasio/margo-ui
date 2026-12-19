"use client";

import { Button as RibButton } from "rib-ui";

import type { ItemProps } from "./item.type.js";
import { join } from "./join.helper.js";
import { Ripple } from "./ripple.js";

export const ItemClient = ({ clickable = true, disabled = false, active = false, className, ...rest }: ItemProps) => {
  return (
    <Ripple disabled={disabled || !clickable}>
      <RibButton
        {...rest}
        clickable={clickable}
        disabled={disabled}
        data-margo-active={active}
        className={join("margo-item", className)}
      />
    </Ripple>
  );
};
