"use client";

import { Button as RibButton } from "rib-ui";

import { Ripple } from "../../hoc/ripple/ripple.js";
import { join } from "../../utils/join/join.js";

import type { ItemProps } from "./type.js";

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
