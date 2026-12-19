"use client";

import { Button as RibButton } from "rib-ui";

import type { ButtonProps } from "./button.type.js";
import { join } from "./join.helper.js";
import { Ripple } from "./ripple.js";

export const ButtonClient = ({
  clickable = true,
  disabled = false,
  active = false,
  className,
  ...rest
}: ButtonProps) => {
  return (
    <Ripple disabled={disabled || !clickable}>
      <RibButton
        {...rest}
        clickable={clickable}
        disabled={disabled}
        data-margo-active={active}
        className={join("margo-button", className)}
      />
    </Ripple>
  );
};
