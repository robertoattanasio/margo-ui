"use client";

import type { ButtonProps } from "./button.type.js";
import { join } from "./join.helper.js";
import { pressKindOf } from "./press.helper.js";
import { Press } from "./press.js";
import { Ripple } from "./ripple.js";

export const ButtonClient = ({ disabled = false, busy = false, active = false, className, ...rest }: ButtonProps) => {
  return (
    <Ripple disabled={disabled || busy || pressKindOf(rest.render) === "static"}>
      <Press
        {...rest}
        disabled={disabled}
        busy={busy}
        data-margo-active={active}
        className={join("margo-button", className)}
      />
    </Ripple>
  );
};
