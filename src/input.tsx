import { Input as RibInput } from "rib-ui";

import type { InputControlProps, InputIconProps, InputProps } from "./input.type.js";
import { join } from "./join.helper.js";

export const Input = ({ active = false, className, ...rest }: InputProps) => {
  return <RibInput {...rest} data-margo-active={active} className={join("margo-input", className)} />;
};

Input.Icon = ({ className, ...rest }: InputIconProps) => {
  return <RibInput.Icon {...rest} className={join("margo-input-icon", className)} />;
};

Input.Control = ({ className, ...rest }: InputControlProps) => {
  return <RibInput.Control {...rest} className={join("margo-input-control", className)} />;
};
