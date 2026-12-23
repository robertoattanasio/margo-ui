"use client";

import type { CSSProperties } from "react";

import type { ButtonSquareProps } from "./button-square.type.js";
import { join } from "./join.helper.js";
import { pressKindOf } from "./press.helper.js";
import { Press } from "./press.js";
import { Ripple } from "./ripple.js";

export const ButtonSquareClient = ({
  disabled = false,
  busy = false,
  active = false,
  size,
  style,
  className,
  ...rest
}: ButtonSquareProps) => {
  return (
    <Ripple disabled={disabled || busy || pressKindOf(rest.render) === "static"}>
      <Press
        {...rest}
        disabled={disabled}
        busy={busy}
        data-margo-active={active}
        style={{ "--margo-button-square-size": size, ...style } as CSSProperties}
        className={join("margo-button-square", className)}
      />
    </Ripple>
  );
};
