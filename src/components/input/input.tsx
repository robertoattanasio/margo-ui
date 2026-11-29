import { Input as RibInput } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { InputControlProps, InputIconProps, InputProps } from "./type.js";

export const Input = ({ active = false, className, ...rest }: InputProps) => (
  <RibInput {...rest} data-margo-active={active} className={join("margo-input", className)} />
);

Input.Icon = ({ children, className }: InputIconProps) => (
  <RibInput.Icon className={join("margo-input-icon", className)}>{children}</RibInput.Icon>
);

Input.Control = ({ className, ...rest }: InputControlProps) => (
  <RibInput.Control {...rest} className={join("margo-input-control", className)} />
);
